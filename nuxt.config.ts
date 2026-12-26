// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'
import type { Plugin } from 'vite'

/**
 * Nuxt 4.7 sets `css.devSourcemap`, which Vite deprecated in favour of
 * `dev.sourcemap.css`, while @tailwindcss/vite 4.3 still reads the old option.
 * Can be removed once both have switched.
 */
function cssSourcemapCompat(): Plugin {
  let enabled: boolean | undefined
  return {
    name: 'css-sourcemap-compat',
    enforce: 'pre',
    config(config) {
      enabled = config.css?.devSourcemap
      if (enabled === undefined) return
      delete config.css!.devSourcemap
      return { dev: { sourcemap: { css: enabled } } }
    },
    configResolved(config) {
      if (enabled !== undefined) Object.assign(config.css, { devSourcemap: enabled })
    },
  }
}

export default defineNuxtConfig({
  modules: [
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxtjs/color-mode',
    'nuxt-og-image',
    '@nuxtjs/sitemap',
    '@nuxt/content',
    'reka-ui/nuxt',
    '@vueuse/nuxt',
  ],
  devtools: {
    enabled: true,
  },
  css: ['~/assets/css/main.css'],
  site: {
    // production URL for canonical links, the sitemap and OG images
    url: 'https://lennart.zellmer.dev',
  },
  colorMode: {
    classSuffix: '',
  },
  content: {
    renderer: {
      anchorLinks: false,
    },
  },
  compatibilityDate: '2026-01-03',
  nitro: {
    prerender: {
      routes: ['/rss.xml'],
    },
  },
  vite: {
    plugins: [cssSourcemapCompat(), tailwindcss()],
  },
  typescript: {
    tsConfig: {
      compilerOptions: {
        esModuleInterop: true,
      },
    },
  },
  fonts: {
    families: [
      { name: 'Geist', provider: 'google', weights: ['100 900'], global: true },
      { name: 'Lilex', provider: 'google' },
    ],
  },
  icon: {
    cssLayer: 'base',
  },
  image: {
    provider: 'ipx',
    screens: {
      'xs': 345,
      'sm': 640,
      'md': 800,
      'lg': 1024,
      'xl': 1280,
      'xxl': 1600,
      '2xl': 1536,
    },
  },
})
