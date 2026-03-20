<script setup lang="ts">
import type { UseCasesBlock } from '@ai-headless-cms/shared'

defineProps<{
  block: UseCasesBlock
}>()
</script>

<template>
  <section class="section-card">
    <h2 class="section-title">{{ block.title }}</h2>
    <div class="grid three">
      <article v-for="item in block.items" :key="item.title" class="item-card">
        <h3>{{ item.title }}</h3>
        <p class="section-copy">{{ item.description }}</p>
      </article>
    </div>
  </section>
</template>
