#!/usr/bin/env node
// Génère favicon.svg, favicon.ico (PNG 32 encapsulé), apple-touch-icon.png et les og/*.jpg 1200×630 (R19).
// Usage : node sites/brasserie-entre-nous-raw-skills/generer-visuels.mjs (depuis la racine du dépôt).
import { chromium } from 'playwright';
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

const pages = { accueil: 'Une brasserie entre nous, rue des Carmes', carte: 'La carte de la maison', maison: 'Une brasserie belge, à Namur', infos: 'Venir, du lundi au samedi' };
const fond = (await sharp('data/restaurants/brasserie-entre-nous/photos/hero-stock.jpg').resize(1200, 630, { fit: 'cover', position: 'bottom' }).modulate({ brightness: 0.55 }).jpeg({ quality: 90 }).toBuffer()).toString('base64');
// Rendu par Chromium : librsvg (sharp) ignore la police embarquée et foreignObject (titres absents).
const navigateur = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await navigateur.newPage({ viewport: { width: 1200, height: 630 } });
for (const [id, titre] of Object.entries(pages)) {
  await page.setContent(`<style>@font-face{font-family:K;src:url(data:font/woff2;base64,${kalam});font-weight:700}
  body{margin:0;width:1200px;height:630px;background:url(data:image/jpeg;base64,${fond});color:#faf8f3;font:700 30px 'Arial Narrow',Arial,sans-serif}
  div{position:absolute;left:60px;right:60px}</style>
  <div style="left:0;right:0;top:0;padding:14px 60px;background:#3f3f3f;color:#ff6a5c;font:700 44px/1.5 K">Brasserie Entre Nous</div>
  <div style="top:180px;font:700 78px/1.15 K">${titre}</div>
  <div style="top:500px">Rue des Carmes 83 · 5000 Namur</div>
  <div style="top:580px;text-align:right;font-size:20px">Photo d'illustration</div>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(pub, 'og', `${id}.jpg`), type: 'jpeg', quality: 82 });
}
await navigateur.close();
console.log('visuels : favicon.svg, favicon.ico, apple-touch-icon.png, og ×', Object.keys(pages).length);
