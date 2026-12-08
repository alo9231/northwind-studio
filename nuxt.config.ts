export default defineNuxtConfig({
  ssr: false,
  future: {
    compatibilityVersion: 4,
  },
  compatibilityDate: '2024-11-01',
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  typescript: { strict: true },
  app: { 
    head: { 
      title: 'Northwind Studio', 
      htmlAttrs: { lang: 'ko' }, 
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      link: [{ rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css' }],
    } 
  },
})
 