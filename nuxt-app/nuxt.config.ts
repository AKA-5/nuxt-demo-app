// https://nuxt.com/docs/api/configuration/nuxt-config
import Material from '@primevue/themes/material'
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['primeicons/primeicons.css'],
  modules: ['@primevue/nuxt-module'],
  primevue: {
    options: {
      ripple: true,
      theme: {
        preset: Material
      }
    }
  }
})
