// Références d'images cassées dans dist/gabarits/entreprise-generale-v3-d* (après élagage) : n'imprime que les écarts et un total.
import fs from 'node:fs';
import path from 'node:path';
const racine = 'dist/gabarits';
const fichiers = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? fichiers(path.join(d, e.name)) : [path.join(d, e.name)]));
let total = 0, casses = 0;
for (const g of fs.readdirSync(racine).filter((x) => x.startsWith('entreprise-generale-v3-d')).sort()) {
  const base = path.join(racine, g);
  const vus = new Set();
  for (const f of fichiers(base).filter((x) => /\.(html|css|js|xml)$/.test(x))) {
    for (const m of fs.readFileSync(f, 'utf8').matchAll(/(?:\/gabarits\/[^/"'\s]+)?\/?(_astro\/[^"'\s)>,?]+\.(?:webp|jpe?g|png|avif|svg))/g)) vus.add(m[1]);
    for (const m of fs.readFileSync(f, 'utf8').matchAll(/\/gabarits\/entreprise-generale-v3-d\d\d\/([^"'\s)>,?]+\.(?:webp|jpe?g|png|avif|svg))/g)) vus.add(m[1]);
  }
  let n = 0;
  for (const r of vus) { total++; if (!fs.existsSync(path.join(base, r))) { n++; casses++; if (n <= 3) console.log(g, 'CASSÉE', r); } }
  console.log(g, `${vus.size} références, ${n} cassées`);
}
console.log(`total : ${total} références, ${casses} cassées`);
