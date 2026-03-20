import { parseSiteSetting } from '@ai-headless-cms/shared'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const query = new URLSearchParams({
    'populate[logo]': 'true',
    'populate[logoDark]': 'true',
    'populate[defaultSeoImage]': 'true',
    'populate[headerNavigation]': 'true',
    'populate[footerNavigationGroups][populate][links]': 'true',
    'populate[socialLinks]': 'true',
    'populate[topBanner]': 'true',
    'populate[bottomBanner]': 'true',
    'populate[globalPopup][populate][image]': 'true',
  })

  const response = await $fetch<{
    data?: Record<string, unknown> | null
  }>(`${config.public.strapiUrl}/api/site-setting?${query.toString()}`, {
    headers: {
      Authorization: `Bearer ${config.strapiToken}`,
    },
  }).catch(() => ({ data: null }))

  if (!response.data) {
    return {
      siteName: 'AI Headless CMS',
      themeKey: 'default',
    }
  }

  return parseSiteSetting(response.data)
})
