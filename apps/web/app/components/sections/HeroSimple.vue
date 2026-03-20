<script setup lang="ts">
import type { HeroSimpleBlock } from '@ai-headless-cms/shared'

defineProps<{
  block: HeroSimpleBlock
}>()
</script>

<template>
  <section class="section-card">
    <h1 class="section-title">{{ block.title }}</h1>
    <p v-if="block.subtitle" class="section-copy">{{ block.subtitle }}</p>
  </section>
</template>
