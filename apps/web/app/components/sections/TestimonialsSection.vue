<script setup lang="ts">
import type { TestimonialsBlock } from '@ai-headless-cms/shared'

defineProps<{
  block: TestimonialsBlock
}>()
</script>

<template>
  <section class="section-card">
    <h2 class="section-title">{{ block.title }}</h2>
    <div class="grid three">
      <article v-for="item in block.items" :key="item.name" class="item-card">
        <p class="section-copy">“{{ item.content }}”</p>
        <strong>{{ item.name }}</strong>
        <p v-if="item.role" class="section-copy">{{ item.role }}</p>
      </article>
    </div>
  </section>
</template>
