// Génère og/*.jpg (1200×630) et apple-touch-icon.png. Usage : node outils/visuels.mjs (depuis le dossier du site).
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire('/home/user/KYW-test-restaurant/package.json');
let sharp; try { sharp = require('sharp'); } catch { sharp = createRequire('/home/user/KYW-test-restaurant/node_modules/.pnpm/sharp@0.34.5/node_modules/sharp/package.json')('sharp'); }
const bordeaux = { r: 63, g: 20, b: 32 };
const logo = readFileSync('public/logo.svg');
const arche = (w, h) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><path d="M0 ${h}V${w / 2}A${w / 2} ${w / 2} 0 0 1 ${w} ${w / 2}V${h}Z" fill="#fff"/></svg>`);
const pages = { accueil: '04-flambage-poele.webp', carte: '09-salade-legumes-grilles.webp', maison: '16-oliveraie.webp', infos: '02-facade.webp' };
for (const [nom, f] of Object.entries(pages)) {
  const w = 460, h = 560;
  const photo = await sharp(`src/assets/photos/${f}`).resize(w, h, { fit: 'cover', position: 'centre' })
    .composite([{ input: arche(w, h), blend: 'dest-in' }]).png().toBuffer();
  const lg = await sharp(logo).resize(560).png().toBuffer();
  const or = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect x="0" y="600" width="1200" height="30" fill="#e0a93b"/></svg>`);
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: bordeaux } })
    .composite([{ input: or }, { input: lg, left: 60, top: 230 }, { input: photo, left: 680, top: 40 }])
    .jpeg({ quality: 82 }).toFile(`public/og/${nom}.jpg`);
}
await sharp({ create: { width: 180, height: 180, channels: 3, background: bordeaux } })
  .composite([{ input: await sharp(readFileSync('public/favicon.svg')).resize(140).png().toBuffer(), left: 20, top: 20 }])
  .png().toFile('public/apple-touch-icon.png');
console.log('og + apple-touch-icon OK');
