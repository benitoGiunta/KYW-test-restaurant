// Photos du client virées dans la teinte brune (pierre). À lancer depuis la racine du dépôt.
import { createRequire } from 'node:module';
import { readdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
const pnpmDir = new URL('../../../node_modules/.pnpm/', import.meta.url);
const dossier = readdirSync(pnpmDir).find((d) => d.startsWith('sharp@'));
const sharp = require(new URL(`${dossier}/node_modules/sharp/lib/index.js`, pnpmDir).pathname);
const SRC = new URL('../../../data/avocats/andre-ghesquiere/photos/', import.meta.url).pathname;
const OUT = new URL('../public/photos/', import.meta.url).pathname;
async function vire(source, sortie, extract, largeur, teinte) {
  let img = sharp(SRC + source);
  if (extract) img = sharp(await img.extract(extract).toBuffer());
  const info = await img.resize({ width: largeur, withoutEnlargement: true }).grayscale().toColourspace('srgb').tint(teinte).webp({ quality: 76 }).toFile(OUT + sortie);
  console.log(sortie, info.width, info.height);
}
const brun = { r: 186, g: 160, b: 144 };
await vire('01-porte-pierre-riviere.jpg', 'porte-pierre.webp', null, 1600, brun);
const clair = { r: 176, g: 164, b: 156 };
await vire('02-portrait-andre-ghesquiere.jpg', 'les-deux-avocats.webp', null, 1500, clair);
await vire('02-portrait-andre-ghesquiere.jpg', 'julie-andre.webp', { left: 1130, top: 340, width: 740, height: 925 }, 800, clair);
await vire('02-portrait-andre-ghesquiere.jpg', 'blaise-ghesquiere.webp', { left: 400, top: 40, width: 772, height: 965 }, 800, clair);
