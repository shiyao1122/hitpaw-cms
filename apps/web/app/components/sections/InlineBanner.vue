<script setup lang="ts">
import type { InlineBannerBlock } from '@ai-headless-cms/shared'

defineProps<{
  block: InlineBannerBlock
}>()
</script>

<template>
  <section
    class="section-card inline-banner"
    :class="[
      `inline-banner--${block.themeVariant || 'default'}`,
      `inline-banner--${block.layout || 'horizontal'}`,
      `inline-banner--${block.visibilityRule || 'all'}`,
    ]"
  >
    <div class="inline-banner__copy">
      <span v-if="block.badgeText" class="pill">{{ block.badgeText }}</span>
      <h2 class="section-title">{{ block.title }}</h2>
      <p v-if="block.description" class="section-copy">{{ block.description }}</p>
      <div class="button-row">
        <NuxtLink
          v-if="block.primaryButtonText && block.primaryButtonLink"
          class="button-link primary"
          :to="block.primaryButtonLink"
        >
          {{ block.primaryButtonText }}
        </NuxtLink>
        <NuxtLink
          v-if="block.secondaryButtonText && block.secondaryButtonLink"
          class="button-link secondary"
          :to="block.secondaryButtonLink"
        >
          {{ block.secondaryButtonText }}
        </NuxtLink>
      </div>
    </div>

    <div v-if="block.image?.url" class="media-frame inline-banner__media">
      <img :src="block.image.url" :alt="block.image.alternativeText || block.title">
    </div>
  </section>
</template>
