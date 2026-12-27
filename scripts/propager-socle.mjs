#!/usr/bin/env node
// Propagation des composants communs d'un socle de métier vers les gabarits de sa collection (portfolio-creation v5,
// règle H02 de la revue complète EG v3 : « un composant commun se corrige une fois au socle et se propage »).
//
// Compare, par empreinte (SHA-256 du texte normalisé : fins de ligne, espaces de fin), chaque composant commun du socle
// `gabarits/_socle-<slug>/` à la copie de chaque gabarit `gabarits/<slug>-dNN*/`, et classe chaque copie :
//   identique         même empreinte que le socle ;
//   ancienne          divergente, mais égale à une version antérieure du fichier du socle (historique git) : le
//                     gabarit n'a pas reçu la dernière correction du socle (propagation sûre) ;
//   divergente        divergente sans marque : modification locale non déclarée (à propager, ou à marquer si voulue) ;
//   habillage local   divergente ET marquée par un commentaire « habillage local » (// habillage local,
//                     /* habillage local : … */ ou <!-- habillage local -->) : conservée, jamais écrasée ;
//   absente           le gabarit n'a pas ce fichier (composition propre) : signalé, jamais créé.
// Avec --appliquer, recopie la version du socle dans les copies « ancienne » et « divergente » (jamais « habillage
// local » ni « absente ») ; sans --appliquer, lecture seule (rien n'est écrit). Garde-fou : une copie divergente de
// plus de --seuil lignes (40 par défaut) est une recomposition probable non marquée (collection d'avant la v5) : elle
// n'est recopiée qu'avec --forcer ; sinon, la marquer « habillage local » si elle est voulue, ou la forcer.
//
// Usage : scripts/q.sh propager-<slug> node scripts/propager-socle.mjs <slug> [--socle gabarits/_socle-<slug>]
//           [--gabarits d01,d07] [--fichiers src/components/EnTete.astro,…] [--appliquer [--forcer] [--seuil 40]] [--json <rapport.json>]
// Sortie : totaux par composant et liste courte des copies à traiter (sobriété : jamais le contenu des fichiers).
// Code de sortie : 0 ; 1 si des copies « ancienne » ou « divergente » restent (lecture seule) ; 2 erreur d'usage.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const AVEC_VALEUR = new Set(['--socle', '--gabarits', '--fichiers', '--json', '--seuil']);
const slug = args.find((a, i) => !a.startsWith('--') && !AVEC_VALEUR.has(args[i - 1] || ''));
if (!slug) { console.error('usage : node scripts/propager-socle.mjs <slug> [--socle gabarits/_socle-<slug>] [--gabarits d01,d07] [--fichiers a,b] [--appliquer] [--json f]'); process.exit(2); }
const APPLIQUER = args.includes('--appliquer');
const FORCER = args.includes('--forcer');
const SEUIL = Number(opt('seuil', 40));

// Composants communs (liste de référence : gabarits/_socle-portfolio/README.md § « Composants communs »)
const COMMUNS = [
  'src/components/Deroule.astro',            // déroulé propre au service
  'src/components/EnTete.astro',             // en-tête (une ligne sur mobile, logotype)
  'src/components/Services.astro',           // services de l'accueil
  'src/components/RangeeRealisations.astro', // rangées 1 / 2 / N
  'src/components/Sequence.astro',           // séquence au défilement
  'src/components/AppelFinal.astro',         // appel final complet (v5)
  'src/components/Photo.astro',              // photo bornée à sa définition
  'src/pages/services.astro',                // page Services en sommaire
  'src/pages/realisations/index.astro',      // registre et ses filtres
];
const fichiers = opt('fichiers', null)?.split(',').map((s) => s.trim()).filter(Boolean) ?? COMMUNS;

const socle = path.resolve(ROOT, opt('socle', `gabarits/_socle-${slug}`));
if (!fs.existsSync(socle)) { console.error(`socle introuvable : ${path.relative(ROOT, socle)}`); process.exit(2); }
const filtreIds = opt('gabarits', null)?.split(',').map((s) => s.trim());
const RX = new RegExp(`^${slug.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-(d\\d+)(?:-.*)?$`);
const gabarits = fs.readdirSync(path.join(ROOT, 'gabarits'), { withFileTypes: true })
  .filter((d) => d.isDirectory() && RX.test(d.name))
  .map((d) => ({ nom: d.name, id: d.name.match(RX)[1] }))
  .filter((g) => !filtreIds || filtreIds.includes(g.id) || filtreIds.includes(g.nom))
  .sort((a, b) => a.nom.localeCompare(b.nom));
if (!gabarits.length) { console.error(`aucun gabarit gabarits/${slug}-dNN trouvé`); process.exit(2); }

const normaliser = (t) => t.replace(/\r\n?/g, '\n').split('\n').map((l) => l.replace(/[ \t]+$/, '')).join('\n').replace(/\n+$/, '\n');
const empreinte = (t) => crypto.createHash('sha256').update(normaliser(t)).digest('hex').slice(0, 12);
const MARQUE = /habillage local/i;
const lignesDiff = (a, b) => { const sa = new Set(normaliser(a).split('\n')); const sb = new Set(normaliser(b).split('\n')); let n = 0; for (const l of sb) if (!sa.has(l)) n++; for (const l of sa) if (!sb.has(l)) n++; return n; };

// Versions antérieures du fichier du socle (historique git, 40 dernières) : une copie égale à l'une d'elles est « ancienne »
const historique = (rel) => {
  const f = path.relative(ROOT, path.join(socle, rel)); const res = new Set();
  try {
    const revs = execFileSync('git', ['-C', ROOT, 'log', '--format=%H', '-n', '40', '--', f], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n').filter(Boolean);
    for (const r of revs) { try { res.add(empreinte(execFileSync('git', ['-C', ROOT, 'show', `${r}:${f}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 8e6 }))); } catch {} }
  } catch {}
  return res;
};

const rapport = { slug, socle: path.relative(ROOT, socle), date: new Date().toISOString(), mode: APPLIQUER ? 'appliquer' : 'lecture', composants: [] };
const ecrits = [];
for (const rel of fichiers) {
  const fs0 = path.join(socle, rel);
  if (!fs.existsSync(fs0)) { rapport.composants.push({ fichier: rel, socle: null, note: 'absent du socle' }); continue; }
  const texteSocle = fs.readFileSync(fs0, 'utf8'); const eSocle = empreinte(texteSocle); const anciennes = historique(rel);
  const c = { fichier: rel, socle: eSocle, identique: [], ancienne: [], divergente: [], habillage_local: [], absente: [], ecarts: {}, retenues: [] };
  for (const g of gabarits) {
    const fg = path.join(ROOT, 'gabarits', g.nom, rel);
    if (!fs.existsSync(fg)) { c.absente.push(g.id); continue; }
    const t = fs.readFileSync(fg, 'utf8'); const e = empreinte(t);
    if (e === eSocle) { c.identique.push(g.id); continue; }
    c.ecarts[g.id] = lignesDiff(texteSocle, t);
    if (MARQUE.test(t)) c.habillage_local.push(g.id);
    else if (anciennes.has(e)) c.ancienne.push(g.id);
    else c.divergente.push(g.id);
    if (APPLIQUER && !MARQUE.test(t)) {
      if (!anciennes.has(e) && c.ecarts[g.id] > SEUIL && !FORCER) { c.retenues.push(g.id); continue; }
      fs.writeFileSync(fg, texteSocle); ecrits.push(`${g.nom}/${rel}`);
    }
  }
  rapport.composants.push(c);
}
rapport.ecrits = ecrits;

const jsonOut = opt('json', null);
if (jsonOut) { fs.mkdirSync(path.dirname(path.resolve(jsonOut)), { recursive: true }); fs.writeFileSync(jsonOut, JSON.stringify(rapport, null, 1)); }

console.log(`propager-socle ${slug} (${rapport.mode}) : socle ${rapport.socle}, ${gabarits.length} gabarits, ${fichiers.length} composants communs`);
let aTraiter = 0;
for (const c of rapport.composants) {
  if (!c.socle) { console.log(`  ${c.fichier} : absent du socle`); continue; }
  aTraiter += c.ancienne.length + c.divergente.length;
  const l = (k, v) => (v.length ? ` ${k} ${v.length}` : '');
  const top = Object.entries(c.ecarts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([g, n]) => `${g}:${n}`).join(' ');
  console.log(`  ${c.fichier.replace(/^src\//, '')} :${l('identiques', c.identique)}${l('anciennes', c.ancienne)}${l('divergentes', c.divergente)}${l('habillage-local', c.habillage_local)}${l('absentes', c.absente)}${top ? ` · plus gros écarts (lignes) ${top}` : ''}`);
}
const retenues = rapport.composants.flatMap((c) => (c.retenues || []).map((g) => `${g}:${c.fichier.split('/').pop()}`));
if (APPLIQUER) console.log(`écrits : ${ecrits.length} fichiers (rebuild puis controle-gabarit strict de chaque gabarit touché)${retenues.length ? ` ; retenues (> ${SEUIL} lignes, marquer « habillage local » ou --forcer) : ${retenues.slice(0, 12).join(' ')}` : ''}`);
else console.log(`à traiter : ${aTraiter} copies (anciennes + divergentes) ; --appliquer les recopie depuis le socle, sauf « habillage local »`);
process.exit(!APPLIQUER && aTraiter ? 1 : 0);
