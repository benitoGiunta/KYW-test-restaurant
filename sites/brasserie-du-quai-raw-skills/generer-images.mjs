#!/usr/bin/env node
// Génère public/og.png (1200×630 composé), favicon.svg, favicon-32.png, apple-touch-icon.png.
// Usage (depuis la racine du dépôt) : node sites/brasserie-du-quai-raw-skills/generer-images.mjs
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ici = dirname(fileURLToPath(import.meta.url));
const require = createRequire(join(process.cwd(), 'node_modules', 'x.js'));
let sharp;
try { sharp = require('sharp'); } catch { sharp = createRequire(join(process.cwd(), 'node_modules/.pnpm/node_modules/x.js'))('sharp'); }
const pub = join(ici, 'public');
const logo = readFileSync(join(ici, 'src/assets/logo.svg'), 'utf8');

// Favicon : logo sur fond nuit
const inner = logo.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const fav = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 465 465"><rect width="465" height="465" rx="60" fill="#13222f"/>${inner}</svg>`;
writeFileSync(join(pub, 'favicon.svg'), fav);
await sharp(Buffer.from(fav)).resize(32, 32).png().toFile(join(pub, 'favicon-32.png'));
await sharp(Buffer.from(fav)).resize(180, 180).png().toFile(join(pub, 'apple-touch-icon.png'));

// og.png : rayonnage (montants de chêne) avec la Meuse dans le grand casier, le nom dans le petit
const W = 1200, H = 630, m = 14;
const photo = await sharp(join(ici, 'src/assets/photos/05-terrasse-meuse.jpg')).resize(760 - m, H - 2 * m, { fit: 'cover', position: 'centre' }).toBuffer();
const fond = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><pattern id="fil" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#d3bda1"/><rect x="3" width="2" height="14" fill="#cfb899"/><rect x="5" width="3" height="14" fill="#e2d1ba"/><rect x="13" width="1" height="14" fill="#ccb393"/></pattern></defs>
  <rect width="${W}" height="${H}" fill="url(#fil)"/>
  <rect x="${m}" y="${m}" width="${440 - 2 * m}" height="${H - 2 * m}" fill="#13222f"/>
  <text x="48" y="300" fill="#f5f0e7" font-family="Georgia, serif" font-size="64">La Brasserie</text>
  <text x="48" y="372" fill="#d3bda1" font-family="Georgia, serif" font-size="64">du Quai</text>
  <text x="50" y="430" fill="#d3bda1" font-family="Helvetica, Arial, sans-serif" font-size="20" letter-spacing="4">NAMUR · BORD DE MEUSE</text>
</svg>`;
const logoPng = await sharp(Buffer.from(logo)).resize(150, 150).png().toBuffer();
await sharp(Buffer.from(fond)).composite([
  { input: photo, left: 440, top: m },
  { input: logoPng, left: 40, top: 60 },
]).png().toFile(join(pub, 'og.png'));
console.log('images générées');
