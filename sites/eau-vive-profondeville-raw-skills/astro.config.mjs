import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import controleLivraison from './verifier-livraison.mjs';

// `site` et `base` sont injectés par scripts/build-site.mjs (KYW_SITE, KYW_BASE) : ne pas les figer ici.
// En dev (`astro dev` sans variables) le site tourne à la racine.
// Seul ajout raw-skills : controleLivraison (R19), qui fait échouer le build s'il manque un élément de livraison.
export default defineConfig({
  site: process.env.KYW_SITE || 'https://kyw-test-restaurant.vercel.app',
  base: process.env.KYW_BASE || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap(), controleLivraison()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
