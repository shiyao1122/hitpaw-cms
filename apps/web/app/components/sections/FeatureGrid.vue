<script setup lang="ts">
import type { FeatureGridBlock } from '@ai-headless-cms/shared'

defineProps<{
  block: FeatureGridBlock
}>()
</script>

<template>
  <section class="section-card">
    <h2 class="section-title">{{ block.title }}</h2>
    <p v-if="block.subtitle" class="section-copy">{{ block.subtitle }}</p>
    <div class="grid three">
      <article v-for="item in block.items" :key="item.title" class="item-card feature-card">
        <h3>{{ item.title }}</h3>
        <p class="section-copy">{{ item.description }}</p>
      </article>
    </div>
  </section>
</template>
