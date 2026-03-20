import type { Page } from '@ai-headless-cms/shared'

export const useStrapiPage = async (slug: string) => {
  const { data: page } = await useFetch<Page | null>(`/api/page/${slug}`, {
    key: `page:${slug}`,
  })

  return {
    page,
  }
}
