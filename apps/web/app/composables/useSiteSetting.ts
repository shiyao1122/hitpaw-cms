import type { SiteSetting } from '@ai-headless-cms/shared'

export const useSiteSetting = async () => {
  const { data: siteSetting } = await useFetch<SiteSetting | null>('/api/site-setting', {
    key: 'site-setting',
  })

  return {
    siteSetting,
  }
}
