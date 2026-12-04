export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  future: {
    compatibilityVersion: 4,
  },
  css: ['~/assets/css/main.css'],
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/supabase'
  ],
  runtimeConfig: {
  stripeSecretKey: process.env.STRIPE_SECRET_KEY || '',
  stripeDonationCurrency: process.env.STRIPE_DONATION_CURRENCY || 'usd'
  },
  supabase: {
    redirect: false,
    clientOptions: {
      auth: {
        flowType: 'pkce',
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        experimental: {
          passkey: true
        }
      }
    }
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      title: 'Lyra Social Group',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ],
      meta: [
        {
          name: 'description',
          content: 'Join Lyra Social Group, where global connections and immersive digital experiences come to life. Participate in virtual events, share your ideas, and be part of a vibrant online community.'
        },
        { name: 'theme-color', content: '#A033ED' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Lyra Social Group' },
        { property: 'og:title', content: 'Lyra Social Group' },
        {
          property: 'og:description',
          content: 'Join Lyra Social Group, where global connections and immersive digital experiences come to life. Participate in virtual events, share your ideas, and be part of a vibrant online community.'
        },
        { property: 'og:image', content: 'https://lyrasocialgroup.tech/og-image.png' },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Lyra Social Group logo' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Lyra Social Group' },
        {
          name: 'twitter:description',
          content: 'Join Lyra Social Group, where global connections and immersive digital experiences come to life. Participate in virtual events, share your ideas, and be part of a vibrant online community.'
        },
        { name: 'twitter:image', content: 'https://lyrasocialgroup.tech/og-image.png' },
        { name: 'twitter:image:alt', content: 'Lyra Social Group logo' }
      ]
    }
  }
})
