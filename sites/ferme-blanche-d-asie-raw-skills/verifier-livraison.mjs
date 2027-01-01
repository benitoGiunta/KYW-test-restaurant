#!/usr/bin/env node
// Liste de livraison R19 + R21 (regles.md). Usage : node verifier-livraison.mjs dist/ferme-blanche-d-asie/raw-skills
// Code de sortie 1 si un élément manque. N'imprime que des totaux et les écarts.
import { readFileSync, existsSync, statSync, readdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
const dist = process.argv[2] || 'dist/ferme-blanche-d-asie/raw-skills';
const pages = ['index.html', 'carte/index.html', 'domaine/index.html', 'infos/index.html', '404.html'];
const echecs = [];
const ok = (cond, msg) => { if (!cond) echecs.push(msg); };
const glyphes = /[\u2190-\u21FF\u2794\u279C\u27A1\u2713\u2714\u260E\u2709\u2605\u2606]/g;
for (const p of pages) {
  const f = join(dist, p);
  if (!existsSync(f)) { echecs.push(`${p} absent`); continue; }
  const h = readFileSync(f, 'utf8');
  for (const m of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type', 'og:image:width" content="1200', 'og:image:height" content="630'])
    ok(h.includes(m), `${p} : ${m}`);
  ok(/rel="canonical"/.test(h), `${p} : canonical`);
  ok(/rel="icon"/.test(h) && /rel="apple-touch-icon"/.test(h), `${p} : favicon / apple-touch-icon`);
  ok(/"@type":"Restaurant"/.test(h), `${p} : JSON-LD Restaurant`);
  ok(/name="robots" content="noindex"/.test(h), `${p} : noindex`);
  ok(!/fonts\.googleapis|fonts\.gstatic/.test(h), `${p} : CSS Google externe`);
  ok((h.match(/rel="preload"[^>]+as="font"/g) || []).length >= 1, `${p} : polices préchargées`);
  ok((h.match(/Maquette KYW, certaines données sont illustratives/g) || []).length === 1, `${p} : mention KYW unique`);
  ok((h.match(/<h1[\s>]/g) || []).length === 1, `${p} : un seul h1`);
  ok(!glyphes.test(h.replace(/<script[\s\S]*?<\/script>/g, '')), `${p} : glyphe Unicode d'icône (R21)`);
  ok(!/à confirmer|non vérifié|\bsource\b/i.test(h.replace(/<[^>]+>/g, ' ')), `${p} : mention de méthode visible`);
}
for (const f of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', '404.html', 'og/accueil.jpg', 'og/carte.jpg', 'og/domaine.jpg', 'og/infos.jpg']) ok(existsSync(join(dist, f)), `${f} absent`);
const fonts = readdirSync(join(dist, 'fonts')).filter((f) => f.endsWith('.woff2'));
const poids = fonts.reduce((s, f) => s + statSync(join(dist, 'fonts', f)).size, 0);
ok(fonts.length && poids <= 60 * 1024, `polices ${Math.round(poids / 1024)} Ko > 60 Ko`);
const imgs = [];
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(jpe?g|png)$/i.test(e.name) && !/\/(kyw|og)\//.test(p) && !/apple-touch-icon/.test(p)) imgs.push(p); } };
walk(dist);
// Astro copie aussi les originaux JPEG importés (jamais référencés) : ils sont retirés de dist/, puis seules
// les images citées par les pages comptent.
const html = pages.filter((p) => existsSync(join(dist, p))).map((p) => readFileSync(join(dist, p), 'utf8')).join('\n');
const cites = imgs.filter((p) => html.includes(p.split('/').pop()));
for (const p of imgs) if (!cites.includes(p) && /\/_astro\//.test(p)) { unlinkSync(p); }
ok(cites.length === 0, `images non AVIF/WebP : ${cites.slice(0, 5).join(', ')}`);
console.log(`pages : ${pages.length}, polices : ${fonts.length} fichiers, ${(poids / 1024).toFixed(1)} Ko`);
if (echecs.length) { console.error('ECHEC R19 :\n- ' + echecs.join('\n- ')); process.exit(1); }
console.log('OK R19 : liste de livraison complète');
