<script setup lang="ts">
import type { RichTextBlock } from '@ai-headless-cms/shared'

defineProps<{
  block: RichTextBlock
}>()
</script>

<template>
  <section class="section-card">
    <h2 v-if="block.title" class="section-title">{{ block.title }}</h2>
    <div class="rich-text rich-copy" v-html="block.content" />
  </section>
</template>
