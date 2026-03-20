interface PublishInput {
  documentId: string
  slug: string
}

export async function main(input: PublishInput) {
  const strapiUrl = process.env.STRAPI_URL
  const strapiToken = process.env.STRAPI_TOKEN
  const cmsInternalToken = process.env.CMS_INTERNAL_TOKEN
  const revalidateSecret = process.env.REVALIDATE_SECRET
  const siteUrl = process.env.SITE_URL ?? process.env.NUXT_PUBLIC_SITE_URL

  if (!strapiUrl || !strapiToken || !cmsInternalToken) {
    throw new Error('STRAPI_URL, STRAPI_TOKEN, and CMS_INTERNAL_TOKEN are required')
  }

  const publishResponse = await fetch(`${strapiUrl}/api/page-actions/${input.documentId}/publish`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${strapiToken}`,
      'x-internal-token': cmsInternalToken,
    },
  })

  if (!publishResponse.ok) {
    throw new Error(`Failed to publish page: ${await publishResponse.text()}`)
  }

  let revalidateResult: unknown = null

  if (siteUrl && revalidateSecret) {
    const revalidateResponse = await fetch(`${siteUrl}/api/revalidate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        secret: revalidateSecret,
        slug: input.slug,
      }),
    })

    if (!revalidateResponse.ok) {
      throw new Error(`Published page but failed to revalidate: ${await revalidateResponse.text()}`)
    }

    revalidateResult = await revalidateResponse.json()
  }

  return {
    published: await publishResponse.json(),
    revalidated: revalidateResult,
  }
}
