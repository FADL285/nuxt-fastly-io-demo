// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/image'],
  image: {
    providers: {
      fastlyIo: {
        provider: '~/providers/fastly-io',
        options: {
          baseURL: 'https://demo.fastly.com',
        },
      },
    },
  },
})
