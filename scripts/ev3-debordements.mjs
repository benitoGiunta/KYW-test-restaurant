// Débordements horizontaux à 360 et 390 px sur toutes les pages des gabarits entreprise-generale-v3 (passe défauts communs).
// Usage : node scripts/eg-debordements.mjs <port> [dXX ...]   (serveur : scripts/serve-gabarit.sh <port>, racine dist/)
// N'imprime que les écarts : page, largeur, scrollWidth et les 3 éléments les plus débordants.
import { chromium } from 'playwright';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const [port, ...ids] = process.argv.slice(2);
const racine = 'dist/gabarits';
const gabs = readdirSync(racine).filter((d) => d.startsWith('entreprise-generale-v3-d') && (!ids.length || ids.some((i) => d.endsWith(i))));
const pages = (dir, base = '') => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  if (statSync(p).isDirectory()) return f === '_astro' ? [] : pages(p, `${base}${f}/`);
  return f === 'index.html' ? [base] : [];
});
const nav = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
let n = 0, ecarts = 0;
for (const g of gabs) {
  for (const largeur of [360, 390]) {
    const ctx = await nav.newContext({ viewport: { width: largeur, height: 800 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    for (const chemin of pages(join(racine, g))) {
      n++;
      await page.goto(`http://127.0.0.1:${port}/gabarits/${g}/${chemin}`, { waitUntil: 'load' });
      await page.waitForTimeout(150);
      const r = await page.evaluate(() => {
        const cw = document.documentElement.clientWidth, sw = Math.max(document.documentElement.scrollWidth, document.body.scrollWidth);
        const clip = (el) => { for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o !== 'visible') { const r = a.getBoundingClientRect(); if (r.right <= cw + 1) return true; } } return false; };
        const fautifs = [];
        for (const el of document.querySelectorAll('body *')) {
          const b = el.getBoundingClientRect();
          if (b.right > cw + 1 && b.width > 0 && b.left < cw && getComputedStyle(el).visibility !== 'hidden' && !el.closest('[aria-hidden="true"]') && !clip(el)) fautifs.push({ d: Math.round(b.right - cw), s: `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}` });
        }
        fautifs.sort((a, b) => b.d - a.d);
        return { sw, cw, f: fautifs.slice(0, 3) };
      });
      if (r.sw > r.cw || r.f.length) { ecarts++; console.log(`${g} ${largeur} /${chemin} sw=${r.sw} cw=${r.cw} ${r.f.map((x) => `${x.s}(+${x.d})`).join(' ')}`); }
    }
    await ctx.close();
  }
}
await nav.close();
console.log(`pages×largeurs : ${n}, débordements : ${ecarts}`);
