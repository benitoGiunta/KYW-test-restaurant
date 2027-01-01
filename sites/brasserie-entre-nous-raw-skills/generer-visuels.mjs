#!/usr/bin/env node
// Génère favicon.svg, favicon.ico (PNG 32 encapsulé), apple-touch-icon.png et les og/*.jpg 1200×630 (R19).
// Usage : node sites/brasserie-entre-nous-raw-skills/generer-visuels.mjs (depuis la racine du dépôt).
import sharp from 'sharp';
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const site = 'sites/brasserie-entre-nous-raw-skills';
const pub = join(site, 'public');
mkdirSync(join(pub, 'og'), { recursive: true });
const kalam = readFileSync(join(pub, 'fonts/kalam-700-normal.woff2')).toString('base64');
const icone = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="6" fill="#3f3f3f"/><text x="32" y="45" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-weight="700" font-size="36" fill="#ff6a5c">En</text><path d="M12 52c14-3 28-3 40 0" stroke="#faf8f3" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
writeFileSync(join(pub, 'favicon.svg'), icone);
await sharp(Buffer.from(icone)).resize(180, 180).png().toFile(join(pub, 'apple-touch-icon.png'));
const png32 = await sharp(Buffer.from(icone)).resize(32, 32).png().toBuffer();
const ico = Buffer.alloc(22); ico.writeUInt16LE(0, 0); ico.writeUInt16LE(1, 2); ico.writeUInt16LE(1, 4);
ico.writeUInt8(32, 6); ico.writeUInt8(32, 7); ico.writeUInt16LE(1, 10); ico.writeUInt16LE(32, 12); ico.writeUInt32LE(png32.length, 14); ico.writeUInt32LE(22, 18);
writeFileSync(join(pub, 'favicon.ico'), Buffer.concat([ico, png32]));

const pages = { accueil: 'Une brasserie entre nous, rue des Carmes', carte: 'La carte, écrite comme au comptoir', maison: 'Une brasserie de quartier, à Namur', infos: 'Rue des Carmes 83, du lundi au samedi' };
const fond = await sharp('data/restaurants/brasserie-entre-nous/photos/hero-stock.jpg').resize(1200, 630, { fit: 'cover', position: 'bottom' }).modulate({ brightness: 0.55 }).toBuffer();
for (const [id, titre] of Object.entries(pages)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><style>@font-face{font-family:K;src:url(data:font/woff2;base64,${kalam})}</style>
  <rect x="0" y="0" width="1200" height="96" fill="#3f3f3f"/><text x="60" y="66" font-family="K, cursive" font-weight="700" font-size="44" fill="#ff6a5c">Brasserie Entre Nous</text>
  <text x="60" y="520" font-family="Arial Narrow, Arial, sans-serif" font-weight="700" font-size="30" fill="#faf8f3">Rue des Carmes 83 · 5000 Namur</text>
  <foreignObject x="60" y="180" width="1080" height="300"><div xmlns="http://www.w3.org/1999/xhtml" style="font:700 78px/1.05 K, cursive;color:#faf8f3">${titre}</div></foreignObject></svg>`;
  await sharp(fond).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 82 }).toFile(join(pub, 'og', `${id}.jpg`));
}
console.log('visuels : favicon.svg, favicon.ico, apple-touch-icon.png, og ×', Object.keys(pages).length);
