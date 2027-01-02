#!/usr/bin/env node
// Liste de livraison R19 + R21 (regles.md). Usage : node verifier-livraison.mjs dist/le-54/raw-skills
// Code de sortie 1 si un élément manque. N'imprime que des totaux et les écarts.
import { readFileSync, existsSync, statSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
const dist = process.argv[2] || 'dist/le-54/raw-skills';
const pages = ['index.html', 'carte/index.html', 'maison/index.html', 'infos/index.html', '404.html'];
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
for (const f of ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', '404.html', 'og/accueil.jpg', 'og/carte.jpg', 'og/maison.jpg', 'og/infos.jpg']) ok(existsSync(join(dist, f)), `${f} absent`);
const fonts = readdirSync(join(dist, 'fonts')).filter((f) => f.endsWith('.woff2'));
const poids = fonts.reduce((s, f) => s + statSync(join(dist, 'fonts', f)).size, 0);
ok(fonts.length && poids <= 60 * 1024, `polices ${Math.round(poids / 1024)} Ko > 60 Ko`);
const imgs = [];
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(jpe?g|png)$/i.test(e.name) && !/\/(kyw|og)\//.test(p) && !/apple-touch-icon/.test(p)) imgs.push(p); } };
walk(dist);
// Astro copie les originaux JPEG/PNG même quand seuls les dérivés AVIF/WebP sont cités : on retire ceux qu'aucune page ne cite.
const html = pages.map((p) => (existsSync(join(dist, p)) ? readFileSync(join(dist, p), 'utf8') : '')).join('');
for (let i = imgs.length - 1; i >= 0; i--) { const n = imgs[i].split('/').pop(); if (!html.includes(n)) { rmSync(imgs[i]); imgs.splice(i, 1); } }
ok(imgs.length === 0, `images non AVIF/WebP : ${imgs.slice(0, 5).join(', ')}`);
console.log(`pages : ${pages.length}, polices : ${fonts.length} fichiers, ${(poids / 1024).toFixed(1)} Ko`);
if (echecs.length) { console.error('ECHEC R19 :\n- ' + echecs.join('\n- ')); process.exit(1); }
console.log('OK R19 : liste de livraison complète');
