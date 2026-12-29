import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/', // served from the root of korb.sidkodr.com
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // A new version downloads in the background and appears the next time the app opens,
      // so it never reloads while someone is shopping.
      registerType: 'autoUpdate',
      includeManifestIcons: false, // globPatterns below already includes them
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png}'],
      },
      manifest: {
        id: '/',
        name: 'Korb',
        short_name: 'Korb',
        description: 'Paste a messy grocery list in English or German and get it sorted by aisle.',
        lang: 'en',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        // Splash screen color, matching the icon. Once the app is open, the theme-color
        // tag in index.html follows light and dark mode.
        theme_color: '#2a1238',
        background_color: '#2a1238',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
