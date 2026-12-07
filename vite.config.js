
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// Ruta del repositorio en GitHub Pages
const REPO_BASE = '/Tll1react/'

export default defineConfig({
  base: REPO_BASE,

  plugins: [
    react(),

    VitePWA({
      registerType: 'autoUpdate',

      workbox: {
        // Archivos incluidos en la precarga de la PWA
        globPatterns: [
          '**/*.{js,css,html,ico,png,svg,jpg,jpeg,webmanifest}'
        ],

        runtimeCaching: [
          {
            // CACHÉ DE IMÁGENES DE RICK AND MORTY
            urlPattern:
              /^https:\/\/rickandmortyapi\.com\/api\/character\/avatar\/\d+\.jpeg$/i,

            handler: 'CacheFirst',

            options: {
              cacheName: 'rickandmorty-avatars',

              expiration: {
                maxEntries: 500,
                maxAgeSeconds: 60 * 60 * 24 * 30
              },

              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          },

          {
            // CACHÉ DE RESPUESTAS JSON DE LA API
            urlPattern:
              /^https:\/\/rickandmortyapi\.com\/api\/character\/(?:\?.*)?$/i,

            handler: 'CacheFirst',

            options: {
              cacheName: 'rickandmorty-character-pages',

              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24
              },

              cacheableResponse: {
                statuses: [200]
              }
            }
          }
        ]
      },

      // CONFIGURACIÓN DEL MANIFIESTO PWA
      manifest: {
        id: REPO_BASE,
        name: 'Taller 1 - React',
        short_name: 'T1 React',
        description: 'Aplicación web desarrollada con React.',

        start_url: REPO_BASE,
        scope: REPO_BASE,

        display: 'standalone',
        background_color: '#111827',
        theme_color: '#111827',
        lang: 'es',

        icons: [
          {
            src: 'images2.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'images.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          }
        ]
      }
    })
  ]
})
