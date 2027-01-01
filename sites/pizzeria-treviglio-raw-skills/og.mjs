// Cartes de partage 1200 × 630 : `node og.mjs` depuis le dossier du site (écrit public/og/*.jpg).
import { readFileSync } from 'node:fs';
import { launch } from '../../.claude/skills/awwwards/scripts/browser.mjs';
const b64 = (f, t) => `data:${t};base64,${readFileSync(new URL(f, import.meta.url)).toString('base64')}`;
const police = (n, f) => `@font-face{font-family:'${n}';src:url(${b64(`./public/fonts/${f}`, 'font/woff2')})}`;
const cartes = [
  ['accueil', 'Pizzas au feu<br>de bois à Flawinne', '15-pizza-sortie-du-four.jpg', '62% 62%'],
  ['carte', 'La carte, du four<br>à la table', '14-four-a-bois-cuisson.jpg', '52% 55%'],
  ['four', 'Tout passe<br>par le four', '11-four-a-bois-flamme.jpg', '30% 50%'],
  ['infos', 'Venir chez Treviglio,<br>à Flawinne', '16-salle-veranda.jpg', '38% 55%'],
];
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [nom, titre, photo, pos] of cartes) {
  await page.setContent(`<style>${police('AS', 'alfa-slab-one-400-normal.woff2')}${police('FT', 'figtree-600-normal.woff2')}
  body{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;background:radial-gradient(50% 60% at 75% 60%,rgba(233,162,91,.25),transparent 70%),#2a1410}
  .v{position:absolute;right:60px;top:60px;width:540px;height:510px;padding:14px 14px 0;box-sizing:border-box;border-radius:50% 50% 0 0/34% 34% 0 0;background:repeating-conic-gradient(from -90deg at 50% 100%,#dac8ad 0 5deg,#bfa586 5deg 10deg)}
  .v div{width:100%;height:100%;border-radius:50% 50% 0 0/34% 34% 0 0;background:url(${b64(`./src/assets/photos/${photo}`, 'image/jpeg')}) ${pos}/cover}
  .s{position:absolute;left:0;right:0;bottom:0;height:60px;background:#1d1c1b}
  h1{position:absolute;left:60px;top:150px;margin:0;width:700px;font:400 68px/1.02 AS;color:#fbf5ec;text-shadow:0 4px 24px rgba(20,8,6,.7);z-index:2}
  p{position:absolute;left:60px;bottom:14px;margin:0;font:600 24px FT;color:#e9a25b;z-index:2;letter-spacing:.04em}
  </style><div class="v"><div></div></div><div class="s"></div><h1>${titre}</h1><p>PIZZERIA TREVIGLIO · FLAWINNE</p>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`./public/og/${nom}.jpg`, import.meta.url).pathname, type: 'jpeg', quality: 86 });
  console.log(nom);
}
await browser.close();
