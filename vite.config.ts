import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: '/nuit_info_2026/',
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Musée des réussites de l’Humanité',
        short_name: 'Musée 2046',
        lang: 'fr',
        display: 'standalone',
        theme_color: '#1f47a8',
        background_color: '#ffffff',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml' }],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,webp,json,woff2}'],
      },
    }),
  ],
});
