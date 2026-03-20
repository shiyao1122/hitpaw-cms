<script setup lang="ts">
import type { FaqBlock } from '@ai-headless-cms/shared'

defineProps<{
  block: FaqBlock
}>()
</script>

<template>
  <section class="section-card">
    <h2 class="section-title">{{ block.title }}</h2>
    <div class="grid">
      <details v-for="item in block.items" :key="item.question" class="item-card faq-card">
        <summary>{{ item.question }}</summary>
        <div class="rich-text" v-html="item.answer" />
      </details>
    </div>
  </section>
</template>
