// Cartes de partage 1200 × 630 : `node og.mjs` depuis le dossier du site (écrit public/og/*.jpg).
import { readFileSync } from 'node:fs';
import { launch } from '../../.claude/skills/awwwards/scripts/browser.mjs';
const b64 = (f, t) => `data:${t};base64,${readFileSync(new URL(f, import.meta.url)).toString('base64')}`;
const police = (n, f) => `@font-face{font-family:'${n}';src:url(${b64(`./public/fonts/${f}`, 'font/woff2')})}`;
const cartes = [
  ['accueil', 'L’Atelier<br>Terroirs', '02-terrasse', '38% 60%'],
  ['atelier', 'L’esprit de<br>l’Atelier', '03-table-dressee', '55% 50%'],
  ['carte', 'La carte', '04-planche-aperitive', '50% 50%'],
  ['infos', 'Horaires<br>et accès', '01-bar-salle', '30% 50%'],
];
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [nom, titre, photo, pos] of cartes) {
  await page.setContent(`<style>${police('YS', 'young-serif-400-normal.woff2')}${police('SW', 'switzer-400-normal.woff2')}
  body{margin:0;width:1200px;height:630px;overflow:hidden;background:#f3ede3;position:relative}
  .p{position:absolute;inset:0 auto 0 0;width:601px;background:#495f4c}
  .t{position:absolute;left:60px;width:480px;top:0;bottom:60px;display:flex;flex-direction:column;justify-content:center}
  h1{margin:0;font:400 72px/1.12 YS;color:#f3ede3}
  .s{margin:28px 0 0;font:400 30px/1.3 SW;color:#dcc6a8}
  .g{position:absolute;left:0;top:588px;width:601px;height:8px;background:radial-gradient(circle,#c7ad8d 3px,transparent 3.5px) 0 0/16px 8px}
  .f{position:absolute;left:640px;top:8px;width:481px;height:622px;background:url(${b64(`./src/assets/photos/${photo}.jpg`, 'image/jpeg')}) ${pos}/cover;
    clip-path:path('M 0 244 C 0 139 108 54 240.5 54 C 373 54 481 139 481 244 L 481 622 L 0 622 Z M 240.5 0 a 40.5 40.5 0 1 1 -0.1 0 Z')}
  </style><div class="p"></div><div class="t"><h1>${titre}</h1><p class="s">Cuisine de terroir · Floreffe</p></div><div class="g"></div><div class="f"></div>`);
  await page.evaluate(() => document.fonts.ready);
  const debord = await page.$eval('h1', (h) => h.scrollWidth - h.clientWidth);
  await page.screenshot({ path: new URL(`./public/og/${nom}.jpg`, import.meta.url).pathname, type: 'jpeg', quality: 86 });
  console.log(nom, 'débordement', debord);
}
await browser.close();
