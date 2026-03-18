import tailwindcss from '@tailwindcss/vite';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  modules: ['@nuxtjs/i18n', 'shadcn-nuxt'],

  // Tailwind CSS v4 — uses @tailwindcss/vite directly
  vite: {
    plugins: [tailwindcss()],
  },

  css: ['~/assets/css/main.css'],

  // i18n — Bilingual AR + EN with RTL
  i18n: {
    locales: [
      { code: 'ar', name: 'العربية', dir: 'rtl', file: 'ar.json' },
      { code: 'en', name: 'English', dir: 'ltr', file: 'en.json' },
    ],
    defaultLocale: 'ar',
    langDir: 'locales/',
    strategy: 'prefix_except_default',
    vueI18n: './i18n.config.ts',
  },

  // shadcn-vue
  shadcn: {
    prefix: '',
    componentDir: './app/components/ui',
  },

  // TypeScript strict
  typescript: {
    strict: true,
  },

  // Runtime config
  runtimeConfig: {
    // Server-only — backend URL only used by Nitro proxy (never exposed to client)
    apiUrl: process.env.NUXT_API_URL || 'http://localhost:4000',
    public: {
      appUrl: process.env.NUXT_PUBLIC_APP_URL || 'http://localhost:3000',
    },
  },

  devtools: { enabled: true },

  // Temporarily disable SSR for dev (TODO: re-enable for production)
  ssr: true,
})
