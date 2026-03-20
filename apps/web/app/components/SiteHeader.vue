<script setup lang="ts">
import type { SiteSetting } from '@ai-headless-cms/shared'

defineProps<{
  siteSetting: SiteSetting | null
}>()
</script>

<template>
  <header class="site-header">
    <div class="site-header__inner">
      <NuxtLink class="site-brand" to="/">
        <img
          v-if="siteSetting?.logo?.url"
          class="site-brand__logo"
          :src="siteSetting.logo.url"
          :alt="siteSetting.logo.alternativeText || siteSetting.siteName || 'Site logo'"
        >
        <span class="site-brand__text">{{ siteSetting?.siteName || 'AI Headless CMS' }}</span>
      </NuxtLink>

      <nav v-if="siteSetting?.headerNavigation?.length" class="site-nav" aria-label="Primary navigation">
        <NuxtLink
          v-for="link in siteSetting.headerNavigation"
          :key="`${link.href}-${link.label}`"
          class="site-nav__link"
          :class="{ 'site-nav__link--button': link.isButton, 'site-nav__link--highlight': link.highlight }"
          :to="link.href"
          :target="link.target || '_self'"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
