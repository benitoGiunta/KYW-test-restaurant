// Vire les photos du cabinet en trois tons (encre → garance → rose) et écrit les WebP de public/photos/.
// Usage : node gabarits/avocats-d04/scripts/prep-photos.mjs   (depuis la racine du dépôt)
import sharp from 'sharp';
import { mkdirSync, statSync } from 'node:fs';

const SRC = 'data/portfolio-avocats/client/photos';
const OUT = 'gabarits/avocats-d04/public/photos';
mkdirSync(OUT, { recursive: true });
const tons = [[0x3b, 0x0e, 0x0b], [0xb8, 0x32, 0x2a], [0xf4, 0xd9, 0xd3]];

async function virer(fichier, sortie, { largeur, extract } = {}) {
  let img = sharp(`${SRC}/${fichier}`);
  if (extract) img = sharp(await img.extract(extract).toBuffer());
  if (largeur) img = img.resize({ width: largeur, withoutEnlargement: true });
  const { data, info } = await img.removeAlpha().greyscale().normalise().toColourspace('b-w').raw().toBuffer({ resolveWithObject: true });
  const rgb = Buffer.alloc(info.width * info.height * 3);
  for (let i = 0; i < info.width * info.height; i++) {
    const l = (data[i * info.channels] / 255) * 2;
    const [a, b] = l <= 1 ? [tons[0], tons[1]] : [tons[1], tons[2]];
    const t = l <= 1 ? l : l - 1;
    for (let c = 0; c < 3; c++) rgb[i * 3 + c] = Math.round(a[c] + (b[c] - a[c]) * t);
  }
  await sharp(rgb, { raw: { width: info.width, height: info.height, channels: 3 } }).webp({ quality: 74 }).toFile(`${OUT}/${sortie}`);
  console.log(sortie, `${info.width}x${info.height}`, Math.round(statSync(`${OUT}/${sortie}`).size / 1024) + ' Ko');
}

for (const l of [640, 960, 1280]) await virer('bureau-secretariat.jpg', `bureau-${l}.webp`, { largeur: l });
// Portraits 1200x520, visage centré : recadrage 4:5.
for (const n of ['gregory-de-fauconval', 'marie-luce-bayet', 'isabelle-laloux', 'cecile-vranckx'])
  await virer(`portrait-${n}.jpg`, `portrait-${n}.webp`, { extract: { left: 392, top: 0, width: 416, height: 520 } });
await virer('portrait-emmanuelle-van-helleputte.jpg', 'portrait-emmanuelle-van-helleputte.webp');
