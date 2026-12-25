// Références d'images cassées dans les dist consultants-gestion (après scripts/elaguer-dist.sh).
// Usage : node scripts/cg-images.mjs   → n'imprime que les totaux et les références introuvables.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const racine = 'dist';
const gabs = readdirSync('dist/gabarits').filter((d) => d.startsWith('consultants-gestion-d'));
const fichiers = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? fichiers(p) : /\.(html|css|js)$/.test(p) ? [p] : []; });
const IMG = /(?:src|href|srcset|content|poster)=["']([^"']+)["']|url\(\s*["']?([^"')]+)["']?\s*\)/g;
let refs = 0, casses = 0;
for (const g of gabs) {
  for (const f of fichiers(join('dist/gabarits', g))) {
    const s = readFileSync(f, 'utf8');
    for (const m of s.matchAll(IMG)) {
      for (const brut of (m[1] ?? m[2]).split(',')) {
        const u = brut.trim().split(/\s+/)[0].split(/[?#]/)[0];
        if (!/\.(webp|jpe?g|png|avif|svg|gif)$/i.test(u) || /^(https?:|data:)/.test(u)) continue;
        refs++;
        const p = u.startsWith('/') ? join(racine, u) : join(f, '..', u);
        if (!existsSync(p)) { casses++; if (casses <= 15) console.log('CASSÉE', f, u); }
      }
    }
  }
}
console.log(`références d'images : ${refs}, cassées : ${casses}`);
