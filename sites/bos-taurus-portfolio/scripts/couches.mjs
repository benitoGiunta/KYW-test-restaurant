#!/usr/bin/env node
// Bos Taurus : découpe la photo 27 (filet, tomates confites, frites au bol de cuivre) en 4 couches pour la scène
// de cuisson. Recadrage carré 840x840 (x 305 à 1145 de la photo 1400x840), masques en ellipses adoucies.
// Usage : node scripts/couches.mjs <27-filet-tomates.jpg> <dossier de sortie>
import sharp from '/home/user/KYW-test-restaurant/node_modules/.pnpm/sharp@0.33.5/node_modules/sharp/lib/index.js';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
const [src, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const C = 840, T = 1200;
const ell = ({ cx, cy, rx, ry, rot = 0 }, fill = 'white') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="${fill}"/>`;
const svg = (inner, blur = 3) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${C}" height="${C}"><defs><filter id="b"><feGaussianBlur stdDeviation="${blur}"/></filter></defs><rect width="100%" height="100%" fill="black"/><g filter="url(#b)">${inner}</g></svg>`);
const F = {
  assiette: { cx: 420, cy: 530, rx: 428, ry: 345 },
  viande: { cx: 495, cy: 432, rx: 215, ry: 120, rot: 38 },
  tomates: { cx: 350, cy: 548, rx: 165, ry: 135, rot: -8 },
  frites: { cx: 360, cy: 80, rx: 285, ry: 125, rot: 6 },
};
const base = await sharp(src).extract({ left: 305, top: 0, width: C, height: C }).toBuffer();
const vide = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${C}" height="${C}"><defs><radialGradient id="g" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#3a3a3e"/><stop offset="1" stop-color="#26262a"/></radialGradient><filter id="f"><feGaussianBlur stdDeviation="6"/></filter></defs><g filter="url(#f)">${ell({ cx: 425, cy: 470, rx: 320, ry: 265 }, 'url(#g)')}</g></svg>`);
async function couche(nom, masque, patch) {
  let img = sharp(base);
  if (patch) img = sharp(await img.composite([{ input: patch }]).toBuffer());
  const m = await sharp(masque).greyscale().toBuffer();
  const png = await img.ensureAlpha().joinChannel(m).png().toBuffer();
  await sharp(png).resize(T, T).webp({ quality: 82, alphaQuality: 90 }).toFile(join(out, `${nom}.webp`));
  console.log('ok', nom);
}
await couche('fond', svg(ell(F.assiette) + ell(F.frites, 'black'), 3), vide);
await couche('piece', svg(ell(F.viande), 5));
await couche('garniture', svg(ell(F.tomates) + ell(F.viande, 'black'), 5));
await couche('sauce', svg(ell(F.frites), 5));
