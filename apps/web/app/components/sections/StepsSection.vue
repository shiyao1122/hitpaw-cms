<script setup lang="ts">
import type { StepsBlock } from '@ai-headless-cms/shared'

defineProps<{
  block: StepsBlock
}>()
</script>

<template>
  <section class="section-card">
    <h2 class="section-title">{{ block.title }}</h2>
    <div class="grid three">
      <article v-for="item in block.items" :key="item.stepNumber" class="item-card step-card">
        <span class="step-number">{{ String(item.stepNumber).padStart(2, '0') }}</span>
        <h3>{{ item.title }}</h3>
        <p class="section-copy">{{ item.description }}</p>
      </article>
    </div>
  </section>
</template>
