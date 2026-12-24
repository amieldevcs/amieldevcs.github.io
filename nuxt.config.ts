// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxt/eslint', '@nuxt/fonts', '@nuxtjs/seo'],
  site: {
    url: 'https://amieldevcs.github.io',
    name: 'AmielDev',
  },
  devtools: { enabled: true },
  compatibilityDate: '2026-12-25',
  content: {
    experimental: {
      sqliteConnector: 'native',
    },
  },
})
