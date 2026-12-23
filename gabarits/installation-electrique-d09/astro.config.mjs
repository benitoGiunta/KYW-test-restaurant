import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Typographie française : espaces insécables dans le texte des pages construites (jamais dans les balises, scripts ou styles).
const insecables = {
  name: 'insecables',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const racine = fileURLToPath(dir);
      for (const f of await readdir(racine, { recursive: true })) {
        if (!f.endsWith('.html')) continue;
        const html = await readFile(racine + f, 'utf8');
        const sortie = html.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/).map((m, i) =>
          i % 2 ? m : m.replace(/ ([:;?!»€%])/g, '\u00a0$1').replace(/« /g, '«\u00a0')).join('');
        await writeFile(racine + f, sortie);
      }
    },
  },
};

// `site` et `base` sont injectés par scripts/build-site.mjs (KYW_SITE, KYW_BASE) : ne pas les figer ici.
// En dev (`astro dev` sans variables) le site tourne à la racine.
export default defineConfig({
  site: process.env.KYW_SITE || 'https://kyw-test-restaurant.vercel.app',
  base: process.env.KYW_BASE || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap(), insecables],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
