export default defineEventHandler(async (event) => {
  const body = await readBody<{ secret?: string; slug?: string }>(event)
  const config = useRuntimeConfig(event)

  if (!body?.secret || body.secret !== config.revalidateSecret) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid secret' })
  }

  if (!body.slug) {
    throw createError({ statusCode: 400, statusMessage: 'Missing slug' })
  }

  return {
    revalidated: true,
    slug: body.slug,
    at: new Date().toISOString(),
  }
})
