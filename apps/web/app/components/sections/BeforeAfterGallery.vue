<script setup lang="ts">
import type { BeforeAfterGalleryBlock } from '@ai-headless-cms/shared'

defineProps<{
  block: BeforeAfterGalleryBlock
}>()
</script>

<template>
  <section class="section-card">
    <h2 class="section-title">{{ block.title }}</h2>
    <div class="grid two">
      <article v-for="(item, index) in block.items" :key="index" class="item-card">
        <div class="grid two">
          <div class="media-frame">
            <img v-if="item.beforeImage?.url" :src="item.beforeImage.url" :alt="item.caption || 'Before image'">
          </div>
          <div class="media-frame">
            <img v-if="item.afterImage?.url" :src="item.afterImage.url" :alt="item.caption || 'After image'">
          </div>
        </div>
        <p v-if="item.caption" class="section-copy">{{ item.caption }}</p>
      </article>
    </div>
  </section>
</template>
