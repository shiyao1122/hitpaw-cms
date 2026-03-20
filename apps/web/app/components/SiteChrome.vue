<script setup lang="ts">
const route = useRoute()
const slug = computed(() => {
  const param = route.params.slug

  if (typeof param === 'string') {
    return param
  }

  if (Array.isArray(param)) {
    return param[0]
  }

  return ''
})

const { siteSetting } = await useSiteSetting()

useHead({
  bodyAttrs: {
    'data-theme': siteSetting.value?.themeKey || 'default',
  },
})
</script>

<template>
  <div class="site-shell">
    <GlobalBanner
      v-if="siteSetting?.topBanner"
      :banner="siteSetting.topBanner"
      placement="top"
      :slug="slug"
    />
    <SiteHeader :site-setting="siteSetting ?? null" />
    <NuxtPage />
    <SiteFooter :site-setting="siteSetting ?? null" />
    <GlobalBanner
      v-if="siteSetting?.bottomBanner"
      :banner="siteSetting.bottomBanner"
      placement="bottom"
      :slug="slug"
    />
  </div>
</template>
