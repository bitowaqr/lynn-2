// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: 'My Awesome App'
    }
  },
  modules: ['@nuxtjs/tailwindcss', '~/modules/error-checker'],
  vite: {
    server: {
      watch: {
        usePolling: true
      }
    }
  },
  plugins: ['~/plugins/proxy-navigation.client.ts',  '~/plugins/ready-checker.client.ts'],
  compatibilityDate: '2025-05-15',
  // Disable devtools in production and when running in an iframe to avoid cross-origin errors
  devtools: {
    enabled: false
  },
  devServer: {
    host: '0.0.0.0'
  },
})
