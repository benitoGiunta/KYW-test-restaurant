#!/usr/bin/env node
// R19 · liste de livraison bloquante. Usage : node sites/wok-de-jin-design-d5-portfolio/verifier-livraison.mjs
// Sort en code 1 s'il manque un élément dans dist/wok-de-jin-design-d5/portfolio/.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const racine = resolve(new URL('../..', import.meta.url).pathname);
const dist = join(racine, 'dist/wok-de-jin-design-d5/portfolio');
const manques = [];
const pages = ['index.html', 'buffet/index.html', 'maison/index.html', 'reveillon/index.html', 'infos/index.html', '404.html'];
const donnees = JSON.parse(readFileSync(join(racine, 'data/restaurants/wok-de-jin/donnees.json'), 'utf8'));

for (const p of pages) {
  const f = join(dist, p);
  if (!existsSync(f)) { manques.push(`${p} absent`); continue; }
  const h = readFileSync(f, 'utf8');
  const exige = {
    'og:title': /property="og:title"/, 'og:description': /property="og:description"/, 'og:image': /property="og:image" content="[^"]+og\.jpg"/,
    'og:image:width 1200': /og:image:width" content="1200"/, 'og:url': /property="og:url"/, canonical: /rel="canonical"/,
    favicon: /rel="icon"/, 'apple-touch-icon': /rel="apple-touch-icon"/, 'JSON-LD Restaurant': /"@type":"Restaurant"/,
    noindex: /name="robots" content="noindex"/, 'pied KYW': /kyw-footer/, 'préchargement police': /rel="preload"[^>]+font\/woff2/,
  };
  for (const [n, re] of Object.entries(exige)) if (!re.test(h)) manques.push(`${p} : ${n}`);
  if (/fonts\.googleapis\.com/.test(h)) manques.push(`${p} : CSS Google externe`);
  if ((h.match(/certaines données sont illustratives/g) || []).length !== 1) manques.push(`${p} : mention maquette ≠ 1`);
  const horsPicture = h.replace(/<picture>[\s\S]*?<\/picture>/g, (b) => (/type="image\/avif"/.test(b) && /type="image\/webp"/.test(b) ? '' : b));
  if (/<img[^>]*src="[^"]+\.jpe?g"/i.test(horsPicture)) manques.push(`${p} : image JPEG sans AVIF/WebP`);
}
const rev = readFileSync(join(dist, 'reveillon/index.html'), 'utf8');
if (new Date() < new Date('2027-01-01T00:00:00+01:00') && !/"@type":"Event"/.test(rev)) manques.push('reveillon : JSON-LD Event');
// og.jpg 1200×630 (en-tête JPEG SOF0/SOF2)
const og = readFileSync(join(dist, 'og.jpg'));
let ok = false;
for (let i = 2; i < og.length - 9; i++) if (og[i] === 0xff && (og[i + 1] === 0xc0 || og[i + 1] === 0xc2)) { ok = og.readUInt16BE(i + 5) === 630 && og.readUInt16BE(i + 7) === 1200; break; }
if (!ok) manques.push('og.jpg ≠ 1200×630');
for (const f of ['favicon.png', 'apple-touch-icon.png']) if (!existsSync(join(dist, f))) manques.push(`${f} absent`);
const polices = readdirSync(join(dist, 'fonts')).filter((f) => f.endsWith('.woff2'));
const poids = polices.reduce((s, f) => s + statSync(join(dist, 'fonts', f)).size, 0);
if (poids > 60 * 1024) manques.push(`polices ${Math.round(poids / 1024)} Ko > 60 Ko`);
// R12 : chaque prix de donnees.json présent dans le HTML
const tout = pages.map((p) => readFileSync(join(dist, p), 'utf8')).join(' ').replace(/&nbsp;|\u00a0|\u202f/g, ' ');
const prix = donnees.menus.filter((m) => m.prix).map((m) => m.prix);
const absents = prix.filter((x) => !tout.includes(x));
if (absents.length) manques.push(`prix absents : ${absents.join(', ')}`);

console.log(`polices : ${polices.length} fichiers, ${Math.round(poids / 1024)} Ko · prix retrouvés : ${prix.length - absents.length}/${prix.length}`);
if (manques.length) { console.error('✗ livraison incomplète :\n- ' + manques.join('\n- ')); process.exit(1); }
console.log('✓ livraison complète (R19)');
