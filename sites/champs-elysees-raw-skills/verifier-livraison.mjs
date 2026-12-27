// Contrôle R19 (liste de livraison bloquante) sur dist/champs-elysees/raw-skills/ : n'imprime que les écarts et un total.
// Usage : node sites/champs-elysees-raw-skills/verifier-livraison.mjs  (après le build) ; code 1 si un écart.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const dist = join(racine, 'dist', 'champs-elysees', 'raw-skills');
const ecarts = [];
const ko = (m) => ecarts.push(m);

const html = [];
const parcours = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? parcours(p) : f.endsWith('.html') && html.push(p); } };
if (!existsSync(dist)) { console.log('FAIL dist absent :', dist); process.exit(1); }
parcours(dist);

const png = (p) => { const b = readFileSync(p); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; };
for (const f of ['og.png', 'favicon.png', 'apple-touch-icon.png', '404.html']) if (!existsSync(join(dist, f))) ko(`fichier manquant : ${f}`);
if (existsSync(join(dist, 'og.png'))) { const { w, h } = png(join(dist, 'og.png')); if (w !== 1200 || h !== 630) ko(`og.png ${w}×${h} au lieu de 1200×630`); }

const polices = readdirSync(join(dist, 'fonts')).filter((f) => f.endsWith('.woff2'));
const poids = polices.reduce((n, f) => n + statSync(join(dist, 'fonts', f)).size, 0);
if (poids > 60 * 1024) ko(`polices ${Math.round(poids / 1024)} Ko > 60 Ko`);
if (readdirSync(join(dist, 'fonts')).some((f) => !f.endsWith('.woff2'))) ko('police hors woff2');

for (const p of html) {
  const s = readFileSync(p, 'utf8');
  const nom = p.slice(dist.length + 1);
  const doit = {
    'robots noindex': /<meta name="robots" content="noindex/,
    canonical: /<link rel="canonical" href="https?:\/\//,
    'og:title': /property="og:title"/, 'og:description': /property="og:description"/, 'og:url': /property="og:url"/,
    'og:image': /property="og:image" content="https?:\/\/[^"]+og\.png"/, 'og:type': /property="og:type"/,
    favicon: /rel="icon"/, 'apple-touch-icon': /rel="apple-touch-icon"/,
    'JSON-LD Restaurant': /"@type":"Restaurant"/,
    'préchargement police': /rel="preload"[^>]+as="font"/,
    'mention KYW': /Maquette KYW, certaines données sont illustratives/,
  };
  for (const [k, re] of Object.entries(doit)) if (!re.test(s)) ko(`${nom} : ${k} manquant`);
  if ((s.match(/Maquette KYW, certaines données sont illustratives/g) || []).length > 1) ko(`${nom} : mention KYW répétée`);
  if (/fonts\.googleapis|fonts\.gstatic/.test(s)) ko(`${nom} : police Google externe`);
  const imgs = [...s.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]).filter((u) => !/kyw-signature/.test(u));
  for (const u of imgs) if (!/\.(avif|webp)(\?|$)/.test(u)) ko(`${nom} : image hors AVIF/WebP ${u}`);
  if (!/<source[^>]+type="image\/avif"/.test(s) && nom !== '404.html') ko(`${nom} : aucune source AVIF`);
}
console.log(`${html.length} pages, polices ${Math.round(poids / 1024)} Ko, ${ecarts.length} écart(s)`);
for (const e of ecarts) console.log('FAIL', e);
process.exit(ecarts.length ? 1 : 0);
