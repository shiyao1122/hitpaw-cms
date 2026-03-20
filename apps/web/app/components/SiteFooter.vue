<script setup lang="ts">
import type { SiteSetting } from '@ai-headless-cms/shared'

defineProps<{
  siteSetting: SiteSetting | null
}>()
</script>

<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <h2>{{ siteSetting?.siteName || 'AI Headless CMS' }}</h2>
        <p v-if="siteSetting?.footerDisclaimer" class="site-footer__disclaimer">
          {{ siteSetting.footerDisclaimer }}
        </p>
      </div>

      <div v-if="siteSetting?.footerNavigationGroups?.length" class="site-footer__groups">
        <section v-for="group in siteSetting.footerNavigationGroups" :key="group.title" class="site-footer__group">
          <h3>{{ group.title }}</h3>
          <NuxtLink
            v-for="link in group.links"
            :key="`${group.title}-${link.href}`"
            class="site-footer__link"
            :to="link.href"
            :target="link.target || '_self'"
          >
            {{ link.label }}
          </NuxtLink>
        </section>
      </div>

      <div v-if="siteSetting?.socialLinks?.length" class="site-footer__socials">
        <NuxtLink
          v-for="social in siteSetting.socialLinks"
          :key="`${social.platform}-${social.href}`"
          class="site-footer__social"
          :to="social.href"
          target="_blank"
        >
          {{ social.label }}
        </NuxtLink>
      </div>
    </div>
    <div class="site-footer__meta">
      <p>{{ siteSetting?.footerCopyright || 'Copyright © AI Headless CMS' }}</p>
    </div>
  </footer>
</template>
