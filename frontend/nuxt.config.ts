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
      { code: 'ar', language: 'ar-EG', name: 'العربية', dir: 'rtl', file: 'ar.json' },
      { code: 'en', language: 'en-US', name: 'English', dir: 'ltr', file: 'en.json' },
    ],
    defaultLocale: 'ar',
    langDir: 'locales/',
    strategy: 'prefix_except_default',
    baseUrl: process.env.NUXT_PUBLIC_APP_URL || 'http://localhost:3000',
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

  // Inline script to prevent dark-mode FOUC (runs before first paint)
  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap',
        },
      ],
      script: [
        {
          innerHTML: `(function(){try{var t=localStorage.getItem('dentra_theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          type: 'text/javascript',
        },
      ],
    },
  },

  devtools: { enabled: true },

  // Temporarily disable SSR for dev (TODO: re-enable for production)
  ssr: true,
})
