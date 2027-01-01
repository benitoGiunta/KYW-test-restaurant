#!/usr/bin/env node
// Liste de livraison R19 (regles.md). Usage : node verifier-livraison.mjs dist/bos-taurus/raw-skills
// Code de sortie 1 si un élément manque.
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
const dist = process.argv[2] || 'dist/bos-taurus/raw-skills';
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
// R21 : aucune icône en caractère Unicode ; R10 : transition de page et coupure reduced motion présentes.
const textes = [];
const lire = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) lire(p); else if (/\.(html|css|js)$/.test(e.name)) textes.push(readFileSync(p, 'utf8')); } };
lire(dist);
const tout = textes.join('\n');
const glyphes = tout.match(/[\u2197\u2192\u279C\u2713\u2714\u260E\u2709\u2605]|\\2197/g) || [];
ok(glyphes.length === 0, `R21 : ${glyphes.length} glyphe(s) d'icône Unicode`);
ok(/@view-transition\s*\{\s*navigation:\s*auto/.test(tout) && /view-transition-name:\s*titre/.test(tout), 'R10 : transition de page à élément partagé absente');
ok(/prefers-reduced-motion:\s*reduce/.test(tout), 'R10 : coupure reduced motion absente');
console.log(`polices : ${fonts.length} fichiers, ${(poids / 1024).toFixed(1)} Ko`);
if (echecs.length) { console.error('✗ R19 :\n- ' + echecs.join('\n- ')); process.exit(1); }
console.log('✓ R19 : liste de livraison complète');
