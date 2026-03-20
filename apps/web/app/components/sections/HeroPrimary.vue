<script setup lang="ts">
import type { HeroPrimaryBlock } from '@ai-headless-cms/shared'

defineProps<{
  block: HeroPrimaryBlock
}>()
</script>

<template>
  <section class="section-card hero">
    <div>
      <span v-if="block.badgeText" class="pill">{{ block.badgeText }}</span>
      <h1>{{ block.title }}</h1>
      <p v-if="block.subtitle" class="section-copy">{{ block.subtitle }}</p>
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
    <div class="media-frame">
      <img
        v-if="block.heroImage?.url"
        :src="block.heroImage.url"
        :alt="block.heroImage.alternativeText || block.title"
      >
    </div>
  </section>
</template>
