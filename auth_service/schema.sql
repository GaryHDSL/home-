CREATE TABLE IF NOT EXISTS home_auth_users (
    id UUID PRIMARY KEY,
    email VARCHAR(254) NOT NULL UNIQUE,
    full_name VARCHAR(120) NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('client', 'agent')),
    account_type VARCHAR(20) NOT NULL CHECK (account_type IN ('personal', 'agent', 'agency')),
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'pending', 'disabled')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS home_auth_sessions (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES home_auth_users(id) ON DELETE CASCADE,
    token_hash CHAR(64) NOT NULL UNIQUE,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS home_auth_sessions_user_idx ON home_auth_sessions(user_id);
CREATE INDEX IF NOT EXISTS home_auth_sessions_expiry_idx ON home_auth_sessions(expires_at);
