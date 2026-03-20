# approve_and_publish_page

1. Form input: `documentId`, `slug`
2. Review and approve the draft in Strapi
3. Run `publish_strapi_page.ts`
4. Confirm the page is reachable on the frontend

Notes:
- Generated pages are expected to remain `pending` before editorial approval.
- The publish step still revalidates the Nuxt route after successful publish.
