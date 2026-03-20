# AI Headless CMS

Monorepo MVP for a Strapi 5 + Nuxt 4 + Windmill AI landing page system.

## Apps

- `apps/cms`: Strapi 5 CMS with `page` and `site-setting`
- `apps/web`: Nuxt frontend with site shell, theme variables, popup/banner rendering, and route revalidation
- `apps/automation`: Windmill-compatible scripts and flow definitions
- `packages/shared`: shared page/site-setting types, template rules, theme tokens, and Zod validation

## Quick start

1. Copy `.env.example` to `.env` at the repo root and fill in secrets.
2. Copy `apps/cms/.env.example` to `apps/cms/.env` and align values with the root `.env`.
3. Install dependencies with `npm install`.
4. Configure PostgreSQL and Strapi tokens.
5. Run `npm run dev:cms` and `npm run dev:web`.

## Core capabilities

- Global `site-setting` single type for logo, navigation, footer, social links, global banners, global popup, and default theme
- Page-scoped `themeOverride`, `pagePopup`, and inline `sections.banner-inline`
- Shared theme token registry plus Tailwind token config scaffold
- Windmill generation chain that decorates AI-generated pages with deterministic banner/popup/theme experience rules
- Gemini-first LLM integration for JSON page generation, with optional OpenAI compatibility

## Demo routes

- `http://localhost:3000/site-shell-demo`
- `http://localhost:3000/ai-kiss-video-generator-reference-test`
- `http://localhost:1337/admin`

## Documentation

- `docs/site-settings-banner-popup-theme-spec.md`: data model and frontend behavior spec
- `docs/operator-guide-site-setting-banner-popup.md`: editor and operator guide for site-setting, banner, and popup maintenance
- `docs/editorial-and-windmill-workflow.md`: editorial workflow and Windmill generation lifecycle
- `docs/windmill-self-host-windows-render.md`: minimal Windmill self-host plan for Windows + Render PostgreSQL
- `docs/render-full-deployment-checklist.md`: full Render deployment checklist for the GitHub repo and current databases
- `apps/automation/flows/generate_and_submit_page.md`: generation flow with experience injection
- `apps/automation/flows/approve_and_publish_page.md`: publish flow

## Windmill

Import the files under `apps/automation/scripts` as Windmill scripts.

Recommended flows:

- `generate_and_submit_page`: classify template -> generate JSON -> decorate experience -> validate JSON -> create Strapi draft
- `approve_and_publish_page`: validate approved page -> publish page -> trigger frontend revalidate

The publish endpoint requires `CMS_INTERNAL_TOKEN` through the `x-internal-token` header.

The new decorator step is `apps/automation/scripts/decorate_page_experience.ts`. It injects:
- `themeOverride`
- `pagePopup`
- `sections.banner-inline` in the allowed template slot

Default LLM provider:
- `gemini`
- model: `gemini-2.0-flash`

Optional compatibility:
- `openai`

## Roles

The CMS model supports the following workflow roles:

- `Admin`: full access
- `Editor`: edit, approve, publish
- `Author`: create and update drafts
- `Operator`: trigger generation via Windmill

Strapi admin role and token scoping should be finalized in the target deployment environment.

## Environment variables

- `DATABASE_URL`: PostgreSQL connection string
- `STRAPI_URL`: Strapi base URL
- `STRAPI_TOKEN`: content API token for automation
- `STRAPI_ADMIN_URL`: optional admin URL for return links
- `NUXT_PUBLIC_SITE_URL`: frontend base URL
- `NUXT_STRAPI_URL`: Strapi URL consumed by Nuxt server routes
- `NUXT_STRAPI_TOKEN`: read token for frontend page and site-setting fetches
- `REVALIDATE_SECRET`: webhook secret for route refresh
- `CMS_INTERNAL_TOKEN`: internal token used by the custom publish endpoint
- `GEMINI_API_KEY`: primary key for AI page generation
- `GEMINI_MODEL`: optional Gemini model override, defaults to `gemini-2.0-flash`
- `OPENAI_API_KEY`: optional fallback only if `LLM_PROVIDER=openai`
- `LLM_PROVIDER`: defaults to `gemini`, optional `openai`

## Windmill local self-host

Repo files:
- `docker-compose.windmill.yml`
- `.env.windmill.example`

If Windmill runs in Docker on Windows while Strapi/Nuxt run on the host, set workspace URLs to `host.docker.internal`.

## Render deployment

Blueprint file:
- `render.yaml`

Checklist:
- `docs/render-full-deployment-checklist.md`
