#!/usr/bin/env node
// Génère dist/gabarits/index.html : galerie des gabarits publiés (aperçu, nom, pitch, cible) depuis directions.json et gabarits/<id>/apercu.png.
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync, copyFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { slugsPortfolio, page, chargerSharp } from './portfolio.mjs';
// Les gabarits des autres corps de métier ont leur galerie sous /portfolio/<slug>/.
const autres = slugsPortfolio().map((s) => `${s}-`);
const racine = resolve(new URL('..', import.meta.url).pathname);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let directions = [];
try { const d = JSON.parse(readFileSync(join(racine, 'data/portfolio/directions.json'), 'utf8')); directions = Array.isArray(d) ? d : d.directions || []; } catch {}
const parId = Object.fromEntries(directions.map((d) => [d.id, d]));
const dg = join(racine, 'dist/gabarits');
mkdirSync(dg, { recursive: true });
// publié = construit ET livré (RAPPORT.md présent)
const publies = existsSync(dg) ? readdirSync(dg).filter((g) => !autres.some((p) => g.startsWith(p)) && existsSync(join(dg, g, 'index.html')) && existsSync(join(racine, 'gabarits', g, 'RAPPORT.md'))).sort() : [];
const sharp = await chargerSharp();
const cartes = [];
for (const id of publies) {
  const d = parId[id] || {};
  const ap = join(racine, 'gabarits', id, 'apercu.png');
  let img = '';
  if (existsSync(ap)) {
    // Vignette WebP de 720 px (les PNG pleine taille pesaient plusieurs Mo par page).
    const fichier = sharp ? 'apercu.webp' : 'apercu.png';
    if (sharp) await sharp(ap).resize({ width: 720 }).webp({ quality: 72 }).toFile(join(dg, id, fichier)); else copyFileSync(ap, join(dg, id, fichier));
    img = `<img src="/gabarits/${id}/${fichier}" alt="Aperçu du gabarit ${esc(d.nom || id)}" loading="lazy" width="720" height="450">`;
  }
  cartes.push(`<li><a href="/gabarits/${id}/">${img}<h2>${esc(d.nom || id)}</h2><p>${esc(d.pitch_galerie || d.pitch || '')}</p></a></li>`);
}
const aVenir = directions.filter((d) => !publies.includes(d.id)).map((d) => `<li class="attente"><h2>${esc(d.nom)}</h2><p>${esc(d.pitch_galerie || d.pitch || '')}</p><small>En construction</small></li>`);
writeFileSync(join(dg, 'index.html'), page('KYW · Collection de gabarits', 'Collection de gabarits de sites KYW pour les restaurants.',
  `<header><a href="/portfolio/">← Tous les métiers</a><h1>Collection de gabarits : restaurants</h1><p>${publies.length} directions artistiques pour sites de restaurants, construites sur les données d’un restaurant namurois de référence et des données en partie illustratives. <a href="/">Voir les sites par restaurant</a>.</p></header>\n<main><ul>${[...cartes, ...aVenir].join('\n')}</ul></main>`));
console.log(`✓ dist/gabarits/index.html : ${publies.length} publiés, ${directions.length - publies.length} à venir`);
