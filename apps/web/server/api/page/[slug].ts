export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')

  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: 'Missing slug' })
  }

  const config = useRuntimeConfig(event)
  const query = new URLSearchParams({
    'filters[slug][$eq]': slug,
    status: 'published',
    'populate[ogImage]': 'true',
    'populate[pagePopup][populate][image]': 'true',
    'populate[blocks][on][sections.hero-primary][populate][heroImage]': 'true',
    'populate[blocks][on][sections.hero-simple]': 'true',
    'populate[blocks][on][sections.steps][populate][items]': 'true',
    'populate[blocks][on][sections.feature-grid][populate][items]': 'true',
    'populate[blocks][on][sections.before-after-gallery][populate][items]': 'true',
    'populate[blocks][on][sections.use-cases][populate][items]': 'true',
    'populate[blocks][on][sections.faq][populate][items]': 'true',
    'populate[blocks][on][sections.cta]': 'true',
    'populate[blocks][on][sections.rich-text]': 'true',
    'populate[blocks][on][sections.testimonials][populate][items]': 'true',
    'populate[blocks][on][sections.banner-inline][populate][image]': 'true',
  })

  const response = await $fetch<{
    data?: Array<Record<string, unknown>>
  }>(`${config.public.strapiUrl}/api/pages?${query.toString()}`, {
    headers: {
      Authorization: `Bearer ${config.strapiToken}`,
    },
  }).catch((error) => {
    throw createError({
      statusCode: error?.statusCode ?? 502,
      statusMessage: 'Failed to load page from Strapi',
    })
  })

  const item = response?.data?.[0]

  if (!item) {
    return null
  }

  return item
})
