// Variantes 640/960 des photos (jamais plus larges que la source). Usage : node variantes.mjs
import sharp from 'sharp';
import { readdirSync, statSync } from 'node:fs';
const dir = new URL('./public/photos/', import.meta.url).pathname;
for (const f of readdirSync(dir).filter((f) => f.endsWith('.webp') && !/-(640|960)\.webp$/.test(f))) {
  const { width } = await sharp(dir + f).metadata();
  for (const w of [640, 960]) {
    if (w >= width) continue;
    const out = dir + f.replace('.webp', `-${w}.webp`);
    let q = 72;
    do { await sharp(dir + f).resize(w).webp({ quality: q }).toFile(out); q -= 8; } while (statSync(out).size > 80_000 && q >= 40);
  }
}
console.log('spots 960 :', statSync(dir + 'spots-bureau-960.webp').size);
