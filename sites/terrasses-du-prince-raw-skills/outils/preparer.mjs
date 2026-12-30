#!/usr/bin/env node
// Prépare les dérivés visuels (lancé depuis la racine du dépôt) :
// node sites/terrasses-du-prince-raw-skills/outils/preparer.mjs
// - lé de papier peint (matière, R9) recadré dans 11-gembloux-2.jpg ;
// - images og 1200 × 630 composées, favicon.svg / .ico, apple-touch-icon.
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const S = 'sites/terrasses-du-prince-raw-skills';
const ph = (f) => join(S, 'src/assets/photos', f);
const pub = (f) => join(S, 'public', f);

// 1. Lé de papier peint : bande droite de la photo 11 (mur floral seul).
await sharp(ph('11-gembloux-2.jpg')).extract({ left: 1780, top: 0, width: 620, height: 1559 }).jpeg({ quality: 86 }).toFile(ph('le-papier-peint.jpg'));
// Bande horizontale du mur floral (haut de la photo 09).
await sharp(ph('09-table-fleurs-jaune.jpg')).extract({ left: 0, top: 0, width: 1000, height: 190 }).jpeg({ quality: 86 }).toFile(ph('frise-papier-peint.jpg'));

// 2. Images og : un lé de papier peint à gauche, la photo de la page, le nom en Gloock-like serif.
const encre = '#f3e7d3';
const og = async (nom, photo, titre, gauche = 0.38) => {
  const lW = 300;
  const fond = await sharp(ph('le-papier-peint.jpg')).resize(lW, 630, { fit: 'cover' }).toBuffer();
  const img = await sharp(ph(photo)).resize(1200 - lW, 630, { fit: 'cover', position: 'attention' }).modulate({ brightness: 0.78 }).toBuffer();
  const texte = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect x="${lW - 6}" y="0" width="6" height="630" fill="#c9974a"/>
    <text x="${lW + 56}" y="470" font-family="Georgia, serif" font-size="76" fill="${encre}">Les Terrasses</text>
    <text x="${lW + 56}" y="550" font-family="Georgia, serif" font-size="76" fill="${encre}">du Prince</text>
    <text x="${lW + 60}" y="400" font-family="Arial, sans-serif" font-size="26" letter-spacing="4" fill="#e2b76a">${titre}</text>
  </svg>`);
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#1a1613' } })
    .composite([{ input: fond, left: 0, top: 0 }, { input: img, left: lW, top: 0 }, { input: texte, left: 0, top: 0 }])
    .jpeg({ quality: 82 }).toFile(pub(`og/${nom}.jpg`));
};
await og('accueil', '01-salle-longue.jpg', 'BRASSERIE · GEMBLOUX');
await og('carte', '12-fetes-39.jpg', 'LA CARTE');
await og('maison', '11-gembloux-2.jpg', 'LA MAISON');
await og('infos', '02-salle-banquettes.jpg', 'VENIR · RÉSERVER');

// 3. Icônes : une rose stylisée de papier peint sur fond nuit (pas de forme primitive en héros, R7 : icône seulement).
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="#1a1613"/><text x="32" y="46" text-anchor="middle" font-family="Georgia, serif" font-size="40" fill="#e2b76a">P</text></svg>`;
writeFileSync(pub('favicon.svg'), svg);
await sharp(Buffer.from(svg)).resize(180, 180).png().toFile(pub('apple-touch-icon.png'));
const png32 = await sharp(Buffer.from(svg)).resize(32, 32).png().toBuffer();
const tete = Buffer.alloc(22);
tete.writeUInt16LE(0, 0); tete.writeUInt16LE(1, 2); tete.writeUInt16LE(1, 4);
tete.writeUInt8(32, 6); tete.writeUInt8(32, 7); tete.writeUInt8(0, 8); tete.writeUInt8(0, 9);
tete.writeUInt16LE(1, 10); tete.writeUInt16LE(32, 12); tete.writeUInt32LE(png32.length, 14); tete.writeUInt32LE(22, 18);
writeFileSync(pub('favicon.ico'), Buffer.concat([tete, png32]));
console.log('dérivés prêts');
