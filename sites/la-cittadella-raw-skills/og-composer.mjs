#!/usr/bin/env node
// Compose les og:image 1200×630 (R19) : couvercle kraft, charnière, drapeau, titre en Bodoni, photo du dossier.
// Usage (depuis la racine du dépôt) : node sites/la-cittadella-raw-skills/og-composer.mjs
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch } from '/home/user/KYW-test-restaurant/.claude/skills/awwwards/scripts/browser.mjs';

const racine = 'sites/la-cittadella-raw-skills';
const b64 = (f) => readFileSync(join(racine, f)).toString('base64');
const fontes = `@font-face{font-family:B;src:url(data:font/woff2;base64,${b64('public/fonts/bodoni-moda-600-italic.woff2')});font-style:italic;font-weight:600}
@font-face{font-family:F;src:url(data:font/woff2;base64,${b64('public/fonts/figtree-latin-600-normal.woff2')});font-weight:600}`;
const cartes = [
  { id: 'accueil', onglet: 'Pizzeria · Namur', titre: 'Pizzas italiennes à emporter, livrées dans Namur', photo: '01-pizza-hero.jpg', pos: '50% 55%' },
  { id: 'carte', onglet: 'La carte', titre: 'Une cinquantaine de pizzas, de 8 à 12 €', photo: '02-boite-pizza-ouverte.jpg', pos: '50% 50%' },
  { id: 'maison', onglet: 'La maison', titre: 'Dix ans de pizza en Italie, puis Namur', photo: '07-boite-pizza-large.jpg', pos: '30% 50%' },
  { id: 'infos', onglet: 'Infos', titre: 'Avenue des Combattants 2, à Namur', photo: '07-boite-pizza-large.jpg', pos: '60% 50%' },
];
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of cartes) {
  const html = `<!doctype html><html><head><style>${fontes}
  *{box-sizing:border-box;margin:0}
  body{width:1200px;height:630px;background:#2b1d14;padding:28px;font-family:F}
  .c{position:relative;height:100%;background:#eadfcf;display:grid;grid-template-columns:590px 1fr;align-items:center;gap:0;
    clip-path:polygon(36px 0,calc(100% - 36px) 0,100% 36px,100% calc(100% - 36px),calc(100% - 36px) 100%,36px 100%,0 calc(100% - 36px),0 36px)}
  .c::before{content:'';position:absolute;left:36px;right:36px;top:24px;border-top:2px dashed #8a6f55;opacity:.8}
  .t{padding:40px 0 30px 56px;position:relative;z-index:2}
  .o{display:flex;align-items:center;gap:12px;font-size:20px;letter-spacing:.18em;text-transform:uppercase;color:#5a4636;margin-bottom:22px}
  .o i{display:inline-block;width:10px;height:28px}
  h1{font:600 italic 58px/1.04 B;color:#2b1d14;padding-right:36px;text-wrap:balance}
  .n{margin-top:28px;font-size:22px;color:#8f1d17;letter-spacing:.04em}
  img{width:100%;height:560px;object-fit:cover;object-position:${c.pos};clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
  </style></head><body><div class="c"><div class="t"><p class="o"><span><i style="background:#008c45"></i><i style="background:#fff"></i><i style="background:#b3261e"></i></span>${c.onglet}</p>
  <h1>${c.titre.replace(/ (\S+)$/, '&nbsp;$1')}</h1><p class="n">La Cittadella</p></div>
  <img src="data:image/jpeg;base64,${b64('src/assets/photos/' + c.photo)}" alt=""></div></body></html>`;
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(racine, 'public/og', `${c.id}.jpg`), type: 'jpeg', quality: 86 });
  console.log(`og/${c.id}.jpg`);
}
await browser.close();
