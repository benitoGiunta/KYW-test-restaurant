// Recadrages (4:3 ou 3:4), variantes 360 et 960 px et og.jpg, depuis les photos du client.
// Usage, depuis la racine : node gabarits/installation-electrique-d02/outils/photos.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(import.meta.url);
let sharp;
try { sharp = require('sharp'); } catch {
  const store = path.resolve('node_modules/.pnpm');
  const d = fs.readdirSync(store).find((n) => n.startsWith('sharp@'));
  sharp = require(path.join(store, d, 'node_modules/sharp'));
}
const G = 'gabarits/installation-electrique-d02';
const SRC = 'data/portfolio-installation-electrique/client/photos';
const OUT = `${G}/public/photos`;
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
// Recadrages particuliers, en fractions de l'image : miroir sans la personne en reflet, WC réduit au ruban.
const zones = { 'eclairage-miroir': [0, 0.09, 0.8, 0.8], 'strip-led-wc': [0, 0.14, 0.4, 0.4] };
const dims = {};
for (const f of fs.readdirSync(SRC).filter((n) => n.endsWith('.jpg'))) {
  const nom = f.replace('.jpg', '');
  const buf = await sharp(`${SRC}/${f}`).rotate().toBuffer();
  const { width: W, height: H } = await sharp(buf).metadata();
  const [x, y, w, h] = zones[nom] ?? [0, 0, 1, 1];
  const z = { left: Math.round(x * W), top: Math.round(y * H), width: Math.round(w * W), height: Math.round(h * H) };
  const ratio = z.width >= z.height ? 4 / 3 : 3 / 4;
  const cw = Math.min(z.width, Math.round(z.height * ratio));
  const ch = Math.round(cw / ratio);
  const c = { left: z.left + Math.round((z.width - cw) / 2), top: z.top + Math.round((z.height - ch) / 2), width: cw, height: ch };
  const coupe = await sharp(buf).extract(c).toBuffer();
  for (const [suf, largeur, q] of [['-s', 360, 70], ['', 960, 68]]) {
    const info = await sharp(coupe).resize({ width: largeur, withoutEnlargement: true }).webp({ quality: q }).toFile(`${OUT}/${nom}${suf}.webp`);
    dims[`photos/${nom}${suf}.webp`] = { largeur: info.width, hauteur: info.height };
  }
}
fs.writeFileSync(`${G}/src/data/dimensions.json`, JSON.stringify(dims, null, 1));
// og.jpg 1200x630 : six tirages sur cuivre.
const choix = ['cour-chateau-annevoie', 'tableau-domotique', 'borne-easee-poteau', 'led-chapelle', 'rack-informatique', 'eclairage-cuisine'];
const calques = await Promise.all(choix.map(async (n, i) => {
  const a = [-5, 3, -2, 4, -4, 2][i];
  const input = await sharp(`${OUT}/${n}.webp`).resize(340, 260, { fit: 'cover' }).rotate(a, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return { input, left: 40 + (i % 3) * 385, top: 30 + Math.floor(i / 3) * 290 };
}));
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#9A4322' } }).composite(calques).jpeg({ quality: 78 }).toFile(`${G}/public/og.jpg`);
console.log(Object.keys(dims).length, 'variantes, og.jpg');
