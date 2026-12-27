// R19 : liste de livraison bloquante. Usage : node controle/livraison.mjs <dossier dist du site>. Code 1 si un élément manque.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.argv[2] || 'dist';
const manques = [];
const pages = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && pages.push(p); });
walk(dir);
if (!existsSync(join(dir, '404.html'))) manques.push('404.html');
for (const p of pages) {
  const h = readFileSync(p, 'utf8');
  const need = { 'og:title': /property="og:title"/, 'og:description': /property="og:description"/, 'og:image': /property="og:image"/, 'og:url': /property="og:url"/, 'og:type': /property="og:type"/, canonical: /rel="canonical"/, favicon: /rel="icon"/, 'apple-touch-icon': /rel="apple-touch-icon"/, 'JSON-LD Restaurant': /"@type":"Restaurant"/, noindex: /name="robots" content="noindex"/, 'préchargement police': /rel="preload"[^>]+as="font"/ };
  for (const [k, re] of Object.entries(need)) if (!re.test(h)) manques.push(`${p} : ${k}`);
  if (/fonts\.googleapis|fonts\.gstatic/.test(h)) manques.push(`${p} : CSS Google externe`);
  if (/<img[^>]+src="[^"]+\.(jpe?g|png)"/i.test(h.replace(/kyw-signature[^"]*"/g, ''))) {
    const imgs = [...h.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]).filter((s) => !/kyw|logo/.test(s));
    // les <img> de repli des <picture> sont acceptés si une source AVIF/WebP existe
    if (imgs.some((s) => /\.(jpe?g|png)$/i.test(s)) && !/type="image\/avif"/.test(h)) manques.push(`${p} : images sans AVIF/WebP`);
  }
}
const fonts = join(dir, 'fonts');
const poids = existsSync(fonts) ? readdirSync(fonts).filter((f) => f.endsWith('.woff2')).reduce((n, f) => n + statSync(join(fonts, f)).size, 0) : 0;
if (!poids) manques.push('polices woff2 absentes'); else if (poids > 60 * 1024) manques.push(`polices ${Math.round(poids / 1024)} Ko > 60 Ko`);
const og = join(dir, 'og.png');
if (!existsSync(og)) manques.push('og.png'); else { const b = readFileSync(og); const w = b.readUInt32BE(16), hh = b.readUInt32BE(20); if (w !== 1200 || hh !== 630) manques.push(`og.png ${w}×${hh}`); }
for (const f of ['favicon.png', 'apple-touch-icon.png']) if (!existsSync(join(dir, f))) manques.push(f);
console.log(`R19 : ${pages.length} pages, polices ${(poids / 1024).toFixed(1)} Ko, ${manques.length ? 'ÉCHEC' : 'OK'}`);
manques.forEach((m) => console.log(' - ' + m));
process.exit(manques.length ? 1 : 0);
