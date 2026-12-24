import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Teinte de chaque photo, calculée à la construction : la bande de pied de couverture prend la couleur dominante
// de la maison (pixels saturés ; ciel et blancs écartés), ramenée à une clarté moyenne. Décorative, sans texte.
async function teintes() {
  const dossier = fileURLToPath(new URL('./public/photos/', import.meta.url));
  const sortie = {};
  for (const fichier of readdirSync(dossier).filter((f) => f.endsWith('.webp'))) {
    const buf = await sharp(dossier + fichier).resize(64, 64, { fit: 'cover' }).removeAlpha().raw().toBuffer();
    let r = 0, g = 0, b = 0, poids = 0;
    for (let i = 0; i < buf.length; i += 3) {
      const [pr, pg, pb] = [buf[i], buf[i + 1], buf[i + 2]];
      const max = Math.max(pr, pg, pb), min = Math.min(pr, pg, pb), l = (max + min) / 510;
      const s = max === min ? 0 : (max - min) / (255 - Math.abs(max + min - 255));
      const ciel = l > 0.5 && pb === max;
      const w = l > 0.15 && l < 0.75 && !ciel && s > 0.2 ? s * s : 0.001;
      r += pr * w; g += pg * w; b += pb * w; poids += w;
    }
    [r, g, b] = [r / poids, g / poids, b / poids];
    const l = (Math.max(r, g, b) + Math.min(r, g, b)) / 510;
    const k = l > 0 ? Math.min(0.46, Math.max(0.3, l)) / l : 1;
    const moyen = (r + g + b) / 3;
    const hex = [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round((moyen + (v - moyen) * 1.3) * k))).toString(16).padStart(2, '0')).join('');
    sortie[`photos/${fichier}`] = `#${hex}`;
  }
  return sortie;
}

// `site` et `base` sont injectés par scripts/build-site.mjs (KYW_SITE, KYW_BASE) : ne pas les figer ici.
export default defineConfig({
  site: process.env.KYW_SITE || 'https://kyw-test-restaurant.vercel.app',
  base: process.env.KYW_BASE || '/',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: { define: { __TEINTES__: JSON.stringify(await teintes()) } },
});
