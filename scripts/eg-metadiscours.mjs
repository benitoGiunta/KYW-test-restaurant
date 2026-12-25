// Recherche du méta-discours sur les photos dans le texte visible des dist entreprise-generale-v2 (passe défauts communs).
// Usage : node scripts/eg-metadiscours.mjs [dXX ...] [--legendes]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const args = process.argv.slice(2);
const legendes = args.includes('--legendes');
const ids = args.filter((a) => !a.startsWith('--'));
const racine = 'dist/gabarits';
const gabs = readdirSync(racine).filter((d) => d.startsWith('entreprise-generale-v2-d') && (!ids.length || ids.some((i) => d.endsWith(i))));
const html = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? html(p) : p.endsWith('.html') ? [p] : []; });
const MOTIFS = /(\d+\s+photos?\b|photos?\s*:\s*\d|photos?\s+sur\s+\d|\bsur\s+\d+\s+prises?|chantier en cours\)|\(chantier en cours|,\s*en cours\b|dont\s+\d+\s+en cours|chacune légendée|légendées?\b|prises? pendant (le chantier|les travaux)|photo prise|en cours de chantier)/i;
let total = 0;
for (const g of gabs) {
  const vus = new Map();
  for (const f of html(join(racine, g))) {
    let s = readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<head[\s\S]*?<\/head>/, ' ');
    if (legendes) {
      for (const m of s.matchAll(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/g)) {
        const t = m[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (t.length > 35) vus.set('LONG ' + t, (vus.get('LONG ' + t) ?? 0) + 1);
      }
    }
    const txt = s.replace(/<[^>]+>/g, '\n').replace(/&nbsp;|&#160;/g, ' ');
    for (const l of txt.split('\n')) { const t = l.replace(/\s+/g, ' ').trim(); if (t && MOTIFS.test(t)) vus.set(t.slice(0, 110), (vus.get(t.slice(0, 110)) ?? 0) + 1); }
  }
  total += vus.size;
  console.log(`== ${g} : ${vus.size} textes`);
  [...vus].sort((a, b) => b[1] - a[1]).slice(0, legendes ? 12 : 8).forEach(([t, n]) => console.log(`  ${n}× ${t}`));
}
console.log('TOTAL', total);
