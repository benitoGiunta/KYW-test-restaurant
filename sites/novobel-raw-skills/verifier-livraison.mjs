#!/usr/bin/env node
// Liste de livraison R19 (d5.md). Usage : node verif-livraison.mjs dist/novobel/raw-skills
// Code de sortie 1 si un élément manque.
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const dist = process.argv[2] || 'dist/novobel/raw-skills';
const pages = ['index.html', 'metier/index.html', 'projets/index.html', 'maison/index.html', 'contact/index.html', '404.html'];
const echecs = [];
const ok = (cond, msg) => { if (!cond) echecs.push(msg); };
for (const p of pages) {
  const f = join(dist, p);
  if (!existsSync(f)) { echecs.push(`${p} absent`); continue; }
  const h = readFileSync(f, 'utf8');
  for (const m of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type', 'og:image:width" content="1200', 'og:image:height" content="630'])
    ok(h.includes(m), `${p} : ${m}`);
  ok(/rel="canonical"/.test(h), `${p} : canonical`);
  ok(/rel="icon"/.test(h) && /rel="apple-touch-icon"/.test(h), `${p} : favicon / apple-touch-icon`);
  ok(/"@type":"GeneralContractor"/.test(h), `${p} : JSON-LD GeneralContractor`);
  ok(/name="robots" content="noindex"/.test(h), `${p} : noindex`);
  ok(!/fonts\.googleapis|fonts\.gstatic/.test(h), `${p} : CSS Google externe`);
  ok((h.match(/rel="preload"[^>]+as="font"/g) || []).length >= 1, `${p} : polices préchargées`);
  ok((h.match(/Maquette KYW, certaines données sont illustratives/g) || []).length === 1, `${p} : mention KYW unique`);
}
for (const f of ['og.png', 'favicon.ico', 'favicon-32.png', 'apple-touch-icon.png', '404.html']) ok(existsSync(join(dist, f)), `${f} absent`);
const fonts = readdirSync(join(dist, 'fonts')).filter((f) => f.endsWith('.woff2'));
const poids = fonts.reduce((s, f) => s + statSync(join(dist, 'fonts', f)).size, 0);
ok(fonts.length && poids <= 60 * 1024, `polices ${Math.round(poids / 1024)} Ko > 60 Ko`);
const imgs = [];
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(jpe?g)$/i.test(e.name) && !p.includes('/kyw/')) imgs.push(p); } };
walk(dist); const html = pages.map((p) => existsSync(join(dist, p)) ? readFileSync(join(dist, p), 'utf8') : '').join(''); imgs.splice(0, imgs.length, ...imgs.filter((p) => html.includes(p.split('/').pop())));
ok(imgs.length === 0, `images JPEG servies : ${imgs.join(', ')}`);
console.log(`polices : ${fonts.length} fichiers, ${(poids / 1024).toFixed(1)} Ko`);
// og.png réellement 1200×630 (en-tête PNG IHDR), 404 de marque (h1, nom du lieu, lien d'accueil).
if (existsSync(join(dist, 'og.png'))) { const b = readFileSync(join(dist, 'og.png')); ok(b.readUInt32BE(16) === 1200 && b.readUInt32BE(20) === 630, `og.png ${b.readUInt32BE(16)}×${b.readUInt32BE(20)} au lieu de 1200×630`); }
if (existsSync(join(dist, '404.html'))) { const h = readFileSync(join(dist, '404.html'), 'utf8'); ok(/<h1[^>]*>/.test(h) && /Novobel/.test(h) && /<title>[^<]+<\/title>/.test(h), '404 sans h1, titre ou nom du lieu'); }
// Transition de page à élément partagé (R10) : un seul nom partagé par page.
for (const p of pages) { const f = join(dist, p); if (!existsSync(f)) continue; const h = readFileSync(f, 'utf8'); ok((h.match(/class="plaque[ "]/g) || []).length === 1, `${p} : Plaque de titre absente ou multiple`); }
if (echecs.length) { console.error('✗ R19 :\n- ' + echecs.join('\n- ')); process.exit(1); }
console.log('✓ R19 : liste de livraison complète');
