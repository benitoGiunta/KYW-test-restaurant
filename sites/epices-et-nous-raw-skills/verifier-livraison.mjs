// R19 : liste de livraison bloquante. Usage : node verifier-livraison.mjs <dossier dist> ; code 1 si un élément manque.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const dist = process.argv[2] || 'dist';
const ko = [];
const html = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => [f, readFileSync(join(dist, f), 'utf8')]);
for (const [f, h] of html) {
  for (const m of ['og:title', 'og:description', 'og:image', 'og:url', 'og:type', 'og:image:width', 'og:image:height'])
    if (!h.includes(`property="${m}"`)) ko.push(`${f} : ${m}`);
  if (!/rel="canonical"/.test(h)) ko.push(`${f} : canonical`);
  if (!/rel="icon"/.test(h) || !/rel="apple-touch-icon"/.test(h)) ko.push(`${f} : favicon/apple-touch-icon`);
  if (!/"@type":"Restaurant"/.test(h)) ko.push(`${f} : JSON-LD Restaurant`);
  if (!/name="robots" content="noindex"/.test(h)) ko.push(`${f} : noindex`);
  if (/fonts\.googleapis\.com/.test(h)) ko.push(`${f} : CSS Google externe`);
  if ((h.match(/rel="preload"[^>]*as="font"/g) || []).length < 2) ko.push(`${f} : polices non préchargées`);
  if ((h.match(/Maquette KYW, certaines données sont illustratives/g) || []).length !== 1) ko.push(`${f} : mention maquette`);
  if (!/<source[^>]*image\/avif/.test(h) && !f.startsWith('404')) ko.push(`${f} : AVIF absent`);
}
if (!existsSync(join(dist, '404.html'))) ko.push('404.html absent');
const og = readFileSync(join(dist, 'og.png'));
if (og.readUInt32BE(16) !== 1200 || og.readUInt32BE(20) !== 630) ko.push('og.png ≠ 1200×630');
const polices = readdirSync(join(dist, 'fonts')).filter((f) => f.endsWith('.woff2'));
const poids = polices.reduce((s, f) => s + statSync(join(dist, 'fonts', f)).size, 0);
if (poids > 60 * 1024) ko.push(`polices ${Math.round(poids / 1024)} Ko > 60 Ko`);
console.log(ko.length ? 'R19 ÉCHEC\n- ' + ko.join('\n- ') : `R19 tenu (${html.length} pages, polices ${Math.round(poids / 1024)} Ko)`);
process.exit(ko.length ? 1 : 0);
