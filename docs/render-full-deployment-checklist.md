# Render Full Deployment Checklist

## Goal
Deploy the full stack from the GitHub repository:
- repository: `https://github.com/shiyao1122/hitpaw-cms.git`
- Strapi CMS
- Nuxt frontend
- Windmill server
- Windmill worker

Use the two existing PostgreSQL databases:
- `hitpaw_seo_tools` for Strapi
- `hitpaw_windmill_db` for Windmill

## Deployment Model
Recommended Render services:
- `hitpaw-cms`: Web Service
- `hitpaw-web`: Web Service
- `hitpaw-windmill-server`: Web Service
- `hitpaw-windmill-worker`: Background Worker

Repo blueprint file:
- `render.yaml`

Windmill container definitions:
- `deploy/render/windmill-server.Dockerfile`
- `deploy/render/windmill-worker.Dockerfile`

## Before You Start
Prepare:
1. A Render account connected to GitHub
2. The repository already pushed to GitHub
3. Your Gemini API key
4. The existing Strapi database URL
5. The existing Windmill database URL

Important:
- do not put production secrets into the repository
- enter secrets in Render environment settings
- after Strapi deploys, create a Strapi API token and then update the `web` service and Windmill workspace secrets

## Step 1: Import the Blueprint
In Render:
1. Open `Blueprints`
2. Choose `New Blueprint Instance`
3. Select `https://github.com/shiyao1122/hitpaw-cms.git`
4. Render will detect `render.yaml`
5. Review the four services and create them

## Step 2: Configure `hitpaw-cms`
Service type:
- Web Service

Build command:
- already defined in `render.yaml`

Start command:
- already defined in `render.yaml`

Required environment values:
- `DATABASE_URL`
  - use the existing `hitpaw_seo_tools` PostgreSQL URL
- `DATABASE_CLIENT=postgres`
- `DATABASE_SSL=true`
- `DATABASE_SSL_REJECT_UNAUTHORIZED=false`

Generated secrets:
- `APP_KEYS`
- `API_TOKEN_SALT`
- `ADMIN_JWT_SECRET`
- `TRANSFER_TOKEN_SALT`
- `JWT_SECRET`
- `ENCRYPTION_KEY`
- `CMS_INTERNAL_TOKEN`

After first successful deploy:
1. Open the Strapi admin
2. Create the admin user
3. Create a Content API token with page and site-setting access
4. Keep both the Strapi URL and token for the next services

## Step 3: Configure `hitpaw-web`
Service type:
- Web Service

Required environment values:
- `NUXT_PUBLIC_SITE_URL`
  - set to the public Render URL of `hitpaw-web`
- `NUXT_STRAPI_URL`
  - set to the public Render URL of `hitpaw-cms`
- `NUXT_STRAPI_TOKEN`
  - set to the Strapi Content API token created after CMS deploy
- `REVALIDATE_SECRET`
  - use a long random string

Important:
- after `hitpaw-cms` is live and the token exists, redeploy `hitpaw-web`

## Step 4: Configure `hitpaw-windmill-server`
Service type:
- Web Service

Required environment values:
- `DATABASE_URL`
  - use the existing `hitpaw_windmill_db` PostgreSQL URL
- `WM_BASE_URL`
  - set to the public Render URL of `hitpaw-windmill-server`
- `WM_SERVER_SECRET`
  - use one long random string
- `MODE=server`

Result:
- this becomes the Windmill UI and API endpoint

## Step 5: Configure `hitpaw-windmill-worker`
Service type:
- Background Worker

Required environment values:
- `DATABASE_URL`
  - use the existing `hitpaw_windmill_db` PostgreSQL URL
- `WM_BASE_URL`
  - set to the same public Render URL used by `hitpaw-windmill-server`
- `WM_SERVER_SECRET`
  - must exactly match the server secret
- `MODE=worker`

## Step 6: Create Windmill Workspace Secrets
Open the Windmill app and create workspace secrets for:
- `STRAPI_URL`
  - public URL of `hitpaw-cms`
- `STRAPI_TOKEN`
  - Strapi Content API token
- `STRAPI_ADMIN_URL`
  - public admin URL of `hitpaw-cms`
- `CMS_INTERNAL_TOKEN`
  - value from the `hitpaw-cms` Render service env
- `SITE_URL`
  - public URL of `hitpaw-web`
- `REVALIDATE_SECRET`
  - same value used in `hitpaw-web`
- `LLM_PROVIDER=gemini`
- `GEMINI_API_KEY`
  - your Gemini API key
- `GEMINI_MODEL=gemini-2.0-flash`

## Step 7: Import Windmill Scripts and Flows
Import:
- `apps/automation/scripts/classify_template.ts`
- `apps/automation/scripts/generate_page_json.ts`
- `apps/automation/scripts/decorate_page_experience.ts`
- `apps/automation/scripts/validate_page_json.ts`
- `apps/automation/scripts/create_strapi_page.ts`
- `apps/automation/scripts/publish_strapi_page.ts`

Reference flow docs:
- `apps/automation/flows/generate_and_submit_page.md`
- `apps/automation/flows/approve_and_publish_page.md`

## Step 8: Post-Deploy Validation
Check these URLs:
- Strapi admin opens
- `hitpaw-web` homepage opens
- `/api/site-setting` returns data
- a published page slug renders
- Windmill UI loads

Run one generation test in Windmill:
- `topic=old photo restoration`
- `goal=create SEO landing page draft`
- `language=en`
- `cta=Restore Photos Now`

Expected result:
- a new draft page appears in Strapi

## Recommended Rollout Order
1. Deploy `hitpaw-cms`
2. Create Strapi admin and token
3. Deploy or update `hitpaw-web`
4. Deploy `hitpaw-windmill-server`
5. Deploy `hitpaw-windmill-worker`
6. Configure Windmill workspace secrets
7. Import automation scripts
8. Run a test generation

## Notes
- The two existing PostgreSQL databases are enough for MVP
- Keep Strapi and Windmill on separate databases
- If `render.yaml` creation fails on the Windmill docker services, create those two services manually in Render using the Dockerfiles included in this repo
