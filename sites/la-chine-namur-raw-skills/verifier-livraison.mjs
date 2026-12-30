#!/usr/bin/env node
// R19 · liste de livraison bloquante. Usage : node sites/la-chine-namur-raw-skills/verifier-livraison.mjs
// Sort en code 1 s'il manque un élément dans dist/la-chine-namur/raw-skills/.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const racine = resolve(new URL('../..', import.meta.url).pathname);
const dist = join(racine, 'dist/la-chine-namur/raw-skills');
const manques = [];
const pages = ['index.html', 'carte/index.html', 'maison/index.html', 'infos/index.html', '404.html'];
const donnees = JSON.parse(readFileSync(join(racine, 'data/restaurants/la-chine-namur/donnees.json'), 'utf8'));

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
const fr = (x) => x.toFixed(2).replace(".", ",") + " €";
const prix = [...donnees.menus, ...donnees.carte.flatMap((c) => c.plats)].filter((m) => m.prix != null).map((m) => fr(m.prix));
const absents = prix.filter((x) => !tout.includes(x));
const glyphes = (tout.match(/[\u2190-\u21ff\u2794\u279c\u2713\u2714\u260e\u2709\u2605]/g) || []).length;
if (glyphes) manques.push(`R21 : ${glyphes} glyphe(s) Unicode d'icône`);
if (absents.length) manques.push(`prix absents : ${absents.join(', ')}`);

console.log(`polices : ${polices.length} fichiers, ${Math.round(poids / 1024)} Ko · prix retrouvés : ${prix.length - absents.length}/${prix.length}`);
if (manques.length) { console.error('ECHEC livraison incomplète :\n- ' + manques.join('\n- ')); process.exit(1); }
console.log('OK livraison complète (R19)');
