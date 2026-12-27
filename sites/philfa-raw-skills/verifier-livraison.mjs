#!/usr/bin/env node
// Liste de livraison R19 (d5.md). Usage : node verif-livraison.mjs dist/philfa/raw-skills
// Code de sortie 1 si un élément manque.
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const dist = process.argv[2] || 'dist/philfa/raw-skills';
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
for (const f of ['og.png', 'favicon.ico', 'favicon-32.png', 'apple-touch-icon.png', '404.html']) ok(existsSync(join(dist, f)), `${f} absent`);
const fonts = readdirSync(join(dist, 'fonts')).filter((f) => f.endsWith('.woff2'));
const poids = fonts.reduce((s, f) => s + statSync(join(dist, 'fonts', f)).size, 0);
ok(fonts.length && poids <= 60 * 1024, `polices ${Math.round(poids / 1024)} Ko > 60 Ko`);
const imgs = [];
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (/\.(jpe?g)$/i.test(e.name) && !p.includes('/kyw/')) imgs.push(p); } };
walk(dist); const html = pages.map((p) => existsSync(join(dist, p)) ? readFileSync(join(dist, p), 'utf8') : '').join(''); imgs.splice(0, imgs.length, ...imgs.filter((p) => html.includes(p.split('/').pop())));
ok(imgs.length === 0, `images JPEG servies : ${imgs.join(', ')}`);
console.log(`polices : ${fonts.length} fichiers, ${(poids / 1024).toFixed(1)} Ko`);
if (echecs.length) { console.error('✗ R19 :\n- ' + echecs.join('\n- ')); process.exit(1); }
console.log('✓ R19 : liste de livraison complète');
