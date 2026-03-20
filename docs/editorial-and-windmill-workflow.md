# Editorial and Windmill Workflow

## Purpose
Define how editors, operators, and developers should use the current MVP after the site shell, banner, popup, and theme system was added.

## Content Sources

### Site-wide content
Managed in Strapi `site-setting`:
- logo
- header navigation
- footer navigation groups
- social links
- top banner
- bottom banner
- global popup
- default theme

### Page-specific content
Managed in Strapi `page`:
- hero and page blocks
- inline banner
- page popup override
- page theme override

## Windmill Generation Chain
Recommended sequence:
1. `classify_template.ts`
2. `generate_page_json.ts`
3. `decorate_page_experience.ts`
4. `validate_page_json.ts`
5. `create_strapi_page.ts`
6. editorial review in Strapi
7. `publish_strapi_page.ts`

Default LLM runtime:
- `LLM_PROVIDER=gemini`
- `GEMINI_API_KEY` for generation
- optional `GEMINI_MODEL`, default `gemini-2.0-flash`

Compatibility mode:
- set `LLM_PROVIDER=openai`
- provide `OPENAI_API_KEY`

## Why the decorator exists
`themeOverride`, `pagePopup`, and `sections.banner-inline` are not left to free-form LLM output.

They are injected deterministically so that:
- template structure stays predictable
- campaign surfaces remain brand-safe
- frontend rendering contracts stay stable
- editors can still override content later in Strapi

## Validation Rules
- Auto-generated pages must remain `pending` before review.
- `sections.banner-inline` is allowed only after `sections.hero-primary` for generated templates.
- Page popup overrides global popup on the same route.
- Page theme override overrides the global theme on the same route.

## Verification Checklist
- `site-setting` exists and is published.
- `/api/site-setting` returns data.
- a published page renders on Nuxt with header and footer.
- a page with `pagePopup` shows the page popup instead of the global popup.
- a page with `themeOverride` visually overrides the default site theme.
- `publish_strapi_page.ts` still revalidates the frontend route.

## Demo Routes
- `/site-shell-demo`
- `/ai-kiss-video-generator-reference-test`
