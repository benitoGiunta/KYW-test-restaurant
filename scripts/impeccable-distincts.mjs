#!/usr/bin/env node
// Mesure Impeccable en défauts distincts (v5.1 de portfolio-creation, 27/12/2026, d'après le chantier anti-slop des
// restaurants : data/retours-antislop/REPONSE-KYWG.md, agents/lecons/anti-slop.md).
// Lance `npx -y -p impeccable@4.13.20 impeccable detect --json --no-config <dist>` (jamais --fix ; code de sortie 2 =
// des défauts signalés, ce n'est pas une erreur), compte le total, slop, quality et les défauts DISTINCTS (paires
// antipattern + snippet : un défaut du CSS commun est signalé sur chaque page, il compte une fois), écarte les faux
// positifs connus, écrit un JSON et n'imprime qu'une ligne de totaux.
//
// Usage : DO_NOT_TRACK=1 scripts/q.sh imp-<nom> node scripts/impeccable-distincts.mjs <dist> --json <sortie.json>
//           [--faux-positifs <fichier.json>] [--garder-cream] [--entree <sortie-impeccable.json>]
//   <dist>              dossier construit (ex. dist/gabarits/<slug>-<id>)
//   --faux-positifs     faux positifs DÉCLARÉS après vérification au navigateur : [{antipattern, snippet, raison}]
//                       (snippet : sous-chaîne du snippet Impeccable) ; ex. mot géant rogné exprès, survol en ::before
//   --garder-cream      ne pas écarter cream-palette (par défaut écartée : la palette du cahier est protégée)
//   --entree            relire une sortie Impeccable déjà produite au lieu de lancer npx (hors ligne)
// Faux positifs écartés d'office (synthèse anti-slop) : cream-palette (palette protégée) ; cramped-padding d'un filet
// horizontal (« flush against border-top|bottom on top|bottom », sans fond). Signalés « à vérifier » sans être
// écartés : low-contrast sur :hover (fond en ::before masqué au repos, ou vrai défaut) et undersized-ui-text (tailles
// en em sous clamp() mal calculées) : mesurer au navigateur, puis déclarer dans --faux-positifs si c'en est un.
// Champs total, slop, quality, distincts… : NETS (après faux positifs) ; `brut` garde les comptes avant écart.
// Code de sortie : 0 mesure écrite ; 2 usage ; 3 échec de npx, du réseau ou de la lecture (aucun chiffre inventé).
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const VERSION = 'impeccable@4.13.20';
const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : null; };
const AVEC_VALEUR = new Set(['--json', '--faux-positifs', '--entree']);
const dist = args.find((a, i) => !a.startsWith('--') && !AVEC_VALEUR.has(args[i - 1] || ''));
const sortie = opt('json');
if (!dist || !sortie) { console.error('usage : node scripts/impeccable-distincts.mjs <dist> --json <sortie.json> [--faux-positifs f.json] [--garder-cream] [--entree f.json]'); process.exit(2); }
if (!fs.existsSync(dist)) { console.error(`dossier introuvable : ${dist}`); process.exit(2); }
const echec = (m) => { console.error(`ÉCHEC : ${m} (aucune mesure écrite)`); process.exit(3); };

// ---------- 1. Sortie brute d'Impeccable
let brut, code = null;
const entree = opt('entree');
if (entree) brut = fs.readFileSync(entree, 'utf8');
else {
  const r = spawnSync('npx', ['-y', '-p', VERSION, 'impeccable', 'detect', '--json', '--no-config', dist],
    { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, timeout: 600000, env: { ...process.env, DO_NOT_TRACK: '1' } });
  code = r.status;
  if (r.error) echec(`npx n'a pas pu tourner : ${r.error.message}`);
  if (code !== 0 && code !== 2) echec(`npx impeccable a rendu le code ${code} : ${(r.stderr || r.stdout || '').trim().split('\n').slice(-3).join(' | ').slice(0, 300)}`);
  brut = r.stdout || '';
}
const debut = brut.indexOf('[');
let liste;
try { liste = debut >= 0 ? JSON.parse(brut.slice(debut)) : (brut.trim() === '' && code === 0 ? [] : null); } catch (e) { echec(`sortie JSON illisible (${e.message})`); }
if (!Array.isArray(liste)) echec('sortie sans tableau JSON');

// ---------- 2. Faux positifs
let declares = [];
const fp = opt('faux-positifs');
if (fp) { try { declares = JSON.parse(fs.readFileSync(fp, 'utf8')); } catch (e) { echec(`--faux-positifs illisible (${e.message})`); } }
const GARDER_CREAM = args.includes('--garder-cream');
const RX_FILET = /flush against border-(top|bottom) on (top|bottom)\b/;
const ecart = (d) => {
  const s = String(d.snippet ?? '');
  const dec = declares.find((f) => f.antipattern === d.antipattern && s.includes(String(f.snippet ?? '')));
  if (dec) return `déclaré : ${dec.raison || 'faux positif vérifié'}`;
  if (d.antipattern === 'cream-palette' && !GARDER_CREAM) return 'palette protégée (cahier, DESIGN.md)';
  if (d.antipattern === 'cramped-padding' && RX_FILET.test(s) && !/\bbg\b/.test(s)) return 'filet horizontal de 1 px (pas un cadre)';
  return null;
};
const aVerifier = (d) => {
  const s = String(d.snippet ?? '');
  if (d.antipattern === 'low-contrast' && /hover/i.test(s)) return 'survol : fond en ::before masqué au repos ? mesurer au navigateur (peut être un vrai défaut)';
  if (d.antipattern === 'undersized-ui-text') return 'taille en em sous clamp() ? mesurer au navigateur';
  return null;
};

// ---------- 3. Comptes (occurrences et distincts)
const cle = (d) => `${d.antipattern}\u0000${d.snippet ?? ''}`;
const compter = (l) => {
  const dist = new Map();
  for (const d of l) { const k = cle(d); if (!dist.has(k)) dist.set(k, d.category); }
  const cats = [...dist.values()];
  return {
    total: l.length, slop: l.filter((d) => d.category === 'slop').length, quality: l.filter((d) => d.category === 'quality').length,
    distincts: dist.size, distincts_slop: cats.filter((c) => c === 'slop').length, distincts_quality: cats.filter((c) => c === 'quality').length,
  };
};
const gardes = liste.filter((d) => !ecart(d));
const ecartes = liste.filter((d) => ecart(d));
const regroupe = (l, avecRaison) => {
  const m = new Map();
  for (const d of l) {
    const k = cle(d);
    if (!m.has(k)) m.set(k, { antipattern: d.antipattern, categorie: d.category, snippet: String(d.snippet ?? '').slice(0, 200), occurrences: 0, pages: new Set(), ...(avecRaison ? { raison: avecRaison(d) } : {}) });
    const e = m.get(k); e.occurrences++; e.pages.add(path.relative(path.resolve(dist), path.resolve(String(d.file || ''))) || '?');
  }
  return [...m.values()].map((e) => ({ ...e, pages: e.pages.size, exemple: [...e.pages][0] })).sort((a, b) => b.occurrences - a.occurrences);
};
const parAntipattern = {};
for (const d of gardes) {
  const e = (parAntipattern[d.antipattern] ||= { categorie: d.category, occurrences: 0, snippets: new Set() });
  e.occurrences++; e.snippets.add(String(d.snippet ?? ''));
}
for (const k of Object.keys(parAntipattern)) { const e = parAntipattern[k]; parAntipattern[k] = { categorie: e.categorie, occurrences: e.occurrences, distincts: e.snippets.size }; }

const net = compter(gardes);
const R = {
  outil: VERSION, dist: path.relative(process.cwd(), path.resolve(dist)), date: new Date().toISOString(), code_sortie_npx: code,
  ...net,
  brut: compter(liste),
  ecartes: { occurrences: ecartes.length, distincts: new Set(ecartes.map(cle)).size, detail: regroupe(ecartes, ecart) },
  a_verifier: regroupe(gardes.filter(aVerifier), aVerifier),
  par_antipattern: parAntipattern,
  defauts: regroupe(gardes),
};
fs.mkdirSync(path.dirname(path.resolve(sortie)), { recursive: true });
fs.writeFileSync(sortie, JSON.stringify(R, null, 1));
console.log(`${R.dist} : total ${net.total} (slop ${net.slop}, quality ${net.quality}) · distincts ${net.distincts} (slop ${net.distincts_slop}, quality ${net.distincts_quality}) · écartés ${ecartes.length} occ./${R.ecartes.distincts} distincts · à vérifier ${R.a_verifier.length} · brut ${R.brut.total}/${R.brut.distincts} → ${sortie}`);
