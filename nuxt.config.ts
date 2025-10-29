// nuxt.config.ts
// Nuxt 3 + @vite-pwa/nuxt PWA config for "Notas Rápidas"
export default defineNuxtConfig({
  modules: ['@vite-pwa/nuxt'],

  devtools: { enabled: false },

  typescript: { shim: false },

  app: {
    head: {
      title: 'Notas Rápidas',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0ea5e9' },
        { name: 'mobile-web-app-capable', content: 'yes' },                // ← quita warning
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' },
        { name: 'application-name', content: 'Notas Rápidas' }
      ],
      link: [
        // Favicons que usa el diálogo de instalación/pestaña
        { rel: 'icon', type: 'image/png', href: '/icons/pwa-192x192.png?v=5' },
        { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png?v=5' },
        { rel: 'manifest', href: '/manifest.webmanifest' }
      ]
    }
  },

  css: ['@/assets/css/main.css'],

  pwa: {
    registerType: 'autoUpdate',
    client: { registerPlugin: false },
    manifest: {
      name: 'Notas Rápidas',
      short_name: 'Notas',
      description: 'PWA de notas offline con Nuxt 3 + Vue 3',
      theme_color: '#0ea5e9',
      background_color: '#ffffff',
      display: 'standalone',
      start_url: '/',
      lang: 'es',
      // 🔥 bust de caché para que Chrome tome los íconos nuevos
      icons: [
        { src: '/icons/pwa-maskable-512x512.png?v=5', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        { src: '/icons/pwa-512x512.png?v=5', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: '/icons/pwa-192x192.png?v=5', sizes: '192x192', type: 'image/png', purpose: 'any' }
      ]
    },
    workbox: {
      navigateFallback: '/offline',
      navigateFallbackAllowlist: [/^\/(?!offline)/],
      globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,woff2}'],
      runtimeCaching: [
        {
          urlPattern: ({ request }) => request.mode === 'navigate',
          handler: 'NetworkFirst',
          options: { cacheName: 'html-cache' }
        },
        {
          urlPattern: ({ request }) => ['style', 'script', 'worker'].includes(request.destination),
          handler: 'StaleWhileRevalidate',
          options: { cacheName: 'asset-cache' }
        },
        {
          urlPattern: ({ request }) => ['image', 'font'].includes(request.destination),
          handler: 'CacheFirst',
          options: {
            cacheName: 'static-resources',
            expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 365 }
          }
        }
      ]
    },
    // SW desactivado en desarrollo (evita cachés molestas en dev)
    devOptions: { enabled: false, suppressWarnings: true, navigateFallbackAllowlist: [/^\/$/, /^\/offline/] }
  },

  nitro: {
    prerender: { routes: ['/offline'] }
  },

  compatibilityDate: '2025-10-27'
})
