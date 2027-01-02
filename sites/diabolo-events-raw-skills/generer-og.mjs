import { readFileSync } from 'node:fs';
import { launch } from '../../.claude/skills/awwwards/scripts/browser.mjs';
const S = new URL('./', import.meta.url).pathname;
const b64 = (p, t) => `data:${t};base64,${readFileSync(S + p).toString('base64')}`;
const font = b64('public/fonts/big-shoulders-display-800-normal.woff2', 'font/woff2');
const logo = b64('src/assets/photos/05-logo-la-piste-encre.webp', 'image/webp');
const og = {
  accueil: ['Le Grand Prix<br>de la Raclette', '02-raclette-table-charcuteries'],
  carte: ['La carte,<br>virage par virage', '01-raclette-table-vertical'],
  'grand-prix': ['Chaque table,<br>une écurie', '03-table-trinquer-vue-dessus'],
  infos: ['Rendez-vous<br>au circuit', '02-raclette-table-charcuteries'],
};
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [nom, [titre, photo]] of Object.entries(og)) {
  await page.setContent(`<style>@font-face{font-family:BS;src:url(${font});font-weight:800}body{margin:0;width:1200px;height:630px;background:#1e1612;position:relative;overflow:hidden}
  .logo{position:absolute;left:70px;top:78px;width:280px}h1{position:absolute;left:64px;top:300px;margin:0;font:800 92px/1.02 BS;text-transform:uppercase;color:#f3e8d2;white-space:nowrap}
  .p{position:absolute;right:0;top:0;width:420px;height:604px;object-fit:cover;border-radius:0 0 100% 0}
  .d{position:absolute;left:0;bottom:0;width:100%;height:26px;background:conic-gradient(#f3e8d2 25%,#1e1612 0 50%,#f3e8d2 0 75%,#1e1612 0) 0 0/52px 26px}</style>
  <img class="logo" src="${logo}"><h1>${titre}</h1><img class="p" src="${b64(`src/assets/photos/${photo}.webp`, 'image/webp')}"><div class="d"></div>`);
  await page.evaluate(() => document.fonts.ready);
  const droite = await page.evaluate(() => document.querySelector('h1').getBoundingClientRect().right);
  console.log(nom, 'titre droite', Math.round(droite), 'marge photo', Math.round(780 - droite));
  await page.screenshot({ path: `${S}public/og/${nom}.jpg`, type: 'jpeg', quality: 84 });
}
await browser.close();
