import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import livraison from './livraison.mjs'; // R19 (D5) : liste de livraison bloquante

// `site` et `base` sont injectés par scripts/build-site.mjs (KYW_SITE, KYW_BASE) : ne pas les figer ici.
// En dev (`astro dev` sans variables) le site tourne à la racine.
export default defineConfig({
  site: process.env.KYW_SITE || 'https://kyw-test-restaurant.vercel.app',
  base: process.env.KYW_BASE || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap(), livraison()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
