<script setup lang="ts">
import type { GlobalBanner as GlobalBannerType } from '@ai-headless-cms/shared'

const props = defineProps<{
  banner: GlobalBannerType
  placement: 'top' | 'bottom'
  slug?: string
}>()

const dismissed = useState(`banner:${props.placement}:${props.slug ?? 'global'}`, () => false)

const isWithinWindow = computed(() => {
  const now = Date.now()
  const startAt = props.banner.startAt ? Date.parse(props.banner.startAt) : undefined
  const endAt = props.banner.endAt ? Date.parse(props.banner.endAt) : undefined

  if (Number.isFinite(startAt) && startAt! > now) {
    return false
  }

  if (Number.isFinite(endAt) && endAt! < now) {
    return false
  }

  return true
})

const matchesPageRules = computed(() => {
  const slug = props.slug
  const whitelist = props.banner.showOnPages ?? []
  const blacklist = props.banner.hideOnPages ?? []

  if (whitelist.length > 0) {
    return slug ? whitelist.includes(slug) : whitelist.includes('')
  }

  if (slug && blacklist.includes(slug)) {
    return false
  }

  return true
})

const isVisible = computed(() => {
  return Boolean(props.banner.enabled) && isWithinWindow.value && matchesPageRules.value && !dismissed.value
})

onMounted(() => {
  if (!props.banner.closable) {
    return
  }

  const storageKey = `banner:${props.placement}:${props.slug ?? 'global'}`
  dismissed.value = window.localStorage.getItem(storageKey) === '1'
})

const closeBanner = () => {
  if (!props.banner.closable) {
    return
  }

  const storageKey = `banner:${props.placement}:${props.slug ?? 'global'}`
  dismissed.value = true
  window.localStorage.setItem(storageKey, '1')
}
</script>

<template>
  <aside
    v-if="isVisible"
    class="global-banner"
    :class="[`global-banner--${placement}`, `global-banner--${banner.themeVariant || 'default'}`]"
  >
    <div class="global-banner__inner">
      <p>{{ banner.text }}</p>
      <div class="global-banner__actions">
        <NuxtLink v-if="banner.linkText && banner.linkUrl" class="global-banner__link" :to="banner.linkUrl">
          {{ banner.linkText }}
        </NuxtLink>
        <button v-if="banner.closable" type="button" class="global-banner__close" @click="closeBanner">
          Close
        </button>
      </div>
    </div>
  </aside>
</template>
