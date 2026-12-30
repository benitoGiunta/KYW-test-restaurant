#!/usr/bin/env node
// Liste de livraison R19 (regles.md). Usage : node verifier-livraison.mjs dist/oh-la-vache/raw-skills
// Code de sortie 1 si un élément manque.
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const dist = process.argv[2] || 'dist/oh-la-vache/raw-skills';
const pages = ['index.html', 'carte/index.html', 'maison/index.html', 'infos/index.html', '404.html'];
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
  ok(/"@type":"Restaurant"/.test(h), `${p} : JSON-LD Restaurant`);
  ok(/name="robots" content="noindex"/.test(h), `${p} : noindex`);
  ok(!/fonts\.googleapis|fonts\.gstatic/.test(h), `${p} : CSS Google externe`);
  ok((h.match(/rel="preload"[^>]+as="font"/g) || []).length >= 1, `${p} : polices préchargées`);
  ok((h.match(/Maquette KYW, certaines données sont illustratives/g) || []).length === 1, `${p} : mention KYW unique`);
}
for (const f of ['og.png', 'favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', '404.html']) ok(existsSync(join(dist, f)), `${f} absent`);
const fonts = readdirSync(join(dist, 'fonts')).filter((f) => f.endsWith('.woff2'));
const poids = fonts.reduce((s, f) => s + statSync(join(dist, 'fonts', f)).size, 0);
ok(fonts.length && poids <= 60 * 1024, `polices ${Math.round(poids / 1024)} Ko > 60 Ko`);
const imgs = [];
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(jpe?g)$/i.test(e.name) && !p.includes('/kyw/')) imgs.push(p); } };
walk(dist);
ok(imgs.length === 0, `images non AVIF/WebP : ${imgs.join(', ')}`);
// og:image composée 1200×630 (en-tête PNG IHDR).
const og = readFileSync(join(dist, 'og.png'));
ok(og.readUInt32BE(16) === 1200 && og.readUInt32BE(20) === 630, `og.png ${og.readUInt32BE(16)}×${og.readUInt32BE(20)} au lieu de 1200×630`);
// R21 : aucun glyphe d'icône Unicode dans le HTML ni le CSS livrés.
const glyphes = /[\u2190-\u21FF\u2700-\u27BF\u2605\u260E\u2709]|content:\s*["']\\(21|27|260|2605|2709)/;
const textes = [];
const walkT = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walkT(p); else if (/\.(html|css)$/.test(e.name)) textes.push(p); } };
walkT(dist);
for (const t of textes) ok(!glyphes.test(readFileSync(t, 'utf8')), `glyphe d'icône Unicode (R21) dans ${t}`);
console.log(`polices : ${fonts.length} fichiers, ${(poids / 1024).toFixed(1)} Ko`);
if (echecs.length) { console.error('✗ R19 :\n- ' + echecs.join('\n- ')); process.exit(1); }
console.log('✓ R19 : liste de livraison complète');
