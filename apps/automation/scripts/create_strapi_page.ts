import { parsePage } from '@ai-headless-cms/shared'

export async function main(pageJson: unknown) {
  const page = parsePage(pageJson)
  const strapiUrl = process.env.STRAPI_URL
  const strapiToken = process.env.STRAPI_TOKEN
  const adminUrl = process.env.STRAPI_ADMIN_URL ?? `${strapiUrl}/admin`

  if (!strapiUrl || !strapiToken) {
    throw new Error('STRAPI_URL and STRAPI_TOKEN are required')
  }

  const response = await fetch(`${strapiUrl}/api/pages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${strapiToken}`,
    },
    body: JSON.stringify({
      data: page,
    }),
  })

  if (!response.ok) {
    throw new Error(`Failed to create page: ${await response.text()}`)
  }

  const result = await response.json()
  const documentId = result?.data?.documentId

  return {
    pageId: result?.data?.id,
    documentId,
    slug: result?.data?.slug ?? page.slug,
    adminUrl: documentId ? `${adminUrl}/content-manager/collection-types/api::page.page/${documentId}` : adminUrl,
    result,
  }
}
