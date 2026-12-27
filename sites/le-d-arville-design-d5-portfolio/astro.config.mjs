import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import livraison from './livraison.mjs';

// `site` et `base` sont injectés par scripts/build-site.mjs (KYW_SITE, KYW_BASE) : ne pas les figer ici.
// En dev (`astro dev` sans variables) le site tourne à la racine.
// `livraison` : contrôle bloquant R19 (d5.md), seul ajout par rapport aux autres sites.
export default defineConfig({
  site: process.env.KYW_SITE || 'https://kyw-test-restaurant.vercel.app',
  base: process.env.KYW_BASE || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap(), livraison()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
