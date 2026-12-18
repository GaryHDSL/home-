from __future__ import annotations

import hashlib
import os
import re
import secrets
import uuid
from contextlib import asynccontextmanager
from datetime import datetime, timedelta, timezone
from pathlib import Path

from fastapi import Depends, FastAPI, Header, HTTPException, status
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from psycopg.errors import UniqueViolation
from psycopg.rows import dict_row
from psycopg_pool import ConnectionPool
from pwdlib import PasswordHash

DATABASE_URL = os.environ.get("DATABASE_URL", "").strip()
if not DATABASE_URL:
    raise RuntimeError("DATABASE_URL is required. Set it in the Render service environment.")

ALLOWED_ORIGINS = [
    item.strip()
    for item in os.environ.get(
        "ALLOWED_ORIGINS",
        "https://property.zurilogisticsgroup.co.za,https://corewebber.co.za",
    ).split(",")
    if item.strip()
]
SESSION_DAYS = 30
EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")
password_hasher = PasswordHash.recommended()
pool: ConnectionPool | None = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    global pool
    pool = ConnectionPool(
        conninfo=DATABASE_URL,
        min_size=1,
        max_size=5,
        kwargs={"autocommit": False, "connect_timeout": 10, "row_factory": dict_row},
        open=False,
    )
    pool.open(wait=True, timeout=20)
    schema = (Path(__file__).parent / "schema.sql").read_text(encoding="utf-8")
    with pool.connection() as conn:
        conn.execute(schema)
    yield
    pool.close()
    pool = None


app = FastAPI(title="Home Python Authentication API", version="1.0.0", lifespan=lifespan)


@app.exception_handler(HTTPException)
async def api_http_error(request, exc: HTTPException):
    return JSONResponse(status_code=exc.status_code, content={"error": str(exc.detail)})


@app.exception_handler(RequestValidationError)
async def api_validation_error(request, exc: RequestValidationError):
    return JSONResponse(
        status_code=400,
        content={"error": "Please check the required fields and try again."},
    )


app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)


class RegisterBody(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: str = Field(min_length=5, max_length=254)
    password: str = Field(min_length=8, max_length=256)
    role: str = "personal"


class LoginBody(BaseModel):
    email: str = Field(min_length=5, max_length=254)
    password: str = Field(min_length=1, max_length=256)


def db_pool() -> ConnectionPool:
    if pool is None:
        raise HTTPException(status_code=503, detail="Authentication database is starting.")
    return pool


def clean_email(value: str) -> str:
    email = value.strip().lower()
    if not EMAIL_RE.fullmatch(email):
        raise HTTPException(status_code=400, detail="Enter a valid email address.")
    return email


def token_digest(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def new_session(conn, user_id: uuid.UUID) -> str:
    token = secrets.token_urlsafe(48)
    conn.execute(
        """
        INSERT INTO home_auth_sessions (id, user_id, token_hash, expires_at)
        VALUES (%s, %s, %s, %s)
        """,
        (
            uuid.uuid4(),
            user_id,
            token_digest(token),
            datetime.now(timezone.utc) + timedelta(days=SESSION_DAYS),
        ),
    )
    conn.execute("DELETE FROM home_auth_sessions WHERE expires_at <= NOW()")
    return token


def public_user(row: dict) -> dict:
    return {
        "id": str(row["id"]),
        "name": row["full_name"],
        "email": row["email"],
        "role": row["role"],
        "account_type": row["account_type"],
    }


def current_user(
    authorization: str | None = Header(default=None),
    database: ConnectionPool = Depends(db_pool),
) -> dict:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Please log in.")
    token = authorization[7:].strip()
    if not token:
        raise HTTPException(status_code=401, detail="Please log in.")
    with database.connection() as conn:
        row = conn.execute(
            """
            SELECT u.id, u.full_name, u.email, u.role, u.account_type, u.status
            FROM home_auth_sessions s
            JOIN home_auth_users u ON u.id = s.user_id
            WHERE s.token_hash = %s AND s.expires_at > NOW()
            """,
            (token_digest(token),),
        ).fetchone()
    if not row or row["status"] != "active":
        raise HTTPException(status_code=401, detail="Your session has expired. Please log in again.")
    return row


@app.get("/health")
def health(database: ConnectionPool = Depends(db_pool)):
    with database.connection() as conn:
        conn.execute("SELECT 1").fetchone()
    return {"ok": True, "service": "python-auth", "database": "connected"}


@app.post("/api/auth/register", status_code=status.HTTP_201_CREATED)
def register(body: RegisterBody, database: ConnectionPool = Depends(db_pool)):
    name = body.name.strip()
    email = clean_email(body.email)
    requested_role = body.role if body.role in {"personal", "agent", "agency"} else "personal"
    role = "client" if requested_role == "personal" else "agent"
    user_id = uuid.uuid4()
    password_hash = password_hasher.hash(body.password)
    try:
        with database.connection() as conn:
            conn.execute(
                """
                INSERT INTO home_auth_users
                    (id, email, full_name, password_hash, role, account_type)
                VALUES (%s, %s, %s, %s, %s, %s)
                """,
                (user_id, email, name, password_hash, role, requested_role),
            )
            token = new_session(conn, user_id)
    except UniqueViolation:
        raise HTTPException(status_code=409, detail="An account with this email already exists.")
    return {"token": token, "user": {
        "id": str(user_id), "name": name, "email": email, "role": role,
        "account_type": requested_role,
    }}


@app.post("/api/auth/login")
def login(body: LoginBody, database: ConnectionPool = Depends(db_pool)):
    email = clean_email(body.email)
    with database.connection() as conn:
        user = conn.execute(
            """
            SELECT id, email, full_name, password_hash, role, account_type, status
            FROM home_auth_users WHERE email = %s
            """,
            (email,),
        ).fetchone()
        if not user or not password_hasher.verify(body.password, user["password_hash"]):
            raise HTTPException(status_code=401, detail="Email or password is incorrect.")
        if user["status"] != "active":
            message = (
                "Your account is awaiting approval."
                if user["status"] == "pending"
                else "This account is not active. Please contact support."
            )
            raise HTTPException(status_code=403, detail=message)
        token = new_session(conn, user["id"])
    return {"token": token, "user": public_user(user)}


@app.post("/api/auth/logout")
def logout(
    authorization: str | None = Header(default=None),
    database: ConnectionPool = Depends(db_pool),
):
    if authorization and authorization.startswith("Bearer "):
        token = authorization[7:].strip()
        with database.connection() as conn:
            conn.execute(
                "DELETE FROM home_auth_sessions WHERE token_hash = %s",
                (token_digest(token),),
            )
    return {"ok": True}


@app.get("/api/me")
def me(user: dict = Depends(current_user)):
    return {"user": public_user(user)}
