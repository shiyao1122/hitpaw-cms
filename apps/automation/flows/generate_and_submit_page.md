# generate_and_submit_page

1. Form input: `topic`, `goal`, `language`, `cta`
2. Run `classify_template.ts`
3. Run `generate_page_json.ts`
4. Run `decorate_page_experience.ts`
5. Run `validate_page_json.ts`
6. Run `create_strapi_page.ts`
7. Return `pageId`, `documentId`, `slug`, `adminUrl`

Notes:
- `classify_template.ts` controls the allowed template key.
- `generate_page_json.ts` defaults to Gemini and reads `GEMINI_API_KEY`, `GEMINI_MODEL`, and `LLM_PROVIDER`.
- `decorate_page_experience.ts` injects template-scoped `themeOverride`, `pagePopup`, and `banner-inline`.
- Template validation remains deterministic because the inline banner can only appear in the allowed slot.
