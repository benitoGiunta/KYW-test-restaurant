// Résumé compact des actifs eg-v3 : id, chantier, phase, netteté, largeur_max, ratio (pour choisir les ouvertures).
import fs from 'node:fs';
const a = JSON.parse(fs.readFileSync('gabarits/_socle-entreprise-generale-v3/src/data/client/actifs.json', 'utf8'));
const d = JSON.parse(fs.readFileSync('data/portfolio-entreprise-generale-v3/directions.json', 'utf8'));
for (const x of a) {
  if (process.argv[2] && x.phase !== process.argv[2]) continue;
  const r = (x.largeur_source / x.hauteur_source).toFixed(2);
  console.log([x.id, x.type, x.chantier, x.phase, x.nettete, x.cadre, x.largeur_max, r, (x.services || []).join('+')].join(' | '));
}
const liste = Array.isArray(d) ? d : d.directions ?? Object.values(d);
console.log('--- directions');
for (const x of liste) console.log([x.id ?? x.code, x.photo_ouverture, x.chantier_ouverture].join(' | '));
