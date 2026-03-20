# Windmill Self-Host Plan for Windows + Render PostgreSQL

## Goal
Provide the smallest practical Windmill deployment for the current local stack:
- Windows workstation
- Strapi and Nuxt running locally
- PostgreSQL already hosted on Render

This plan is intended for internal automation MVP usage, not high-availability production.

## Recommended Topology
- Run Windmill on the Windows machine with Docker Desktop
- Keep Strapi and Nuxt where they are today
- Use PostgreSQL on Render for persistent Windmill metadata
- Expose Windmill locally first, then optionally place it behind a tunnel or reverse proxy

## Strong Recommendation About the Database
Do not point Windmill at the same application schema used by Strapi.

Use one of these two options:
1. Best: provision a separate Render PostgreSQL instance for Windmill
2. Acceptable MVP: create a separate database, or at minimum a separate schema and dedicated user, inside the same Render PostgreSQL service

Reason:
- Windmill stores its own platform tables, job state, worker state, and secrets metadata
- keeping it isolated avoids accidental schema collision and makes backup and rollback simpler

## Minimum Components
For the current MVP, run:
- `windmill_server`
- `windmill_worker`

Skip optional components until needed:
- separate indexer
- dedicated object storage
- Kubernetes workers

## Local Windows Deployment
### Prerequisites
- Docker Desktop for Windows
- outbound access from Docker to Render PostgreSQL
- a dedicated Windmill database URL

### Suggested environment values
- `WM_BASE_URL=http://localhost:8000`
- `DATABASE_URL=postgresql://<windmill_user>:<password>@<render-host>/<windmill_db>?sslmode=require`
- `WM_SERVER_SECRET=<long-random-secret>`
- if Windmill runs in Docker but Strapi/Nuxt run on the Windows host, use `host.docker.internal` for app callbacks

### Minimal `docker-compose.yml`
```yaml
services:
  windmill_server:
    image: ghcr.io/windmill-labs/windmill:main
    restart: unless-stopped
    ports:
      - "8000:8000"
    environment:
      DATABASE_URL: ${DATABASE_URL}
      WM_BASE_URL: http://localhost:8000
      WM_SERVER_SECRET: ${WM_SERVER_SECRET}
      MODE: server

  windmill_worker:
    image: ghcr.io/windmill-labs/windmill:main
    restart: unless-stopped
    depends_on:
      - windmill_server
    environment:
      DATABASE_URL: ${DATABASE_URL}
      WM_BASE_URL: http://windmill_server:8000
      WM_SERVER_SECRET: ${WM_SERVER_SECRET}
      MODE: worker
```

This repo now includes:
- `docker-compose.windmill.yml`
- `.env.windmill.example`

Local secrets file:
- `.env.windmill`

Suggested start command from the repo root:
```powershell
docker compose --env-file .env.windmill -f docker-compose.windmill.yml up -d
```

### Startup
```powershell
docker compose up -d
```

Open:
- `http://localhost:8000`

## How This Connects to the Current Repo
Create Windmill workspace secrets or variables for:
- `STRAPI_URL`
- `STRAPI_TOKEN`
- `STRAPI_ADMIN_URL`
- `CMS_INTERNAL_TOKEN`
- `SITE_URL`
- `REVALIDATE_SECRET`
- `LLM_PROVIDER=gemini`
- `GEMINI_API_KEY`
- `GEMINI_MODEL=gemini-2.0-flash`

If Strapi and Nuxt stay on the Windows host while Windmill runs in Docker, use:
- `STRAPI_URL=http://host.docker.internal:1337`
- `STRAPI_ADMIN_URL=http://host.docker.internal:1337/admin`
- `SITE_URL=http://host.docker.internal:3000`

Then import:
- `apps/automation/scripts/*.ts`
- `apps/automation/flows/generate_and_submit_page.md`
- `apps/automation/flows/approve_and_publish_page.md`

## Windows-Specific Notes
- If you later need isolated execution on Windows hosts, Windmill also supports Windows workers.
- For the current repo, Docker Desktop on Windows is the simplest starting point.
- Keep local firewall rules open for `localhost:8000` only unless you intentionally expose the instance externally.

## External Access Options
For team access, add one of:
- Cloudflare Tunnel
- Tailscale Funnel
- Nginx/Caddy reverse proxy on a reachable VM

If you expose Windmill externally:
- terminate HTTPS properly
- restrict access with SSO or strong auth
- rotate `WM_SERVER_SECRET` and API tokens if leaked

## Operational Baseline
- Back up the Windmill database separately from the CMS database
- Use a dedicated service user for Windmill database access
- Keep automation tokens scoped to the minimum required permissions
- Start with one worker and scale only if jobs queue up

## Expected First Run
1. Start Windmill locally on Windows
2. Create an admin account
3. Create workspace secrets
4. Import the repo scripts
5. Wire `generate_and_submit_page`
6. Run a test input such as `old photo restoration`
7. Verify the generated draft appears in Strapi

## Reference Sources
- Windmill self-hosting docs: https://www.windmill.dev/docs/advanced/self_host
- Windmill getting started docs: https://www.windmill.dev/docs/getting_started/how_to_use_windmill
- Windmill Windows workers docs: https://www.windmill.dev/docs/misc/windows_workers
- Gemini API docs: https://ai.google.dev/api
