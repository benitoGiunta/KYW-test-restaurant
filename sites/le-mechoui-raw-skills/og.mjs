// Cartes de partage 1200 × 630 composées : `node og.mjs` depuis le dossier du site (écrit public/og/*.jpg).
import { readFileSync } from 'node:fs';
import { launch } from '../../.claude/skills/awwwards/scripts/browser.mjs';
const b64 = (f, t) => `data:${t};base64,${readFileSync(new URL(f, import.meta.url)).toString('base64')}`;
const police = (n, f) => `@font-face{font-family:'${n}';src:url(${b64(`./public/fonts/${f}`, 'font/woff2')})}`;
const cartes = [
  ['accueil', 'Couscous et grillades à Namur', ['Brochette', 'Côte', 'Merguez', 'Méchoui', 'Kefta', 'Poulet']],
  ['carte', 'La carte, 59 plats', ['Couscous', 'Tajines', 'Grillades', 'Entrées', 'Desserts']],
  ['avis', 'Ce qu’en disent les clients', ['Takeaway 5/5', 'Google 4/5', 'Tripadvisor 3,8/5']],
  ['infos', 'Avenue des Combattants 17-18', ['Horaires', 'Téléphone', 'Commande']],
];
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [nom, titre, pieces] of cartes) {
  await page.setContent(`<style>${police('C', 'caslon.woff2')}${police('A', 'switzer-600-normal.woff2')}
  body{margin:0;width:1200px;height:630px;overflow:hidden;background:#1d1915 radial-gradient(ellipse 70% 60% at 80% 115%,rgba(180,56,34,.5),transparent 70%);color:#f4eee4;font-family:A;box-sizing:border-box;padding:70px 80px}
  .e{font:600 20px/1 A;letter-spacing:.34em;text-transform:uppercase;margin:0 0 18px}
  .f{height:3px;background:#f4eee4;margin-right:26px;position:relative;margin-bottom:34px}.f:after{content:'';position:absolute;right:-26px;top:-9px;border-left:26px solid #f4eee4;border-block:10px solid transparent}
  h1{font:400 84px/1.02 C;margin:0;max-width:16ch}
  ul{position:absolute;left:100px;right:100px;bottom:70px;display:flex;gap:16px;list-style:none;margin:0;padding:0;background:linear-gradient(transparent 27px,#f4eee4 0 30px,transparent 0)}
  li{height:57px;display:flex;align-items:center;padding:0 22px;font:600 22px/1 A;border-radius:42% 58% 46% 54%/56% 44% 58% 42%}
  li:nth-child(3n+1){background:#b43822}li:nth-child(3n+2){background:#ead9b3;color:#1d1915}li:nth-child(3n){background:#f4eee4;color:#1d1915}
  </style><p class="e">Restaurant Le Méchoui</p><div class="f"></div><h1>${titre}</h1><ul>${pieces.map((p) => `<li>${p}</li>`).join('')}</ul>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`./public/og/${nom}.jpg`, import.meta.url).pathname, type: 'jpeg', quality: 86 });
  console.log(nom);
}
await browser.close();
