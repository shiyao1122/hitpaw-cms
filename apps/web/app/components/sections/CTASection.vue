<script setup lang="ts">
import type { CtaBlock } from '@ai-headless-cms/shared'

defineProps<{
  block: CtaBlock
}>()
</script>

<template>
  <section class="section-card cta-card">
    <h2 class="section-title">{{ block.title }}</h2>
    <p v-if="block.description" class="section-copy">{{ block.description }}</p>
    <div class="button-row">
      <NuxtLink
        v-if="block.buttonText && block.buttonLink"
        class="button-link primary"
        :to="block.buttonLink"
      >
        {{ block.buttonText }}
      </NuxtLink>
    </div>
    <p v-if="block.note" class="note">{{ block.note }}</p>
  </section>
</template>
