<script setup lang="ts">
import type { PopupConfig } from '@ai-headless-cms/shared'

const props = defineProps<{
  popup: PopupConfig | null | undefined
  slug?: string
}>()

const isOpen = ref(false)
const hasMounted = ref(false)

const storageKey = computed(() => `popup:${props.slug ?? 'global'}:${props.popup?.title ?? 'untitled'}`)

const isWithinWindow = () => {
  if (!props.popup?.enabled) {
    return false
  }

  const now = Date.now()
  const startAt = props.popup.startAt ? Date.parse(props.popup.startAt) : undefined
  const endAt = props.popup.endAt ? Date.parse(props.popup.endAt) : undefined

  if (Number.isFinite(startAt) && startAt! > now) {
    return false
  }

  if (Number.isFinite(endAt) && endAt! < now) {
    return false
  }

  return true
}

const canRenderOnDevice = () => {
  if (!props.popup) {
    return false
  }

  const isMobile = window.matchMedia('(max-width: 767px)').matches

  if (isMobile && props.popup.showOnMobile === false) {
    return false
  }

  if (!isMobile && props.popup.showOnDesktop === false) {
    return false
  }

  return true
}

const shouldSkipByFrequency = () => {
  if (!props.popup) {
    return true
  }

  if (props.popup.frequency === 'always') {
    return false
  }

  if (props.popup.frequency === 'session') {
    return window.sessionStorage.getItem(storageKey.value) === '1'
  }

  return window.localStorage.getItem(storageKey.value) === '1'
}

const markSeen = () => {
  if (!props.popup || props.popup.frequency === 'always') {
    return
  }

  if (props.popup.frequency === 'session') {
    window.sessionStorage.setItem(storageKey.value, '1')
    return
  }

  window.localStorage.setItem(storageKey.value, '1')
}

const openPopup = () => {
  if (!isWithinWindow() || !canRenderOnDevice() || shouldSkipByFrequency()) {
    return
  }

  isOpen.value = true
}

const closePopup = () => {
  isOpen.value = false
  markSeen()
}

onMounted(() => {
  hasMounted.value = true

  if (!props.popup?.enabled) {
    return
  }

  if (props.popup.triggerType === 'immediate') {
    openPopup()
    return
  }

  if (props.popup.triggerType === 'scroll') {
    const handler = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollHeight <= 0 ? 100 : Math.round((window.scrollY / scrollHeight) * 100)

      if (progress >= (props.popup?.triggerScrollPercent ?? 50)) {
        openPopup()
        window.removeEventListener('scroll', handler)
      }
    }

    window.addEventListener('scroll', handler, { passive: true })
    return
  }

  if (props.popup.triggerType === 'exit_intent') {
    const handler = (event: MouseEvent) => {
      if (event.clientY <= 12) {
        openPopup()
        document.removeEventListener('mouseleave', handler)
      }
    }

    document.addEventListener('mouseleave', handler)
    return
  }

  window.setTimeout(() => {
    openPopup()
  }, props.popup.triggerDelayMs ?? 1200)
})
</script>

<template>
  <Teleport to="body">
    <div v-if="hasMounted && popup?.enabled && isOpen" class="popup-backdrop" @click.self="closePopup">
      <section class="popup-card" :class="`popup-card--${popup.themeVariant || 'default'}`">
        <div class="popup-card__media" v-if="popup.image?.url">
          <img :src="popup.image.url" :alt="popup.image.alternativeText || popup.title || 'Popup image'">
        </div>
        <div class="popup-card__content">
          <button type="button" class="popup-card__close" @click="closePopup">Close</button>
          <p v-if="popup.themeVariant" class="pill">{{ popup.themeVariant }}</p>
          <h2>{{ popup.title }}</h2>
          <p v-if="popup.description" class="section-copy">{{ popup.description }}</p>
          <div class="button-row">
            <NuxtLink
              v-if="popup.primaryButtonText && popup.primaryButtonLink"
              class="button-link primary"
              :to="popup.primaryButtonLink"
              @click="closePopup"
            >
              {{ popup.primaryButtonText }}
            </NuxtLink>
            <NuxtLink
              v-if="popup.secondaryButtonText && popup.secondaryButtonLink"
              class="button-link secondary"
              :to="popup.secondaryButtonLink"
              @click="closePopup"
            >
              {{ popup.secondaryButtonText }}
            </NuxtLink>
          </div>
        </div>
      </section>
    </div>
  </Teleport>
</template>
