import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` et `base` sont injectés par scripts/build-site.mjs (KYW_SITE, KYW_BASE) : ne pas les figer ici.
// Pas de prefetch ni de ClientRouter par défaut (G11) : le JS d'une page M0 se limite au menu, au formulaire
// et au statut d'ouverture.
export default defineConfig({
  site: process.env.KYW_SITE || 'https://kyw-test-restaurant.vercel.app',
  base: process.env.KYW_BASE || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
});
