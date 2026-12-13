// Convertit les photos du dossier en WebP (largeur max 1800) dans public/photos/ + planche de contrôle des couches.
import sharp from '/home/user/KYW-test-restaurant/node_modules/.pnpm/sharp@0.33.5/node_modules/sharp/lib/index.js';
import fs from 'node:fs';
const d = '/home/user/KYW-test-restaurant/data/restaurants/bos-taurus/photos/';
fs.mkdirSync('public/photos', { recursive: true });
for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.jpg')))
  await sharp(d + f).resize({ width: 1800, withoutEnlargement: true }).webp({ quality: 80 }).toFile('public/photos/' + f.replace('.jpg', '.webp'));
console.log('photos', fs.readdirSync('public/photos').length);
