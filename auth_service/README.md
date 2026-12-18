# Home Python authentication service

FastAPI authentication API for the Home property portal. It uses PostgreSQL and is designed to preserve the existing browser API contract:

- `POST /api/auth/register` — name, email, password, role
- `POST /api/auth/login` — email and password
- `POST /api/auth/logout` — Bearer token
- `GET /api/me` — current signed-in user
- `GET /health` — database connectivity check

Passwords are hashed with Argon2id via pwdlib. The database stores only password hashes and SHA-256 hashes of opaque session tokens. Raw passwords and bearer tokens are never written to the database or application logs.

## Deploy on Render

The repository includes a Render Blueprint at `render.yaml`. Connect the GitHub repository and select branch `feature/python-postgres-auth`. Render will create the Python web service. Set its required `DATABASE_URL` environment variable to the PlanetScale PostgreSQL connection URL for database `home1`; include SSL mode required by PlanetScale (normally `sslmode=require`). Never commit this value.

After deployment, check `https://YOUR-RENDER-SERVICE.onrender.com/health`. It must return `ok: true` and `database: connected`.

## Connect the existing Cloudflare Worker

Set the Worker environment variable `PYTHON_AUTH_API_URL` to the Render service base URL (no trailing slash). The Worker proxy for `/api/auth/*` and `/api/me` should be enabled before switching the website login to this service. Keep the value in Cloudflare settings, not in source control.

The existing Worker still owns property listing and other portal routes. This service handles authentication only; it does not claim to migrate property, enquiry, saved-listing, quotation or project data.

## Important

- Agent/agency signups are created with the `agent` role but remain an application type only; do not use this role alone as approval to publish listings.
- The API uses opaque bearer sessions to match the current Home frontend.
- Configure the production domain in `ALLOWED_ORIGINS` if the API is called directly from a browser. With the same-origin Cloudflare proxy, the browser calls the website domain instead.
