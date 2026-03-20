<script setup lang="ts">
import type { PageBlock } from '@ai-headless-cms/shared'

const route = useRoute()
const slug = computed(() => route.params.slug as string)
const { page } = await useStrapiPage(slug.value)
const { siteSetting } = await useSiteSetting()

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found',
  })
}

const sectionMap = {
  'sections.hero-primary': resolveComponent('HeroPrimary'),
  'sections.hero-simple': resolveComponent('HeroSimple'),
  'sections.steps': resolveComponent('StepsSection'),
  'sections.feature-grid': resolveComponent('FeatureGrid'),
  'sections.before-after-gallery': resolveComponent('BeforeAfterGallery'),
  'sections.use-cases': resolveComponent('UseCases'),
  'sections.faq': resolveComponent('FAQSection'),
  'sections.cta': resolveComponent('CTASection'),
  'sections.rich-text': resolveComponent('RichTextSection'),
  'sections.testimonials': resolveComponent('TestimonialsSection'),
  'sections.banner-inline': resolveComponent('InlineBanner'),
} satisfies Record<PageBlock['__component'], ReturnType<typeof resolveComponent>>

const activeTheme = computed(() => page.value?.themeOverride || siteSetting.value?.themeKey || 'default')
const activePopup = computed(() => page.value?.pagePopup || siteSetting.value?.globalPopup || null)

useSeoMeta({
  title: page.value.seoTitle || page.value.title,
  description: page.value.seoDescription || page.value.excerpt || undefined,
  ogTitle: page.value.seoTitle || page.value.title,
  ogDescription: page.value.seoDescription || page.value.excerpt || undefined,
  ogImage: page.value.ogImage?.url || siteSetting.value?.defaultSeoImage?.url,
})

useHead({
  bodyAttrs: {
    'data-theme': activeTheme.value,
  },
  link: [
    {
      rel: 'canonical',
      href: `${useRuntimeConfig().public.siteUrl}/${page.value.slug}`,
    },
  ],
})
</script>

<template>
  <main class="page-shell" v-if="page">
    <component
      :is="sectionMap[block.__component]"
      v-for="(block, index) in page.blocks"
      :key="`${block.__component}-${index}`"
      :block="block"
    />
    <PopupRenderer :popup="activePopup" :slug="page.slug" />
  </main>
</template>
