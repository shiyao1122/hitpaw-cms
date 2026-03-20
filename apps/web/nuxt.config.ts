import process from 'node:process'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  srcDir: 'app',
  modules: [],
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  css: ['~/assets/main.css'],
  runtimeConfig: {
    strapiToken: process.env.NUXT_STRAPI_TOKEN,
    revalidateSecret: process.env.REVALIDATE_SECRET,
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
      strapiUrl: process.env.NUXT_STRAPI_URL ?? 'http://localhost:1337',
    },
  },
  nitro: {
    routeRules: {
      '/api/**': {
        cache: false,
      },
    },
  },
  build: {
    transpile: ['@ai-headless-cms/shared'],
  },
})
