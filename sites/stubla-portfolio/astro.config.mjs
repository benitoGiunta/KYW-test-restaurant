import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Typographie française : espace insécable avant « : », « ; » et « % » dans le texte et les attributs lus
// (content, alt, aria-label, title) du HTML produit ; scripts et styles restent intacts.
function insecables() {
  const poser = (s) => s.replace(/ ([:;%])/g, '\u00a0$1');
  const html = (s) => s.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<[^>]*>)/).map((m, i) => {
    if (i % 2 === 0) return poser(m);
    if (/^<(script|style)\b/.test(m)) return m;
    return m.replace(/\b(content|alt|aria-label|title)="[^"]*"/g, poser);
  }).join('');
  return {
    name: 'insecables',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const racine = fileURLToPath(dir);
        for (const f of await readdir(racine, { recursive: true })) {
          if (!f.endsWith('.html')) continue;
          const chemin = `${racine}/${f}`;
          await writeFile(chemin, html(await readFile(chemin, 'utf8')));
        }
      },
    },
  };
}

// `site` et `base` sont injectés par scripts/build-site.mjs (KYW_SITE, KYW_BASE) : ne pas les figer ici.
// En dev (`astro dev` sans variables) le site tourne à la racine.
export default defineConfig({
  site: process.env.KYW_SITE || 'https://kyw-test-restaurant.vercel.app',
  base: process.env.KYW_BASE || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap(), insecables()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
