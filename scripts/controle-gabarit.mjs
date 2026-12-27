#!/usr/bin/env node
// Contrôle bloquant d'un gabarit du portfolio (chantier A de la v2 de portfolio-creation, 23/12/2026).
// v3 (25/12/2026) : règles des retours sur entreprise-generale-v2 (tel-coupe en FAIL ; premier écran, numéros, services, méta-discours en WARN : voir CONTROLES.md).
// v4 (27/12/2026) : règles G des retours sur entreprise-generale-v3 (agents/portfolio-creation/REGLES.md), toutes en WARN :
//   echelle-titres, paragraphe-sous-16px, section-creuse, image-agrandie, photo-repetee, phrase-double, motif-repete,
//   entete-mobile-deux-lignes, section-mobile-longue, 404-sans-nom, deroule-generique.
// v5 (27/12/2026) : règle H01 de la revue complète EG v3 (data/retours-eg-v3-b/generales.json) : les contrôles qui
//   portent une règle validée par le propriétaire deviennent BLOQUANTS (FAIL) : deroule-generique, section-creuse,
//   entete-mobile-deux-lignes, echelle-titres, image-agrandie, photo-repetee, phrase-double, section-mobile-longue
//   (tel-coupe l'était déjà) ; nouveaux : filtres-multiligne (H08, FAIL), filtres-options (> 6, WARN),
//   appel-sans-action (H11, FAIL) ; 404-sans-nom teste une vraie adresse inexistante du gabarit (serveur fidèle).
//   Option --souple : remet ces contrôles en WARN pour une collection ancienne (tel-coupe reste FAIL).
// v5.1 (27/12/2026) : passe anti-slop par grep (data/retours-antislop/REPONSE-KYWG.md), en WARN : fleche-texte,
//   titre-point-final, titre-deux-points, boucle-infinie, easing-rebond, curseur-decoratif (voir CONTROLES.md).
// Mesure le rendu réel de toutes les routes de dist/gabarits/<id>/ (+ 404) et confronte le texte visible aux données du
// client. Règles et seuils : scripts/CONTROLES.md ; problèmes G-xx : data/revue-portfolios/RAPPORT.md.
// Usage : scripts/q.sh ctl-<id> node scripts/controle-gabarit.mjs <id-gabarit> --port <p> --data <data/portfolio-<slug>/>
//           --json <fichier.json> [--pages toutes|accueil|/route/,/autre/] [--paralleles 3] [--souple]
// Sortie : JSON {gabarit, date, fail: [{regle, page, largeur, detail, preuve}], warn: [...], mesures: {...}}.
// Code de sortie 1 s'il y a au moins un FAIL, 2 en cas d'erreur d'usage. N'imprime que les totaux et les premiers FAIL.
// Les pages sont défilées de haut en bas avant toute mesure (révélations au défilement, [data-motion] du socle v2).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { ROOT, lancerNavigateur, routesGabarit, assurerServeur, urlPage, preparerPage, defiler, hauteurDoc, SONDE_EPINGLES } from './capture-gabarit.mjs';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const OPTS_VALEUR = new Set(['--port', '--data', '--json', '--pages', '--paralleles']);
const id = args.find((a, i) => !a.startsWith('--') && !OPTS_VALEUR.has(args[i - 1] || ''));
// v5 (H01) : sévérité des contrôles qui portent une règle validée ; --souple les remet en WARN (collections anciennes)
const SOUPLE = args.includes('--souple');
const BLOQUANT = SOUPLE ? 'WARN' : 'FAIL';
const port = Number(opt('port', 0)); const dataArg = opt('data', null); const sortie = opt('json', null);
if (!id || !port || !dataArg || !sortie) { console.error('usage : node scripts/controle-gabarit.mjs <id-gabarit> --port <p> --data <data/portfolio-<slug>/> --json <fichier.json>'); process.exit(2); }
const t0 = Date.now();

// ------------------------------------------------------------------ données (lecture tolérante)
const DATA = path.resolve(ROOT, dataArg);
const base = path.basename(DATA.replace(/\/$/, ''));
const slug = base.startsWith('portfolio-') ? base.slice('portfolio-'.length) : '';
const lire = (f, json = true) => { try { const t = fs.readFileSync(path.join(DATA, f), 'utf8'); return json ? JSON.parse(t) : t; } catch { return null; } };
const donnees = lire('client/donnees.json');
const exemples = lire('client/exemples.json');
const interditsTxt = lire('client/interdits.txt', false);
const fiche = lire('fiche-metier.json');
const directions = lire('directions.json');
const directionId = slug && id.startsWith(slug + '-') ? id.slice(slug.length + 1) : id;
const direction = directions?.directions?.find((d) => d.id === directionId || d.id === id) || null;
const codeM = direction?.code_M || direction?.codes?.M || null;
const reglesSautees = [];
const saute = (regle, raison) => reglesSautees.push({ regle, raison });
if (!donnees) saute('valeur-absente-des-donnees', 'client/donnees.json absent');
if (!exemples) saute('exemples-json', 'client/exemples.json absent (seul donnees.json sert de liste blanche)');
if (!interditsTxt) saute('phrase-interdite', 'client/interdits.txt absent');
if (!lire('client/actifs.json')) saute('largeur-max-actifs', 'client/actifs.json absent (ratio servi/affiché seul)');
if (!fiche) { saute('cliche-metier', 'fiche-metier.json absent'); saute('tel-en-tete', 'fiche-metier.json absent'); saute('h1-metier-ville', 'fiche-metier.json absent'); }
if (!codeM) saute('js-code-m', `code M introuvable pour ${directionId} dans directions.json (contrôle GSAP en double conservé)`);

const norm = (s) => String(s || '').normalize('NFC').replace(/[\u00a0\u202f\u2009]/g, ' ').replace(/[’ʼ‘`´]/g, "'").replace(/[«»“”]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase();
const corpusBrut = [donnees, exemples].filter(Boolean).map((x) => JSON.stringify(x)).join(' \n ');
const corpus = norm(corpusBrut.replace(/\\n/g, ' '));
function normNombre(s) { let x = String(s).replace(/[\u00a0\u202f ]/g, ''); if (/^\d{1,3}(\.\d{3})+$/.test(x)) x = x.replace(/\./g, ''); return x.replace(',', '.').replace(/^0+(?=\d)/, ''); }
const nombresConnus = new Set();
for (const m of corpusBrut.matchAll(/\d+(?:[ .\u00a0\u202f]\d{3})*(?:[.,]\d+)?/g)) nombresConnus.add(normNombre(m[0]));
const MOTS_NB = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, quinze: 15, vingt: 20, trente: 30, quarante: 40, cinquante: 50, cent: 100 };
// communes et localités usuelles (province de Namur et villes belges citées dans les collections)
const COMMUNES = ['Namur', 'Jambes', 'Wépion', 'Malonne', 'Bouge', 'Erpent', 'Salzinnes', 'Saint-Servais', 'Belgrade', 'Flawinne', 'Temploux', 'Suarlée', 'Champion', 'Boninne', 'Beez', 'Lives-sur-Meuse', 'Loyers', 'Dave', 'Naninne', 'Wierde', 'Vedrin', 'Marche-les-Dames', 'Daussoulx', 'Cognelée', 'Gelbressée', 'Andenne', 'Anhée', 'Assesse', 'Beauraing', 'Bièvre', 'Cerfontaine', 'Ciney', 'Couvin', 'Dinant', 'Doische', 'Éghezée', 'Eghezée', 'Fernelmont', 'Floreffe', 'Florennes', 'Fosses-la-Ville', 'Gedinne', 'Gembloux', 'Gesves', 'Hamois', 'Hastière', 'Havelange', 'Houyet', 'Jemeppe-sur-Sambre', 'La Bruyère', 'Mettet', 'Ohey', 'Onhaye', 'Philippeville', 'Profondeville', 'Rochefort', 'Sambreville', 'Sombreffe', 'Somme-Leuze', 'Viroinval', 'Vresse-sur-Semois', 'Walcourt', 'Yvoir', 'Annevoie', 'Lustin', 'Godinne', 'Bouvignes', 'Tamines', 'Auvelais', 'Rhisnes', 'Wavre', 'Ottignies', 'Louvain-la-Neuve', 'Nivelles', 'Charleroi', 'Liège', 'Huy', 'Mons', 'Arlon', 'Bruxelles', 'Marche-en-Famenne', 'Durbuy', 'Hannut', 'Jodoigne', 'Perwez', 'Waterloo', 'Fleurus', 'Châtelet', 'Tournai', 'Verviers', 'Bastogne', 'Neufchâteau'];
const RX_COMMUNES = new RegExp(`(?<![\\wÀ-ÿ-])(${COMMUNES.map((c) => c.replace(/-/g, '\\-')).join('|')})(?![\\wÀ-ÿ-])`, 'g');

// métier et ville (h1, G16)
const villes = new Set();
const parcoursDonnees = (o, k = '') => { if (!o) return; if (typeof o === 'string') { if (/ville|commune|localit/i.test(k)) o.split(/[,(]/).forEach((v) => { const x = norm(v).replace(/\)$/, ''); if (x.length > 2 && !/province|brabant/.test(x)) villes.add(x); }); return; } if (typeof o === 'object') for (const [kk, v] of Object.entries(o)) parcoursDonnees(v, Array.isArray(o) ? k : kk); };
parcoursDonnees(donnees);
villes.add('namur');
const motsMetier = fiche?.metier ? [...new Set(norm(fiche.metier).split(/[^a-zà-ÿ]+/).filter((w) => w.length >= 6).map((w) => w.slice(0, 6)))] : [];
const parcoursEssentiels = (fiche?.parcours || []).filter((p) => p.essentiel).map((p) => p.code);
const telRequis = parcoursEssentiels.some((c) => c === 'V1' || c === 'V3');
// clichés : expressions entre guillemets de fiche-metier.cliches, découpées sur « · » et « + »
const cliches = [];
for (const c of fiche?.cliches || []) for (const m of String(c).matchAll(/«\s*([^»]+?)\s*»/g)) for (const part of m[1].split(/\s+[·+]\s+/)) { const p = norm(part).replace(/[.…]+$/, ''); if (p.split(' ').length >= 2 && p.length >= 8) cliches.push(p); }
const interdits = (interditsTxt || '').split('\n').map((l) => norm(l)).filter((l) => l.length >= 6 && !l.startsWith('#'));

// ------------------------------------------------------------------ résultats
const R = { gabarit: id, date: new Date().toISOString(), fail: [], warn: [], mesures: { mode: SOUPLE ? 'souple' : 'strict', data: path.relative(ROOT, DATA), slug, direction: direction?.id || null, code_M: codeM, parcours_essentiels: parcoursEssentiels, regles_sautees: reglesSautees, pages: [], poids: {}, js: {}, epingles: [], contrastes_mesures: 0 } };
const ajoute = (sev, regle, page, largeur, detail, preuve) => (sev === 'FAIL' ? R.fail : R.warn).push({ regle, page, largeur: largeur ?? null, detail, preuve: preuve ?? null });
const ex = (arr, n = 4) => [...new Set(arr)].slice(0, n).map((s) => String(s).slice(0, 110));

// ------------------------------------------------------------------ contrôles statiques (HTML de dist/)
let routes = routesGabarit(id);
const choixPages = opt('pages', 'toutes');
if (choixPages === 'accueil') routes = routes.filter((r) => r.route === '/');
else if (choixPages !== 'toutes') { const l = choixPages.split(','); routes = routes.filter((r) => r.route === '/' || l.includes(r.route)); }
const distG = path.join(ROOT, 'dist/gabarits', id);
if (!fs.existsSync(path.join(distG, '404.html'))) ajoute('FAIL', 'page-404-absente', '404.html', null, 'dist/gabarits/<id>/404.html absent : la 404 du gabarit ne sera jamais servie', null);
const metas = {};
const ent = (s) => s && s.replace(/&#39;|&apos;|&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&nbsp;|&#160;/g, '\u00a0');
for (const r of routes) {
  const h = fs.readFileSync(path.join(distG, r.fichier), 'utf8');
  const titre = ent((h.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || '');
  const balise = (h.match(/<meta[^>]+name=["']description["'][^>]*>/i) || [''])[0];
  const desc = ent(balise.match(/content="([^"]*)"/i)?.[1] ?? balise.match(/content='([^']*)'/i)?.[1] ?? null);
  metas[r.route] = { titre, desc };
  if (!/<meta[^>]+name=["']robots["'][^>]+noindex/i.test(h)) ajoute('FAIL', 'meta-noindex', r.route, null, 'meta robots noindex absent', null);
  if (!/Maquette KYW, certaines données sont illustratives/.test(h)) ajoute('FAIL', 'mention-maquette', r.route, null, 'mention « Maquette KYW, certaines données sont illustratives » absente', null);
  const nLogos = (h.match(/kyw-footer__logo/g) || []).length;
  if (!/class="kyw-footer"/.test(h)) ajoute('FAIL', 'pied-kyw-absent', r.route, null, 'composant packages/kyw-footer absent', null);
  else if (nLogos > 1) ajoute('FAIL', 'pied-kyw-double', r.route, null, `${nLogos} logos KYW (un seul attendu)`, null);
  if (!titre) ajoute('FAIL', 'meta-title', r.route, null, '<title> vide ou absent', null);
  if (!desc) ajoute('FAIL', 'meta-description', r.route, null, 'meta description absente', null);
  else {
    if (desc.length < 70 || desc.length > 160) ajoute('WARN', 'meta-description-longueur', r.route, null, `${desc.length} caractères (70 à 160)`, desc.slice(0, 120));
    const lieux = desc.match(/\(([^)]+)\)[^()]*\(\1\)/); if (lieux) ajoute('WARN', 'meta-description-repetition', r.route, null, `lieu répété « ${lieux[1]} »`, desc.slice(0, 120));
    if (/\bde (?=[AEIOUÉÈÊÂÎÔ][a-zà-ÿ])|\bdes? Les\b|\bde Le\b/.test(desc)) ajoute('WARN', 'meta-description-elision', r.route, null, 'élision ou contraction manquante (« de Entreprise », « des Les »)', desc.slice(0, 120));
  }
  if (r.route === '404.html' && /<link[^>]+rel=["']canonical["']/i.test(h)) ajoute('WARN', 'canonical-404', r.route, null, 'la 404 déclare un canonical', null);
}
{
  const parDesc = {}, parTitre = {};
  for (const [rt, m] of Object.entries(metas)) { if (m.desc) (parDesc[m.desc] ||= []).push(rt); if (m.titre) (parTitre[m.titre] ||= []).push(rt); }
  for (const [d, rts] of Object.entries(parDesc)) if (rts.length > 1) ajoute('WARN', 'meta-description-dupliquee', rts.join(' '), null, `${rts.length} pages partagent la même description`, d.slice(0, 100));
  for (const [t, rts] of Object.entries(parTitre)) if (rts.length > 1) ajoute('WARN', 'meta-title-duplique', rts.join(' '), null, `${rts.length} pages partagent le même title`, t);
  const ta = norm(metas['/']?.titre || '');
  if (ta && motsMetier.length && !motsMetier.some((m) => ta.includes(m)) && ![...villes].some((v) => ta.includes(v))) ajoute('WARN', 'meta-title-accueil', '/', null, 'title de l\'accueil sans métier ni ville', metas['/'].titre);
}

// lexique interdit (G02) via scan-brouillon.py --gabarit
let scan = { hits: [] };
try {
  const tmp = path.join(ROOT, '.logs', `scan-${id}-${process.pid}.json`); fs.mkdirSync(path.dirname(tmp), { recursive: true });
  execFileSync('python3', [path.join(ROOT, 'scripts/scan-brouillon.py'), '--gabarit', id, '--json', tmp], { cwd: ROOT, stdio: 'ignore' });
  scan = JSON.parse(fs.readFileSync(tmp, 'utf8')); fs.rmSync(tmp, { force: true });
} catch (e) { saute('lexique-interdit', 'scan-brouillon.py --gabarit a échoué : ' + e.message.slice(0, 80)); }

// ------------------------------------------------------------------ sondes exécutées dans la page
const SONDE = () => {
  const sel = (el) => { const p = []; let e = el; while (e && e.nodeType === 1 && p.length < 3 && e !== document.body) { let s = e.tagName.toLowerCase(); if (e.id) { p.unshift(s + '#' + e.id); break; } const c = [...e.classList].filter((x) => !/^astro-|^is-/.test(x)).slice(0, 2).join('.'); if (c) s += '.' + c; p.unshift(s); e = e.parentElement; } return p.join(' > '); };
  // caches remis à zéro 300 ms après leur création : l'état de la page change entre deux appels (menu ouvert, révélations)
  let cacheOp, cacheSc, cacheFixe, ariaCache, cacheCol, tCache = -1e9;
  const frais = () => { if (performance.now() - tCache > 300) { cacheOp = new WeakMap(); cacheSc = new WeakMap(); cacheFixe = new WeakMap(); ariaCache = new WeakMap(); cacheCol = new WeakMap(); tCache = performance.now(); } };
  const opEff = (el) => { frais(); if (!el || el === document.documentElement) return 1; if (cacheOp.has(el)) return cacheOp.get(el); const cs = getComputedStyle(el); const ferme = el.parentElement && el.parentElement.tagName === 'DETAILS' && !el.parentElement.open && el.tagName !== 'SUMMARY'; // contenu d'un <details> fermé : content-visibility hidden, rects non nuls
    const v = (cs.display === 'none' || ferme ? 0 : parseFloat(cs.opacity)) * opEff(el.parentElement); cacheOp.set(el, v); return v; };
  const echelle = (el) => { frais(); if (!el || el === document.documentElement) return 1; if (cacheSc.has(el)) return cacheSc.get(el); const t = getComputedStyle(el).transform; let s = 1; if (t && t !== 'none') { const m = t.match(/matrix(3d)?\(([^)]+)\)/); if (m) { const v = m[2].split(',').map(Number); s = m[1] ? Math.hypot(v[0], v[1], v[2]) : Math.hypot(v[0], v[1]); } } const r = s * echelle(el.parentElement); cacheSc.set(el, r); return r; };
  const fixe = (el) => { frais(); if (!el || el === document.documentElement) return false; if (cacheFixe.has(el)) return cacheFixe.get(el); const p = getComputedStyle(el).position; const v = p === 'fixed' || fixe(el.parentElement); cacheFixe.set(el, v); return v; };
  const collant = (el) => { frais(); if (!el || el === document.documentElement || el === document.body) return false; if (cacheCol.has(el)) return cacheCol.get(el); const v = (getComputedStyle(el).position === 'sticky' && !el.closest('header,nav,[role=banner]')) || collant(el.parentElement); cacheCol.set(el, v); return v; };
  // chevauchements entre un texte collant (sticky) et le reste, dans la fenêtre courante
  const chevCollants = () => {
    const vh = innerHeight, C = [], A = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const el = n.parentElement; if (!n.textContent.trim() || !el || el.closest('script,style,noscript,template,title,header,nav,[role=banner],.kyw-footer')) continue;
      if (!el.getClientRects().length || opEff(el) < 0.6 || ah(el) || fixe(el) || getComputedStyle(el).visibility === 'hidden' || parseFloat(getComputedStyle(el).fontSize) >= 48) continue;
      const g = document.createRange(); g.selectNodeContents(n);
      for (const r of g.getClientRects()) { if (r.width < 2 || r.height < 2 || r.bottom <= 0 || r.top >= vh) continue; (collant(el) ? C : A).push({ el, t: n.textContent.trim().slice(0, 40), x: r.left, y: r.top, w: r.width, h: r.height }); }
    }
    const out = [];
    for (const a of C) for (const b of A) {
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      const ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x), iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ix <= 4 || iy <= 0.35 * Math.min(a.h, b.h)) continue;
      if ((ix * iy) / Math.min(a.w * a.h, b.w * b.h) < 0.3) continue;
      out.push(`« ${a.t} » (collant) × « ${b.t} » à y=${Math.round(a.y + scrollY)} (${Math.round(ix)}×${Math.round(iy)} px)`);
    }
    return out;
  };
  const zone = (el) => el.closest('.kyw-footer') ? 'kyw' : el.closest('header,[role=banner]') ? 'header' : el.closest('footer,[role=contentinfo]') ? 'footer' : el.closest('nav') ? 'nav' : el.closest('main') ? 'main' : 'autre';
  const decoupe = (el, r) => { let { left, right, top, bottom } = r; for (let a = el; a && a !== document.documentElement && a !== document.body; a = a.parentElement) { const cs = getComputedStyle(a); if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') { const b = a.getBoundingClientRect(); if (cs.overflowX !== 'visible') { left = Math.max(left, b.left); right = Math.min(right, b.right); } if (cs.overflowY !== 'visible') { top = Math.max(top, b.top); bottom = Math.min(bottom, b.bottom); } } } return { left, right, top, bottom }; };
  const estScroller = (el) => { const cs = getComputedStyle(el); return (cs.overflowX === 'auto' || cs.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 2; };
  const dansDefilement = (el) => { for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) { if (estScroller(a)) return true; const cs = getComputedStyle(a); if (cs.animationName && cs.animationName !== 'none' && cs.transform !== 'none') return true; if (a.classList.contains('pin-spacer')) return true; if ((cs.overflowX === 'hidden' || cs.overflowX === 'clip') && a.scrollWidth > a.clientWidth * 1.3 && a !== document.documentElement && a.tagName !== 'MAIN') return true; const rd = (a.getAttribute('aria-roledescription') || '').toLowerCase(); if (rd.startsWith('carous') || rd.startsWith('carrous')) return true; } return false; };
  const ah = (el) => { frais(); if (!el || el === document.body) return false; if (ariaCache.has(el)) return ariaCache.get(el); const v = el.getAttribute('aria-hidden') === 'true' || el.hasAttribute('inert') || ah(el.parentElement); ariaCache.set(el, v); return v; };
  let nId = 0; const idOf = (el) => { if (!el.dataset.cg) el.dataset.cg = String(++nId); return Number(el.dataset.cg); };
  // texte visible, nœud par nœud
  const textes = () => {
    const res = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      const t = n.textContent; if (!t || !t.trim()) continue;
      const el = n.parentElement; if (!el || el.closest('script,style,noscript,template,title,option,datalist')) continue;
      if (!el.getClientRects().length) continue;
      const cs = getComputedStyle(el); if (cs.visibility === 'hidden') continue;
      const op = opEff(el); if (op < 0.1) continue;
      const g = document.createRange(); g.selectNodeContents(n);
      const rs = [...g.getClientRects()].filter((r) => r.width > 1 && r.height > 1);
      if (!rs.length) continue;
      const lignes = []; let vis = false;
      for (const r of rs.slice(0, 8)) { const d = decoupe(el, r); const ok = d.right - d.left > 1 && d.bottom - d.top > 1; if (ok) vis = true; lignes.push([Math.round(r.left), Math.round(r.top + scrollY), Math.round(r.width), Math.round(r.height), ok ? 1 : 0]); }
      if (!vis) continue;
      const svg = el.closest('svg');
      let fs = parseFloat(cs.fontSize);
      if (svg && el.getScreenCTM) { const m = el.getScreenCTM(); if (m) fs *= Math.hypot(m.a, m.b); } else fs *= echelle(el);
      const ls = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing) * (svg ? 1 : echelle(el));
      res.push({ i: idOf(el), t: t.replace(/[ \t\n\r]+/g, ' '), tag: el.tagName.toLowerCase(), sel: sel(el), fs: Math.round(fs * 10) / 10, ls: Math.round(ls * 100) / 100, fw: cs.fontWeight, op: Math.round(op * 100) / 100, ah: ah(el), fixe: fixe(el), collant: collant(el), zone: zone(el), color: cs.color, blend: cs.mixBlendMode, clip: (cs.webkitBackgroundClip || cs.backgroundClip) === 'text' || /transparent|rgba\(0, 0, 0, 0\)/.test(cs.webkitTextFillColor || ''), lignes, defile: dansDefilement(el), svg: !!svg });
    }
    return res;
  };
  // blocs : texte de chaque élément porteur de texte direct (innerText, transformations CSS appliquées)
  const blocs = () => {
    const res = [], vus = new Set();
    for (const el of document.body.querySelectorAll('*')) {
      if (el.closest('script,style,noscript,template,svg,select')) continue;
      if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      if (!el.getClientRects().length || opEff(el) < 0.1 || getComputedStyle(el).visibility === 'hidden') continue;
      const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2) continue;
      const d = decoupe(el, r); if (d.right - d.left < 2 || d.bottom - d.top < 2) continue; // sr-only
      const t = (el.innerText || '').replace(/[ \t]+/g, ' ').trim(); if (!t || vus.has(t)) continue; vus.add(t);
      res.push({ t, zone: zone(el), tag: el.tagName.toLowerCase(), form: !!el.closest('form') });
    }
    return res;
  };
  return { sel, opEff, zone, decoupe, fixe, collant, chevCollants, ah, idOf, textes, blocs, estScroller, dansDefilement };
};
const installer = (page) => page.evaluate(`window.__cg = (${SONDE.toString()})()`);

// phrases qui finissent par « : » sans suite (G04), substituts (G23), h1 (G16), capitalize (G05), cibles (G17)
// Mot coupé en plein mot (correction collection eg-v3, 26/12/2026) : un mot de 4 lettres ou plus dont les fragments
// tombent sur deux lignes sans trait d'union (overflow-wrap/word-break), hors césure automatique (hyphens: auto).
const SONDE_MOTS = () => {
  const res = []; const vus = new Set();
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const rg = document.createRange();
  for (let n = tw.nextNode(); n && res.length < 12; n = tw.nextNode()) {
    const el = n.parentElement; if (!el || el.closest('script,style,noscript,.kyw-footer,[aria-hidden="true"]')) continue;
    const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.hyphens === 'auto' || !el.getClientRects().length) continue;
    for (const m of n.textContent.matchAll(/[A-Za-zÀ-ÖØ-öø-ÿŒœ]{4,}/g)) {
      rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length);
      const q = [...rg.getClientRects()].filter((x) => x.width > 0.5 && x.height > 0.5);
      if (q.length < 2) continue;
      const h = Math.min(...q.map((x) => x.height));
      if (Math.max(...q.map((x) => x.top)) - Math.min(...q.map((x) => x.top)) < h * 0.5) continue;
      const cle = m[0] + '|' + el.tagName; if (vus.has(cle)) continue; vus.add(cle);
      res.push(`« ${m[0]} » ${Math.round(parseFloat(cs.fontSize))}px [${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : ''}]`);
    }
  }
  return res;
};
const SONDE_DIVERS = () => {
  const C = window.__cg, vh = innerHeight, res = { deuxPoints: [], substituts: [], grandesLettres: [], h1: [], cibles: [], plusGrand: 0, capitalize: [] };
  const visible = (el) => el.getClientRects().length && C.opEff(el) >= 0.1 && getComputedStyle(el).visibility !== 'hidden';
  for (const el of document.body.querySelectorAll('p,li,dd,div,span,h2,h3,h4,h5,h6,strong,em,blockquote,figcaption,td')) {
    if (!visible(el) || el.closest('label,dt,th,legend,button,form,nav,header,.kyw-footer')) continue;
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const t = (el.innerText || '').trim(); if (t.length < 12 || !/:\s*$/.test(t)) continue;
    if (el.querySelector('p,li,div')) continue;
    let suite = null;
    for (let n = el, k = 0; n && k < 4 && !suite; n = n.parentElement, k++) {
      if (/^(SECTION|MAIN|ARTICLE|BODY)$/.test(n.tagName)) break;
      for (let s = n.nextElementSibling; s; s = s.nextElementSibling) {
        if (!visible(s)) continue;
        if (/^H[1-6]$/.test(s.tagName)) { suite = 'titre'; break; }
        if ((s.innerText || '').trim() || s.querySelector('input,select,textarea,img,svg,ul,ol,table,a,button')) { suite = 'ok'; break; }
      }
    }
    if (suite !== 'ok') res.deuxPoints.push({ t: t.slice(-120), suite: suite || 'aucune', sel: C.sel(el) });
  }
  const boite = (e) => { const c = getComputedStyle(e); return (c.backgroundColor && !/rgba\(0, 0, 0, 0\)|transparent/.test(c.backgroundColor)) || (c.backgroundImage && c.backgroundImage !== 'none') || ['Top', 'Right', 'Bottom', 'Left'].some((s) => parseFloat(c['border' + s + 'Width']) > 0 && c['border' + s + 'Style'] !== 'none'); };
  for (const el of document.body.querySelectorAll('div,span,p,figure,i,b,strong,em')) {
    if (!visible(el) || el.closest('header,nav,footer,a,button,label,.kyw-footer')) continue;
    const t = (el.innerText || '').trim(); if (!/^[A-Za-zÀ-ÿ]{1,3}$/.test(t)) continue;
    if (el.querySelector('img,picture,video,canvas,svg')) continue;
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    const cadre = [el, el.parentElement].find((e) => { if (!e || e === document.body || e.querySelector('img,picture,video,canvas')) return false; const b = e.getBoundingClientRect(); return b.width >= 64 && b.height >= 64 && b.width / b.height > 0.45 && b.width / b.height < 2.2 && boite(e) && (e.innerText || '').trim().length <= 3; });
    if (cadre && !C.ah(el)) res.substituts.push({ t, sel: C.sel(el), w: Math.round(cadre.getBoundingClientRect().width), h: Math.round(cadre.getBoundingClientRect().height) });
    else if (parseFloat(cs.fontSize) >= 96 && t.length <= 2 && !C.ah(el) && r.width > 0) res.grandesLettres.push({ t, sel: C.sel(el), fs: parseFloat(cs.fontSize) });
  }
  for (const h of document.querySelectorAll('h1')) {
    const r = h.getBoundingClientRect();
    const d = C.decoupe(h, r);
    const vis = visible(h) && r.width > 20 && r.height > 10 && d.right - d.left > 20 && d.bottom - d.top > 10 && C.opEff(h) > 0.5 && r.right > 0 && r.left < innerWidth;
    let fs = 0; const w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) { if (!n.textContent.trim() || !n.parentElement.getClientRects().length) continue; fs = Math.max(fs, parseFloat(getComputedStyle(n.parentElement).fontSize)); }
    res.h1.push({ t: (h.innerText || h.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120), vis: !!vis, fs, top: Math.round(r.top + scrollY) });
  }
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const el = n.parentElement; if (!n.textContent.trim() || !el || el.closest('script,style,noscript,template,title')) continue;
    if (!el.getClientRects().length || C.ah(el) || C.opEff(el) < 0.5) continue;
    const r = el.getBoundingClientRect(); if (r.top + scrollY > vh || r.bottom + scrollY <= 0) continue;
    res.plusGrand = Math.max(res.plusGrand, parseFloat(getComputedStyle(el).fontSize));
  }
  for (const el of document.body.querySelectorAll('*')) {
    if (!el.getClientRects().length) continue; const cs = getComputedStyle(el);
    if (cs.textTransform === 'capitalize' && [...el.childNodes].some((n) => n.nodeType === 3 && /[a-zà-ÿ]{2,}\s+[a-zà-ÿ]{2,}/i.test(n.textContent)) && C.opEff(el) > 0.1 && !el.closest('.kyw-footer')) res.capitalize.push((el.innerText || '').trim().slice(0, 60));
  }
  for (const el of document.body.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=link]')) {
    if (!visible(el) || el.closest('.kyw-footer') || C.ah(el)) continue;
    const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) continue;
    const d = C.decoupe(el, r); if (d.right - d.left < 1 || d.bottom - d.top < 1) continue;
    if (el.type === 'radio' || el.type === 'checkbox') { const lab = el.closest('label') || (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`)); if (lab) { const lr = lab.getBoundingClientRect(); if (lr.height >= 24 && lr.width >= 24) continue; } if (C.opEff(el) < 0.2 || r.width <= 2) continue; }
    const cs = getComputedStyle(el); const bloc = el.closest('p,li,dd,td,figcaption,blockquote');
    const inline = el.tagName === 'A' && /inline/.test(cs.display) && bloc && bloc.textContent.trim().length > (el.textContent || '').trim().length + 15;
    if (inline) continue;
    if (r.width < 24 || r.height < 24) res.cibles.push({ t: (el.innerText || el.getAttribute('aria-label') || el.value || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40), w: Math.round(r.width), h: Math.round(r.height), sel: C.sel(el) });
  }
  return res;
};

// débordements (G07) et navigation hors écran (G14) à une largeur
const SONDE_BORDS = () => {
  const C = window.__cg, vw = innerWidth, res = { scrollWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth), fautifs: [], horsEcran: [], navHors: [] };
  if (res.scrollWidth > vw + 1) {
    for (const el of document.body.querySelectorAll('*')) {
      const r = el.getBoundingClientRect(); if (r.right <= vw + 1 || r.width < 1) continue;
      if (C.dansDefilement(el)) continue;
      const cs = getComputedStyle(el); if (cs.position === 'fixed' || cs.visibility === 'hidden' || cs.display === 'none') continue;
      let clip = false; for (let a = el.parentElement; a && a !== document.documentElement; a = a.parentElement) { const c = getComputedStyle(a); if (c.overflowX !== 'visible' && a.getBoundingClientRect().right <= vw + 1) { clip = true; break; } }
      if (clip) continue;
      res.fautifs.push({ sel: C.sel(el), droite: Math.round(r.right) }); if (res.fautifs.length >= 6) break;
    }
  }
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const el = n.parentElement; if (!n.textContent.trim() || !el || el.closest('script,style,noscript,template,title,.kyw-footer')) continue;
    if (!el.getClientRects().length || C.opEff(el) < 0.3 || getComputedStyle(el).visibility === 'hidden' || C.ah(el)) continue;
    const g = document.createRange(); g.selectNodeContents(n);
    for (const r of g.getClientRects()) {
      if (r.width < 2 || r.height < 2) continue;
      if (!((r.left < -2 && r.right > 2) || (r.right > vw + 2 && r.left < vw - 2))) continue;
      { const d0 = C.decoupe(el, { left: -1e6, right: 1e6, top: r.top, bottom: r.bottom }); if (d0.right - d0.left < 3 || d0.bottom - d0.top < 2) break; } // texte masqué (sr-only, conteneur de 1 px)
      if (C.dansDefilement(el) || C.fixe(el) && getComputedStyle(el).position === 'fixed') break;
      const cs = getComputedStyle(el);
      res.horsEcran.push({ t: n.textContent.trim().slice(0, 50), sel: C.sel(el), fs: parseFloat(cs.fontSize), gauche: Math.round(r.left), droite: Math.round(r.right), y: Math.round(r.top + scrollY), nav: !!el.closest('header,nav,[role=banner]') });
      break;
    }
    if (res.horsEcran.length > 30) break;
  }
  for (const a of document.querySelectorAll('header a[href], header button, nav a[href], [role=banner] a[href]')) {
    if (!a.getClientRects().length || C.opEff(a) < 0.3 || getComputedStyle(a).visibility === 'hidden' || a.closest('.kyw-footer')) continue;
    const r = a.getBoundingClientRect(); if (r.width < 2) continue;
    if (r.right <= 0 || r.left >= vw) continue; // panneau fermé hors écran
    const cs = getComputedStyle(a);
    const coupe = r.right > vw + 1 || r.left < -1 || (a.scrollWidth > a.clientWidth + 2 && cs.overflow !== 'visible' && cs.display !== 'inline');
    if (coupe && !C.dansDefilement(a)) res.navHors.push({ t: (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 30), gauche: Math.round(r.left), droite: Math.round(r.right) });
  }
  return res;
};

// ------------------------------------------------------------------ outils côté Node
const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const rgba = (s) => { const m = String(s).match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v.length > 3 ? v[3] : 1]; };
function fondDominant(raw, info, x0, y0, w, h, fg) {
  const W = info.width, H = info.height, ch = info.channels; const seaux = new Map(), tous = new Map(); let n = 0, loin = 0;
  const x1 = Math.max(0, Math.round(x0)), y1 = Math.max(0, Math.round(y0)), x2 = Math.min(W, Math.round(x0 + w)), y2 = Math.min(H, Math.round(y0 + h));
  const pas = Math.max(1, Math.floor(Math.sqrt(((x2 - x1) * (y2 - y1)) / 4000)));
  for (let y = y1; y < y2; y += pas) for (let x = x1; x < x2; x += pas) {
    const i = (y * W + x) * ch; const p = [raw[i], raw[i + 1], raw[i + 2]]; n++;
    const k = ((p[0] >> 3) << 10) | ((p[1] >> 3) << 5) | (p[2] >> 3);
    const add = (m) => { const s = m.get(k) || [0, 0, 0, 0]; s[0]++; s[1] += p[0]; s[2] += p[1]; s[3] += p[2]; m.set(k, s); };
    add(tous);
    if (Math.hypot(p[0] - fg[0], p[1] - fg[1], p[2] - fg[2]) > 60) { loin++; add(seaux); }
  }
  if (!n) return null;
  const src = loin >= n * 0.15 ? seaux : tous; const tot = loin >= n * 0.15 ? loin : n;
  let best = null; for (const s of src.values()) if (!best || s[0] > best[0]) best = s;
  if (!best) return null;
  return { c: [best[1] / best[0], best[2] / best[0], best[3] / best[0]], part: best[0] / tot };
}
async function pool(taches, n) { const res = []; let i = 0; await Promise.all(Array.from({ length: Math.min(n, taches.length) }, async () => { while (i < taches.length) { const k = i++; res[k] = await taches[k](); } })); return res; }

// ------------------------------------------------------------------ contrôle d'une page
const parPage = {};
const sharp = (await import('sharp')).default;
const serveur = await assurerServeur(port);
const browser = await lancerNavigateur();

async function ouvrir(W, H, mobile, reduit = false) {
  const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, locale: 'fr-BE', reducedMotion: reduit ? 'reduce' : 'no-preference' });
  await ctx.route('**/*', (rt) => (/^(https?:\/\/(127\.0\.0\.1|localhost)[:/]|data:|blob:)/.test(rt.request().url()) ? rt.continue() : rt.abort()));
  const page = await ctx.newPage();
  const reseau = [];
  page.on('response', (resp) => { const t = resp.request().resourceType(); if (!/^https?:\/\/(127\.0\.0\.1|localhost)/.test(resp.url())) return; reseau.push(resp.body().then((b) => ({ url: resp.url(), type: t, octets: b.length, gsap: t === 'script' && b.includes('GreenSockGlobals'), lenis: t === 'script' && b.includes('lenisVersion'), hash: t === 'font' ? crypto.createHash('md5').update(b).digest('hex') : null })).catch(() => null)); });
  return { ctx, page, reseau };
}
const poidsDe = async (reseau) => { const l = (await Promise.all(reseau)).filter(Boolean); const vu = new Set(); const u = l.filter((x) => (vu.has(x.url) ? false : vu.add(x.url))); const texte = (x) => ['script', 'stylesheet', 'document'].includes(x.type); return { liste: u, brut: u.reduce((s, x) => s + x.octets, 0), estime: u.reduce((s, x) => s + (texte(x) ? x.octets * 0.35 : x.octets), 0) }; };

async function controlerTextes(page, r, W) {
  const tx = await page.evaluate(() => window.__cg.textes());
  const hors = (x) => x.zone !== 'kyw';
  const petits = tx.filter((x) => hors(x) && x.fs < 12 && x.t.trim().length > 2 && x.op >= 0.3);
  if (petits.length) ajoute('FAIL', 'texte-trop-petit', r.route, W, `${petits.length} textes sous 12 px (min ${Math.min(...petits.map((x) => x.fs))} px)`, ex(petits.map((x) => `${x.fs}px « ${x.t.trim()} »`)));
  const p13 = tx.filter((x) => hors(x) && x.fs >= 12 && x.fs < 13 && x.t.trim().length > 2 && x.op >= 0.3);
  if (p13.length > 10) ajoute('WARN', 'texte-petit-13', r.route, W, `${p13.length} textes entre 12 et 13 px`, ex(p13.map((x) => `« ${x.t.trim()} »`), 3));
  const serres = tx.filter((x) => hors(x) && x.fs < 24 && x.ls / x.fs < -0.0205 && x.t.trim().length > 3);
  const logo = (x) => x.zone === 'header' || (/^\S{2,14}$/.test(x.t.trim()) && x.zone !== 'main'); // logo-mot (en-tête, mot seul hors contenu) : WARN
  const serresL = serres.filter(logo), serresC = serres.filter((x) => !logo(x));
  if (serresC.length) ajoute('FAIL', 'interlettrage-negatif', r.route, W, `${serresC.length} textes sous 24 px avec letter-spacing < −0,02 em`, ex(serresC.map((x) => `${x.fs}px ${(x.ls / x.fs).toFixed(3)}em « ${x.t.trim()} »`)));
  if (serresL.length) ajoute('WARN', 'interlettrage-negatif', r.route, W, `${serresL.length} textes d'en-tête (logo ?) sous 24 px avec letter-spacing < −0,02 em`, ex(serresL.map((x) => `${x.fs}px ${(x.ls / x.fs).toFixed(3)}em « ${x.t.trim()} »`), 2));
  // chevauchements de boîtes de texte (G07)
  const lignes = [];
  for (const x of tx) { if (!hors(x) || x.ah || x.fixe || x.op < 0.6 || x.fs >= 48 || x.defile || x.clip) continue; for (const l of x.lignes) if (l[4]) lignes.push({ i: x.i, t: x.t.trim(), fs: x.fs, op: x.op, x: l[0], y: l[1], w: l[2], h: l[3] }); }
  lignes.sort((a, b) => a.y - b.y);
  const chev = []; const vus = new Set();
  for (let a = 0; a < lignes.length; a++) {
    const A = lignes[a];
    for (let b = a + 1; b < lignes.length && lignes[b].y < A.y + A.h; b++) {
      const B = lignes[b]; if (A.i === B.i) continue;
      const ix = Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x), iy = Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y);
      if (ix <= 4 || iy <= 4) continue;
      const part = (ix * iy) / Math.min(A.w * A.h, B.w * B.h); if (part < 0.3 || iy < 0.35 * Math.min(A.h, B.h)) continue;
      const k = A.i < B.i ? `${A.i}-${B.i}` : `${B.i}-${A.i}`; if (vus.has(k)) continue; vus.add(k);
      chev.push({ fort: A.op >= 0.9 && B.op >= 0.9 && A.fs < 40 && B.fs < 40, txt: `« ${A.t.slice(0, 40)} » × « ${B.t.slice(0, 40)} » à y=${A.y} (${Math.round(ix)}×${Math.round(iy)} px)` });
    }
  }
  const forts = chev.filter((c) => c.fort), faibles = chev.filter((c) => !c.fort);
  if (forts.length) ajoute('FAIL', 'chevauchement-texte', r.route, W, `${forts.length} paires de textes qui se recouvrent`, ex(forts.map((c) => c.txt), 5));
  if (faibles.length) ajoute('WARN', 'chevauchement-texte', r.route, W, `${faibles.length} recouvrements partiels (texte translucide ou > 40 px)`, ex(faibles.map((c) => c.txt), 3));
  // textes collants : la superposition n'apparaît qu'en défilant (colonne sticky qui glisse sur le bloc suivant)
  if (tx.some((x) => x.collant)) {
    const H = page.viewportSize().height, total = await hauteurDoc(page), vus2 = new Set();
    let pos = []; for (let y = 0; y < total; y += Math.round(H * 0.4)) pos.push(y);
    if (pos.length > 24) pos = Array.from({ length: 24 }, (_, k) => pos[Math.round((k * (pos.length - 1)) / 23)]);
    for (const y of pos) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(90); for (const c of await page.evaluate(() => window.__cg.chevCollants())) vus2.add(c.replace(/ à y=\d+/, '')); }
    await defiler(page, 0);
    if (vus2.size) ajoute('FAIL', 'chevauchement-texte', r.route, W, `${vus2.size} textes d'une colonne collante passent sur d'autres textes au défilement`, ex([...vus2], 5));
  }
  return tx;
}

async function controlerContraste(page, r, W, H, tx) {
  const cand = new Map();
  for (const x of tx) { if (x.zone === 'kyw' || x.ah || x.op < 0.9 || x.fs > 40 || x.clip || x.blend !== 'normal' || x.svg || x.t.trim().length < 2 || x.defile) continue; if (!cand.has(x.i)) cand.set(x.i, x); }
  if (!cand.size) return;
  const total = await hauteurDoc(page); let positions = []; for (let y = 0; y < total; y += H) positions.push(y);
  if (positions.length > 14) positions = Array.from({ length: 14 }, (_, k) => positions[Math.round((k * (positions.length - 1)) / 13)]);
  const faits = new Set(), mauvais = [], douteux = [];
  for (const y of positions) {
    await defiler(page, y); await page.waitForTimeout(260);
    const ids = [...cand.keys()].filter((k) => !faits.has(k));
    if (!ids.length) break;
    const boites = await page.evaluate((ids) => {
      const out = [];
      for (const k of ids) {
        const el = document.querySelector(`[data-cg="${k}"]`); if (!el) continue;
        const rects = []; for (const n of el.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { const g = document.createRange(); g.selectNodeContents(n); for (const q of g.getClientRects()) if (q.width > 2 && q.height > 2) rects.push(q); }
        if (!rects.length) continue;
        const q = rects[0]; if (q.top < 0 || q.bottom > innerHeight || q.left < 0 || q.right > innerWidth) continue;
        const top = document.elementFromPoint(Math.min(innerWidth - 1, q.left + Math.min(q.width / 2, 20)), q.top + q.height / 2);
        if (!top || !(top === el || el.contains(top) || top.contains(el))) continue;
        out.push({ k, x: q.left, y: q.top, w: Math.min(q.width, 600), h: q.height, color: getComputedStyle(el).color });
      }
      return out;
    }, ids);
    if (!boites.length) continue;
    const png = await page.screenshot({ type: 'png' });
    const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    for (const b of boites) {
      faits.add(b.k); const x = cand.get(b.k); const c = rgba(b.color); if (!c) continue;
      const fond = fondDominant(data, info, b.x, b.y, b.w, b.h, c); if (!fond) continue;
      const a = c[3] * x.op; const fg = [0, 1, 2].map((j) => c[j] * a + fond.c[j] * (1 - a));
      const rr = ratio(fg, fond.c); R.mesures.contrastes_mesures++;
      const grand = x.fs >= 24 || (x.fs >= 18.66 && Number(x.fw) >= 700); const seuil = grand ? 3 : 4.5;
      if (rr < seuil) (fond.part >= 0.5 ? mauvais : douteux).push({ rr, txt: `${rr.toFixed(2)}:1 (seuil ${seuil}) ${x.fs}px « ${x.t.trim().slice(0, 40)} » ${b.color} sur rgb(${fond.c.map(Math.round).join(',')})` });
    }
  }
  await defiler(page, 0);
  mauvais.sort((a, b) => a.rr - b.rr); douteux.sort((a, b) => a.rr - b.rr);
  if (mauvais.length) ajoute('FAIL', 'contraste', r.route, W, `${mauvais.length} textes sous le seuil AA sur fond uni (pixels de la capture)`, ex(mauvais.map((m) => m.txt), 5));
  if (douteux.length) ajoute('WARN', 'contraste', r.route, W, `${douteux.length} textes sous le seuil sur fond non uni (photo, dégradé)`, ex(douteux.map((m) => m.txt), 3));
}

async function controlerDivers(page, r, W) {
  const d = await page.evaluate(SONDE_DIVERS);
  const coupes = await page.evaluate(SONDE_MOTS).catch(() => []);
  if (coupes.length) ajoute('WARN', 'mot-coupe', r.route, W, `${coupes.length} mots coupés en plein mot sur deux lignes (overflow-wrap: normal sur les titres et le texte courant)`, ex(coupes, 3));
  const accueil = r.route === '/';
  if (W === 1440) {
    for (const x of d.deuxPoints) ajoute(x.suite === 'aucune' ? 'FAIL' : 'WARN', 'deux-points-sans-suite', r.route, W, x.suite === 'aucune' ? 'phrase visible terminée par « : » sans rien après' : 'phrase terminée par « : » suivie d\'un titre', `${x.t} [${x.sel}]`);
    if (d.capitalize.length) ajoute('FAIL', 'typo-capitalize', r.route, W, `${d.capitalize.length} éléments en text-transform: capitalize`, ex(d.capitalize, 3));
  }
  if (d.substituts.length) ajoute('FAIL', 'substitut-visible', r.route, W, `${d.substituts.length} cases d'image remplies par des initiales`, ex(d.substituts.map((s) => `« ${s.t} » dans ${s.w}×${s.h} [${s.sel}]`)));
  if (d.grandesLettres.length && W === 1440) ajoute('WARN', 'substitut-visible', r.route, W, `${d.grandesLettres.length} lettres isolées en très grand corps (initiale à la place d'un portrait ?)`, ex(d.grandesLettres.map((s) => `« ${s.t} » ${s.fs}px [${s.sel}]`)));
  const minus = d.cibles.filter((c) => c.w < 24 && c.h < 24), etroites = d.cibles.filter((c) => !(c.w < 24 && c.h < 24));
  if (minus.length) ajoute('FAIL', 'cible-trop-petite', r.route, W, `${minus.length} cibles de moins de 24 × 24 px`, ex(minus.map((c) => `${c.w}×${c.h} « ${c.t} » [${c.sel}]`)));
  if (etroites.length) ajoute('WARN', 'cible-trop-petite', r.route, W, `${etroites.length} cibles avec une dimension sous 24 px`, ex(etroites.map((c) => `${c.w}×${c.h} « ${c.t} »`), 3));
  const vis = d.h1.filter((h) => h.vis);
  if (accueil) {
    if (!vis.length) ajoute('FAIL', 'h1-accueil', r.route, W, d.h1.length ? 'h1 présent mais invisible (masqué, rogné ou hors écran)' : 'aucun h1', ex(d.h1.map((h) => h.t)));
    else {
      const h = vis.sort((a, b) => b.fs - a.fs)[0];
      if (h.fs < 28) ajoute('FAIL', 'h1-accueil', r.route, W, `h1 visible en ${h.fs} px (28 px au moins)`, h.t);
      else if (d.plusGrand && h.fs < 0.8 * d.plusGrand) ajoute('WARN', 'h1-accueil', r.route, W, `h1 en ${h.fs} px, moins de 80 % du plus grand texte du premier écran (${d.plusGrand} px)`, h.t);
      if (fiche && W === 1440) { const t = norm(h.t); if (!motsMetier.some((m) => t.includes(m)) && ![...villes].some((v) => t.includes(v))) ajoute('WARN', 'h1-metier-ville', r.route, W, 'le h1 ne contient ni le métier ni la ville', h.t); }
    }
  } else if (W === 1440 && r.route !== '404.html') {
    if (!vis.length) ajoute('WARN', 'h1-page', r.route, W, 'aucun h1 visible', null);
    else if (vis.length > 1) ajoute('WARN', 'h1-page', r.route, W, `${vis.length} h1 visibles`, ex(vis.map((h) => h.t), 3));
  }
}

const controlerTel = (page) => page.evaluate(() => [...document.querySelectorAll('a[href^="tel:"]')].some((a) => { const q = a.getBoundingClientRect(); if (q.width < 2 || q.height < 2 || q.top > 160 || q.bottom < 0 || q.left < 0 || q.right > innerWidth) return false; if (window.__cg.opEff(a) < 0.3 || getComputedStyle(a).visibility === 'hidden') return false; const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return !!t && (t === a || a.contains(t) || t.contains(a)); }));

async function controlerPiedKyw(page, r, W) {
  await page.evaluate(() => { window.scrollTo(0, document.documentElement.scrollHeight); });
  await page.waitForTimeout(400);
  await page.evaluate(() => { const f = document.querySelector('.kyw-footer'); if (f) { const q = f.getBoundingClientRect(); if (q.bottom > innerHeight || q.top < 0) f.scrollIntoView({ block: 'end' }); } });
  await page.waitForTimeout(500);
  const res = await page.evaluate(() => {
    const f = document.querySelector('.kyw-footer'); if (!f) return { absent: true };
    const out = [];
    for (const c of [f.querySelector('.kyw-footer__logo'), f.querySelector('.kyw-footer__note')].filter(Boolean)) {
      const q = c.getBoundingClientRect(); if (q.width < 2 || q.height < 2) { out.push({ c: c.className, etat: 'taille nulle' }); continue; }
      const pts = [[0.5, 0.5], [0.2, 0.5], [0.8, 0.5]].map(([a, b]) => [q.left + q.width * a, q.top + q.height * b]).filter(([x, y]) => x >= 0 && y >= 0 && x < innerWidth && y < innerHeight);
      if (!pts.length) { out.push({ c: c.className, etat: `hors fenêtre (y=${Math.round(q.top)})` }); continue; }
      const couv = pts.map(([x, y]) => document.elementFromPoint(x, y)).filter((t) => !(t && f.contains(t)));
      if (couv.length) { const t = couv[0]; out.push({ c: c.className, etat: `couvert par ${t ? t.tagName.toLowerCase() + (typeof t.className === 'string' && t.className ? '.' + t.className.split(' ')[0] : '') + (t.id ? '#' + t.id : '') : 'rien'}` }); continue; }
      if (window.__cg.opEff(c) < 0.5) out.push({ c: c.className, etat: `opacité ${window.__cg.opEff(c).toFixed(2)}` });
    }
    return { out };
  });
  if (res.absent) return;
  if (res.out.length) { ajoute('FAIL', 'pied-kyw-masque', r.route, W, 'pied KYW non visible en bas de page (elementFromPoint)', res.out.map((o) => `${o.c} : ${o.etat}`)); return; }
  // calque sans pointer-events posé par-dessus (fond fixe…) : invisible pour elementFromPoint, visible sur les pixels.
  // Capture de la zone, puis même capture avec le pied KYW passé au premier plan : une différence nette = pied recouvert.
  const zoneK = await page.evaluate(() => { const f = document.querySelector('.kyw-footer'); const q = f.getBoundingClientRect(); const top = Math.max(0, q.top), bas = Math.min(innerHeight, q.bottom); return bas - top > 4 ? { x: Math.max(0, q.left), y: top, width: Math.min(innerWidth, q.right) - Math.max(0, q.left), height: bas - top } : null; });
  if (!zoneK || zoneK.width < 4) return;
  const a1 = await page.screenshot({ clip: zoneK });
  await page.evaluate(() => { const f = document.querySelector('.kyw-footer'); f.dataset.cgStyle = f.getAttribute('style') || ''; if (getComputedStyle(f).position === 'static') f.style.position = 'relative'; f.style.zIndex = '2147483647'; });
  await page.waitForTimeout(150);
  const a2 = await page.screenshot({ clip: zoneK });
  await page.evaluate(() => { const f = document.querySelector('.kyw-footer'); f.setAttribute('style', f.dataset.cgStyle); });
  const [p1, p2] = await Promise.all([a1, a2].map((b) => sharp(b).removeAlpha().raw().toBuffer()));
  let diff = 0; for (let i = 0; i < Math.min(p1.length, p2.length); i++) diff += Math.abs(p1[i] - p2[i]);
  const moy = diff / Math.max(1, Math.min(p1.length, p2.length));
  if (moy > 6) ajoute('FAIL', 'pied-kyw-masque', r.route, W, `pied KYW recouvert par un calque (différence moyenne ${moy.toFixed(1)} entre le rendu et le pied mis au premier plan)`, null);
}

async function controlerImages(page, r, W, reseau) {
  const ims = await page.evaluate(() => [...document.querySelectorAll('img')].filter((im) => im.complete && im.naturalWidth > 0 && im.getClientRects().length && window.__cg.opEff(im) > 0.05 && !im.closest('.kyw-footer')).map((im) => { const q = im.getBoundingClientRect(); return { src: im.currentSrc || im.src, nw: im.naturalWidth, nh: im.naturalHeight, w: q.width, h: q.height, fit: getComputedStyle(im).objectFit, srcset: !!im.getAttribute('srcset') || !!im.closest('picture') }; }).filter((x) => x.w >= 60 && x.h >= 20 && !/\.svg(\?|$)/.test(x.src)));
  const tailles = Object.fromEntries((await poidsDe(reseau)).liste.map((x) => [x.url, x.octets]));
  const lourds = [], legers = [];
  for (const im of ims) {
    const ech = im.fit === 'cover' ? Math.max(im.w / im.nw, im.h / im.nh) : im.fit === 'contain' || im.fit === 'scale-down' ? Math.min(im.w / im.nw, im.h / im.nh) : im.w / im.nw;
    const rr = 1 / ech; if (rr <= 2) continue;
    const ko = Math.round((tailles[im.src] || 0) / 1024);
    const txt = `${decodeURIComponent(im.src.split('/').pop()).slice(0, 40)} ${im.nw}px pour ${Math.round(im.w)}px (×${rr.toFixed(1)}, ${ko} Ko${im.srcset ? ', srcset' : ', sans srcset'})`;
    (rr > 3 && ko > 80 ? lourds : legers).push(txt);
  }
  if (lourds.length) ajoute('FAIL', 'image-surdimensionnee', r.route, W, `${lourds.length} images servies plus de 3 fois plus larges qu'affichées (> 80 Ko)`, ex(lourds));
  if (legers.length) ajoute('WARN', 'image-surdimensionnee', r.route, W, `${legers.length} images au ratio servi/affiché > 2`, ex(legers, 3));
}

async function controlerFormulaire(page, r, W, url) {
  const marquer = () => page.evaluate(() => {
    const forms = [...document.querySelectorAll('form')].filter((f) => f.getClientRects().length && [...f.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]),select,textarea')].filter((c) => c.getClientRects().length).length >= 2 && !f.querySelector('input[type=search]'));
    if (!forms.length) return null;
    const n = (f) => f.querySelectorAll('input:not([type=hidden]),select,textarea').length + (f.querySelector('button[type=submit],input[type=submit]') ? 100 : 0);
    const f = forms.sort((a, b) => n(b) - n(a))[0]; document.querySelectorAll('[data-cg-form]').forEach((x) => delete x.dataset.cgForm); f.dataset.cgForm = '1';
    return { action: f.getAttribute('action') || '', novalidate: f.noValidate, champs: f.querySelectorAll('input:not([type=hidden]),select,textarea').length, fichier: !!f.querySelector('input[type=file]'), requis: f.querySelectorAll('[required]').length };
  });
  const info = await marquer();
  if (!info) return null;
  if (info.fichier) ajoute('WARN', 'formulaire-champ-fichier', r.route, W, 'champ fichier : impossible à transmettre par e-mail ou sans serveur', null);
  const soumettre = async () => {
    const ok = await page.evaluate(() => {
      const f = document.querySelector('[data-cg-form]'); if (!f) return false;
      const vis = (b) => b.getClientRects().length && getComputedStyle(b).visibility !== 'hidden' && window.__cg.opEff(b) > 0.3;
      const boutons = [...f.querySelectorAll('button,input[type=submit]')].filter(vis);
      const b = boutons.find((x) => x.type === 'submit' || !x.getAttribute('type')) || boutons.find((x) => /suivant|continuer|étape|envoyer|valider|prépar|demander|réserver/i.test(x.innerText || x.value || ''));
      if (b) { b.scrollIntoView({ block: 'center' }); b.click(); return true; }
      if (f.requestSubmit) { f.requestSubmit(); return true; } return false;
    }).catch(() => false);
    await page.waitForTimeout(900); return ok;
  };
  const etat = () => page.evaluate(() => { const f = document.querySelector('[data-cg-form]'); return { url: location.href, texte: (document.body.innerText || '').split('\n').map((l) => l.trim()).filter(Boolean), invalides: f ? f.querySelectorAll('[aria-invalid="true"]').length : 0, natifs: f ? f.querySelectorAll(':invalid').length : 0, alerte: [...document.querySelectorAll('[role=alert],[aria-live]')].map((e) => (e.innerText || '').trim()).filter(Boolean).join(' | ').slice(0, 160) }; }).catch(() => ({ url: 'erreur', texte: [], invalides: 0, natifs: 0, alerte: '' }));
  // 1. envoi vide
  const avant = await etat();
  if (!(await soumettre())) { ajoute('WARN', 'formulaire', r.route, W, 'aucun bouton d\'envoi trouvé', null); return info; }
  const apres = await etat();
  const nouveaux = apres.texte.filter((l) => !avant.texte.includes(l));
  if (apres.url !== avant.url) ajoute('FAIL', 'formulaire-envoi-vide', r.route, W, `l'envoi vide est accepté (navigation vers ${apres.url.replace(/^https?:\/\/[^/]+/, '')})`, null);
  else if (apres.invalides || nouveaux.length || apres.alerte) { /* messages d'erreur visibles */ }
  else if (apres.natifs && !info.novalidate) ajoute('WARN', 'formulaire-envoi-vide', r.route, W, 'seule la validation native du navigateur répond (pas de message en français sous les champs)', null);
  else ajoute('FAIL', 'formulaire-envoi-vide', r.route, W, 'envoi vide : aucun message d\'erreur visible', null);
  // 2. envoi rempli
  await preparerPage(page, url, { revele: false, attente: 700 }); await installer(page); await marquer();
  const jour = new Date(Date.now() + 15 * 864e5); while ([0, 6].includes(jour.getDay())) jour.setDate(jour.getDate() + 1);
  const groupes = new Set();
  const remplir = async () => {
    const champs = await page.evaluate(() => { const f = document.querySelector('[data-cg-form]'); if (!f) return []; return [...f.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]):not([type=file]),select,textarea')].map((c, k) => { c.dataset.cgChamp = String(k); return { k, tag: c.tagName.toLowerCase(), type: (c.type || '').toLowerCase(), nom: `${c.name} ${c.id} ${c.getAttribute('autocomplete') || ''} ${c.placeholder || ''} ${(c.labels && c.labels[0] && c.labels[0].innerText) || ''}`.toLowerCase(), requis: c.required, min: c.min, groupe: c.name, plein: c.type === 'radio' || c.type === 'checkbox' ? false : !!c.value && c.tagName !== 'SELECT', vis: !!c.getClientRects().length && getComputedStyle(c).visibility !== 'hidden' && window.__cg.opEff(c.closest('label') || c) > 0.05 }; }); });
    for (const c of champs) {
      const s = `[data-cg-champ="${c.k}"]`;
      if (c.plein) continue;
      try {
        if (c.type === 'radio') { if (groupes.has(c.groupe)) continue; groupes.add(c.groupe); await page.evaluate((s) => { const e = document.querySelector(s); if (!e.checked) e.click(); }, s); continue; }
        if (c.type === 'checkbox') { if (c.requis || /rgpd|consent|accept|accord/.test(c.nom)) await page.evaluate((s) => { const e = document.querySelector(s); if (!e.checked) e.click(); }, s); else if (!groupes.has('cb:' + c.groupe)) { groupes.add('cb:' + c.groupe); await page.evaluate((s) => { const e = document.querySelector(s); if (!e.checked) e.click(); }, s); } continue; }
        if (c.tag === 'select') { await page.evaluate((s) => { const e = document.querySelector(s); if (e.value) return; const o = [...e.options].find((o) => o.value && !o.disabled); if (o) { e.value = o.value; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); } }, s); continue; }
        let v = 'Test de contrôle';
        if (c.type === 'email' || /mail/.test(c.nom)) v = 'claire.dumont@test.be';
        else if (c.type === 'tel' || /t[ée]l[ée]phone|phone|gsm|portable/.test(c.nom)) v = '0470 12 34 56';
        else if (c.type === 'number') v = String(Math.max(2, Number(c.min) || 0));
        else if (c.type === 'date') v = jour.toISOString().slice(0, 10);
        else if (c.type === 'time') v = '12:30';
        else if (c.type === 'url') v = 'https://test.be';
        else if (/code.?postal|postal|\bcp\b/.test(c.nom)) v = '5000';
        else if (/commune|ville|localit|lieu/.test(c.nom)) v = 'Namur';
        else if (/surface|m²/.test(c.nom)) v = '120';
        else if (/nom|name/.test(c.nom)) v = 'Claire Dumont';
        else if (c.tag === 'textarea') v = 'Premier contact pour un projet, merci de me rappeler.';
        if (!c.vis) { await page.evaluate(({ s, v }) => { const e = document.querySelector(s); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, { s, v }); continue; }
        await page.locator(s).fill(v, { timeout: 1500 });
      } catch {}
    }
  };
  let externe = null; const surReq = (req) => { if (req.isNavigationRequest() && !/^https?:\/\/(127\.0\.0\.1|localhost)/.test(req.url())) externe = req.url(); };
  const surPage = (p) => { externe = externe || p.url() || 'nouvel onglet'; };
  page.on('request', surReq); page.context().on('page', surPage);
  const SUCCES = /\bmerci\b|bien (été )?(envoy|reçu|transmis|enregistr)|(demande|message|réservation|e-mail)s? (a été|est|sont) (bien )?(envoy|transmis|enregistr|prêt|préparé|reçu)|nous vous (recontact|répond|rappel)/i;
  const av2 = await etat(); let ap2 = av2, succes = false, nouv2 = '', etapes = 0;
  for (; etapes < 4 && !succes; etapes++) {
    const ref = await etat();
    await remplir(); await soumettre(); await page.waitForTimeout(400);
    ap2 = await etat();
    nouv2 = ap2.texte.filter((l) => !av2.texte.includes(l)).join(' ');
    const navigue = ap2.url.split('#')[0] !== av2.url.split('#')[0];
    succes = (navigue && /merci|confirm|succes|envoy|recu|bien-recu/i.test(ap2.url)) || (!navigue && SUCCES.test(nouv2 + ' ' + ap2.alerte));
    if (navigue && !succes) { nouv2 = `navigation vers ${ap2.url.replace(/^https?:\/\/[^/]+/, '')} : ` + nouv2; break; }
    if (ap2.invalides || ap2.texte.join('\n') === ref.texte.join('\n') || externe) break;
  }
  page.off('request', surReq); page.context().off('page', surPage);
  (R.mesures.formulaires ||= []).push({ page: r.route, etapes, succes, externe: externe ? String(externe).slice(0, 60) : null, nouveau_texte: nouv2.slice(0, 160) });
  if (ap2.invalides) ajoute('WARN', 'formulaire-envoi-rempli', r.route, W, `${ap2.invalides} champs encore invalides après un remplissage type (vérifier le motif attendu)`, null);
  else if (externe && !succes && /^mailto:/i.test(String(externe))) ajoute('FAIL', 'formulaire-envoi-rempli', r.route, W, 'l\'envoi rempli ouvre la messagerie (mailto:) sans écran de succès', String(externe).slice(0, 60));
  else if (externe && !succes) ajoute('WARN', 'formulaire-envoi-rempli', r.route, W, `l'envoi rempli ouvre un outil externe sans écran de succès (${String(externe).slice(0, 60)})`, null);
  else if (!succes) ajoute('FAIL', 'formulaire-envoi-rempli', r.route, W, `aucun écran de succès visible après un envoi rempli (${etapes} étape(s))${/^mailto:/i.test(info.action) ? ' (action mailto:)' : ''}`, nouv2.slice(0, 120) || null);
  return info;
}

const VISIBLE_DANS_FENETRE = `(e) => { const q = e.getBoundingClientRect(); return e.getClientRects().length && q.width > 2 && q.height > 2 && q.right > 0 && q.left < innerWidth && q.bottom > 0 && q.top < innerHeight && window.__cg.opEff(e) > 0.3 && getComputedStyle(e).visibility !== 'hidden'; }`;
async function controlerMenu(page, r, W) {
  const avant = await page.evaluate(`(() => { const vis = ${VISIBLE_DANS_FENETRE};
    const liens = [...document.querySelectorAll('a[href]')].filter(vis).length;
    const btn = [...document.querySelectorAll('button,[role=button],a[aria-controls],a[aria-expanded],summary')].find((b) => { const q = b.getBoundingClientRect(); if (!vis(b) || q.top > 140) return false; const t = (b.innerText || '') + ' ' + (b.getAttribute('aria-label') || '') + ' ' + (typeof b.className === 'string' ? b.className : ''); return b.hasAttribute('aria-expanded') || b.hasAttribute('aria-controls') || /menu|navigation|burger/i.test(t); });
    if (btn) btn.dataset.cgMenu = '1';
    return { liens, bouton: btn ? (btn.innerText || btn.getAttribute('aria-label') || btn.tagName).trim().slice(0, 30) : null, expanded: btn ? btn.getAttribute('aria-expanded') : null }; })()`);
  if (!avant.bouton) return { bouton: null };
  const compter = () => page.evaluate(`(() => { const vis = ${VISIBLE_DANS_FENETRE}; const b = document.querySelector('[data-cg-menu]'); return { liens: [...document.querySelectorAll('a[href]')].filter(vis).length, expanded: b ? b.getAttribute('aria-expanded') : null }; })()`);
  await page.locator('[data-cg-menu]').first().click({ timeout: 2000, force: true }).catch(() => {});
  await page.waitForTimeout(700);
  const ouvert = await compter();
  if (ouvert.liens < avant.liens + 2 && ouvert.expanded !== 'true') { ajoute('FAIL', 'menu-mobile', r.route, W, `le bouton « ${avant.bouton} » n'ouvre pas de panneau de liens visible`, `${avant.liens} → ${ouvert.liens} liens visibles`); return avant; }
  if (avant.expanded === null) ajoute('WARN', 'menu-mobile', r.route, W, `bouton « ${avant.bouton} » sans aria-expanded`, null);
  await page.keyboard.press('Escape'); await page.waitForTimeout(600);
  const ferme = await compter();
  if (ferme.liens > avant.liens + 1 && ferme.expanded !== 'false') ajoute('FAIL', 'menu-mobile', r.route, W, 'Échap ne ferme pas le menu', `${ouvert.liens} liens visibles après Échap (${avant.liens} avant ouverture)`);
  return avant;
}

async function controlerFixes(page, r, W, H) {
  const total = await hauteurDoc(page); await defiler(page, Math.round(Math.max(0, total - H) * 0.4)); await page.waitForTimeout(400);
  const f = await page.evaluate(() => {
    const vh = innerHeight, vw = innerWidth, segs = [], noms = [];
    for (const el of document.body.querySelectorAll('*')) {
      const cs = getComputedStyle(el); if (cs.position !== 'fixed' && cs.position !== 'sticky') continue;
      if (!el.getClientRects().length || cs.visibility === 'hidden' || window.__cg.opEff(el) < 0.3) continue;
      const q = el.getBoundingClientRect(); if (q.width < vw * 0.5 || q.height >= vh * 0.6 || q.height < 4 || q.bottom <= 0 || q.top >= vh) continue;
      if (cs.position === 'sticky' && !(q.top <= 1 || q.bottom >= vh - 1)) continue;
      if (!(el.innerText || '').trim() && !el.querySelector('a,button,img,svg')) continue;
      segs.push([Math.max(0, q.top), Math.min(vh, q.bottom)]); noms.push(window.__cg.sel(el));
    }
    segs.sort((a, b) => a[0] - b[0]); let tot = 0, cur = null;
    for (const s of segs) { if (!cur || s[0] > cur[1]) { if (cur) tot += cur[1] - cur[0]; cur = [...s]; } else cur[1] = Math.max(cur[1], s[1]); }
    if (cur) tot += cur[1] - cur[0];
    return { part: tot / vh, noms: [...new Set(noms)].slice(0, 4) };
  });
  await defiler(page, 0);
  if (f.part > 0.2) ajoute('FAIL', 'elements-fixes', r.route, W, `éléments fixes ou collants : ${Math.round(f.part * 100)} % de la hauteur d'écran (15 % au plus)`, f.noms);
  else if (f.part > 0.15) ajoute('WARN', 'elements-fixes', r.route, W, `éléments fixes ou collants : ${Math.round(f.part * 100)} % de la hauteur d'écran`, f.noms);
}

async function controlerBords(page, r, W) {
  await page.waitForTimeout(250);
  const total = await hauteurDoc(page); const H = page.viewportSize().height;
  for (let y = 0; y < total; y += Math.round(H * 0.9)) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(70); }
  await defiler(page, 0); await page.waitForTimeout(250);
  const b = await page.evaluate(SONDE_BORDS);
  if (b.scrollWidth > W + 1) ajoute('FAIL', 'debordement-horizontal', r.route, W, `scrollWidth ${b.scrollWidth} pour ${W}`, b.fautifs.map((f) => `${f.sel} (droite ${f.droite})`));
  const texte = b.horsEcran.filter((h) => !h.nav);
  const gros = texte.filter((h) => h.fs >= 64), fins = texte.filter((h) => h.fs < 64);
  if (fins.length) ajoute('FAIL', 'texte-hors-ecran', r.route, W, `${fins.length} textes coupés par le bord de l'écran`, ex(fins.map((h) => `« ${h.t} » ${h.gauche}→${h.droite} y=${h.y} [${h.sel}]`)));
  if (gros.length) ajoute('WARN', 'texte-hors-ecran', r.route, W, `${gros.length} titres de très grand corps coupés par le bord (voulu ?)`, ex(gros.map((h) => `« ${h.t} » ${h.fs}px ${h.gauche}→${h.droite}`), 3));
  const nav = [...b.navHors, ...b.horsEcran.filter((h) => h.nav)];
  if (nav.length) ajoute('FAIL', 'navigation-hors-ecran', r.route, W, `${nav.length} liens d'en-tête coupés ou hors écran`, ex(nav.map((n) => `« ${n.t} » ${n.gauche}→${n.droite}`)));
}

async function controlerEpingles(page, r, W, H) {
  for (const p of await page.evaluate(SONDE_EPINGLES)) {
    const vh = Math.round((p.course / H) * 100);
    R.mesures.epingles.push({ page: r.route, largeur: W, sel: p.sel, course_vh: vh });
    if (vh > 250) ajoute('FAIL', 'epinglage-trop-long', r.route, W, `section épinglée sur ${vh} vh (150 vh au plus, 250 vh si le contenu change tous les 50 vh)`, p.sel);
    else if (vh > 150) ajoute('WARN', 'epinglage-trop-long', r.route, W, `section épinglée sur ${vh} vh (150 vh au plus sauf contenu qui change tous les 50 vh)`, p.sel);
  }
}

// règles v3 (retours de Benito sur entreprise-generale-v2, R1, R2, R9) : WARN, sauf le téléphone coupé (FAIL)
async function controlerV3(page, r, W, H) {
  await defiler(page, 0); await page.waitForTimeout(350);
  const v = await page.evaluate(({ accueil, W, H }) => {
    const C = window.__cg;
    const vis = (e) => { const q = e.getBoundingClientRect(); return e.getClientRects().length && q.width > 1 && q.height > 1 && C.opEff(e) > 0.1 && getComputedStyle(e).visibility !== 'hidden' && !C.ah(e); };
    const dansEcran = (q) => q.bottom > 0 && q.top < H && q.right > 0 && q.left < W;
    const mention = (e) => !!e.closest('.kyw-footer, footer, .sr-only, .visually-hidden, [data-mention], small');
    const res = { telCoupes: [], h1: 0, images: [], niveaux: [], petits: [], numeros: [], compteurs: [], navServices: null };
    // R9 : un numéro ne se coupe jamais (hauteur du texte chiffré > 1,6 × hauteur de ligne)
    for (const a of document.querySelectorAll('a[href^="tel:"]')) {
      if (!vis(a)) continue;
      const w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT); let n; let top = Infinity; let bas = -Infinity; let lh = 0; let txt = '';
      while ((n = w.nextNode())) {
        if ((n.textContent.match(/\d/g) || []).length < 2 || !n.parentElement || !vis(n.parentElement)) continue;
        const cs = getComputedStyle(n.parentElement); const fs = parseFloat(cs.fontSize); lh = Math.max(lh, cs.lineHeight === 'normal' ? fs * 1.2 : parseFloat(cs.lineHeight));
        const rg = document.createRange(); rg.selectNodeContents(n);
        for (const q of rg.getClientRects()) if (q.width > 1 && q.height > 1) { top = Math.min(top, q.top); bas = Math.max(bas, q.bottom); }
        txt += n.textContent;
      }
      if (lh && bas - top > 1.6 * lh) res.telCoupes.push({ t: txt.replace(/\s+/g, ' ').trim().slice(0, 30), h: Math.round(bas - top), lh: Math.round(lh), sel: C.sel(a) });
    }
    res.h1 = [...document.querySelectorAll('h1')].filter((e) => !C.ah(e)).length;
    // R2 : numéros de carte (« 01 », « 02 »…) et compteurs décoratifs (« 5 types de travaux »)
    const groupes = {};
    for (const e of document.querySelectorAll('main *')) {
      if (e.children.length || e.closest('form, table, ol, time, a[href^="tel:"]') || !vis(e)) continue;
      const t = e.textContent.trim();
      if (/^0[1-9][.)]?$|^\d{1,2}\s?[/—–-]\s?\d{1,2}$/.test(t)) { const g = e.parentElement?.parentElement; const k = g ? C.sel(g) : '?'; (groupes[k] ||= new Set()).add(t); }
      if (t.length <= 40 && /^\d+\s+(types?|métiers?|services?|domaines?|savoir-faire|spécialités|engagements?|familles?|corps de métier|expertises?|prestations?)\b/i.test(t)) res.compteurs.push(t);
    }
    for (const [k, s] of Object.entries(groupes)) if (s.size >= 3) res.numeros.push(`${k} : ${[...s].slice(0, 4).join(', ')}`);
    if (accueil && W >= 1200) {
      // R2 : premier écran à 1440×900 : 3 images au plus, 2 niveaux de titre au plus, aucun texte sous 14 px
      for (const e of document.querySelectorAll('img, video')) { const q = e.getBoundingClientRect(); if (!vis(e) || !dansEcran(q) || mention(e)) continue; const w = Math.min(q.right, W) - Math.max(q.left, 0); const h = Math.min(q.bottom, H) - Math.max(q.top, 0); if (w >= 64 && h >= 64) res.images.push((e.currentSrc || e.src || e.poster || '').split('/').pop().slice(0, 40)); }
      res.niveaux = [...new Set([...document.querySelectorAll('h1, h2, h3, h4, h5, h6')].filter((e) => vis(e) && dansEcran(e.getBoundingClientRect()) && !e.closest('header, nav, footer')).map((e) => e.tagName))];
      const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
      while ((n = w.nextNode())) {
        const t = n.textContent.trim(); const e = n.parentElement; if (t.length < 2 || !e || !vis(e) || mention(e)) continue;
        const rg = document.createRange(); rg.selectNodeContents(n); const q = rg.getBoundingClientRect(); if (!dansEcran(q) || q.width < 2) continue;
        const fs = parseFloat(getComputedStyle(e).fontSize); if (fs < 14) res.petits.push(`${Math.round(fs * 10) / 10} px « ${t.slice(0, 30)} »`);
      }
      // R1 : la navigation nomme les services (ou leur équivalent métier)
      const liens = [...document.querySelectorAll('header a, header button, nav a')].map((a) => a.textContent.trim()).filter(Boolean);
      res.navServices = liens.some((t) => /services?|travaux|métiers?|expertises?|prestations?|savoir-faire|domaines?|offres?|soins|spécialités/i.test(t));
    }
    return res;
  }, { accueil: r.route === '/', W, H });
  for (const t of v.telCoupes) ajoute('FAIL', 'tel-coupe', r.route, W, `numéro « ${t.t} » sur plusieurs lignes (${t.h} px pour une ligne de ${t.lh} px) : white-space: nowrap, groupes accolés`, t.sel);
  if (W !== 1440) return;
  if (v.h1 > 1) ajoute('WARN', 'h1-multiple', r.route, W, `${v.h1} h1 (un seul titre principal par page)`, null);
  if (v.numeros.length) ajoute('WARN', 'numeros-decoratifs', r.route, W, `${v.numeros.length} groupes de cartes numérotées (01, 02…) : retirer les numéros qui n'ordonnent rien`, ex(v.numeros, 3));
  if (v.compteurs.length) ajoute('WARN', 'compteur-decoratif', r.route, W, `compteur affiché en libellé (« N types de… ») : le nom des éléments suffit`, ex(v.compteurs, 3));
  if (r.route !== '/') return;
  R.mesures.premier_ecran = { images: v.images.length, niveaux_titre: v.niveaux, h1: v.h1, textes_sous_14px: v.petits.length, nav_services: v.navServices };
  if (v.images.length > 3) ajoute('WARN', 'premier-ecran-images', '/', 1440, `${v.images.length} images visibles au premier écran à 1440×900 (3 au plus)`, ex(v.images, 6));
  if (v.niveaux.length > 2) ajoute('WARN', 'premier-ecran-titres', '/', 1440, `${v.niveaux.length} niveaux de titre au premier écran (${v.niveaux.join(', ')} ; 2 au plus)`, null);
  if (v.petits.length) ajoute('WARN', 'premier-ecran-petit-texte', '/', 1440, `${v.petits.length} textes sous 14 px au premier écran (hors pied KYW et mentions)`, ex(v.petits, 4));
  if (v.navServices === false) ajoute('WARN', 'nav-sans-services', '/', 1440, 'la navigation ne nomme pas les services (« Services » ou équivalent métier)', null);
}

// règles v4 (retours de Benito sur entreprise-generale-v3, G03, G04, G06, G07, G08, G10) : toutes en WARN.
async function controlerV4(page, r, W, H) {
  await defiler(page, 0); await page.waitForTimeout(250);
  const v = await page.evaluate(async ({ W, H, accueil }) => {
    const C = window.__cg;
    const vis = (e) => { const q = e.getBoundingClientRect(); return e.getClientRects().length && q.width > 1 && q.height > 1 && C.opEff(e) > 0.1 && getComputedStyle(e).visibility !== 'hidden' && !C.ah(e); };
    const fs = (e) => parseFloat(getComputedStyle(e).fontSize);
    const res = { h1: 0, h2: 0, h2t: '', petits: [], creuses: [], agrandies: [], repetees: [], motifs: [], entete: null, longues: [], doubles: [] };
    // G08 : phrase de 40 caractères ou plus écrite dans deux blocs distincts du contenu (ni parent ni enfant l'un de l'autre)
    if (W >= 1200) {
      const porteurs = new Map();
      for (const e of document.querySelectorAll('main :is(p, li, h1, h2, h3, h4, h5, h6, figcaption, dd, dt, blockquote, td)')) {
        if (!vis(e) || e.closest('form, [aria-hidden="true"]')) continue;
        const t = (e.innerText || '').replace(/\s+/g, ' ').trim().toLowerCase();
        for (const ph of new Set(t.split(/(?<=[.!?])\s+/).filter((x) => x.length >= 40))) (porteurs.get(ph) || porteurs.set(ph, []).get(ph)).push(e);
      }
      for (const [ph, l] of porteurs) { const min = l.filter((e) => !l.some((o) => o !== e && e.contains(o))); if (min.length > 1) res.doubles.push(`${ph.slice(0, 70)} ×${min.length}`); }
    }
    // G03 : titre principal ≥ 1,5 × titre de section (h2 visible le plus grand du contenu)
    const h1 = [...document.querySelectorAll('main h1, h1')].find(vis);
    const h2s = [...document.querySelectorAll('main h2')].filter((e) => vis(e) && !e.closest('footer, .kyw-footer'));
    if (h1) res.h1 = fs(h1);
    for (const e of h2s) if (fs(e) > res.h2) { res.h2 = fs(e); res.h2t = e.textContent.trim().slice(0, 40); }
    // G03 : paragraphe de lecture (≥ 120 caractères) sous 16 px ; listes, libellés et légendes exclus
    for (const p of document.querySelectorAll('main p')) {
      if (!vis(p) || p.closest('figcaption, form, footer, .kyw-footer, small, [data-mention]')) continue;
      const t = p.textContent.replace(/\s+/g, ' ').trim(); if (t.length < 120) continue;
      if (fs(p) < 15.5) res.petits.push(`${Math.round(fs(p) * 10) / 10} px « ${t.slice(0, 40)} »`);
    }
    // G04 : section pleine largeur sans intertitre ni contenu, ou intertitre sans contenu utile
    for (const s of document.querySelectorAll('main section, main > div, main > article')) {
      if (!vis(s) || s.closest('form')) continue;
      const q = s.getBoundingClientRect(); if (q.width < 0.85 * W || q.height < 80) continue;
      if (s.querySelector('section')) continue; // on juge les sections feuilles
      const titres = [...s.querySelectorAll('h1, h2, h3')].filter(vis);
      const media = [...s.querySelectorAll('img, video, svg, canvas, iframe, form, table')].filter(vis).length;
      const liens = [...s.querySelectorAll('a, button')].filter(vis).length;
      const items = [...s.querySelectorAll('li')].filter(vis).length;
      let txt = (s.innerText || '').replace(/\s+/g, ' ').trim();
      for (const t of titres) txt = txt.replace((t.innerText || '').replace(/\s+/g, ' ').trim(), '');
      for (const a of s.querySelectorAll('a, button')) txt = txt.replace((a.innerText || '').replace(/\s+/g, ' ').trim(), '');
      txt = txt.trim();
      if (!titres.length && !media && txt.length < 80 && items < 2) res.creuses.push(`${C.sel(s)} : sans intertitre ni contenu (${txt.length} car.)`);
      else if (titres.length && !media && txt.length < 40 && items < 2 && liens < 2) res.creuses.push(`${C.sel(s)} : « ${titres[0].textContent.trim().slice(0, 30)} » sans contenu utile (${txt.length} car., ${liens} lien)`);
    }
    // G06 : image affichée plus grande que son fichier (largeur réelle du fichier servi, cover compris) ; photo répétée
    const vus = {}; const bitmaps = {};
    const dims = async (src) => {
      if (bitmaps[src]) return bitmaps[src];
      const p = (async () => { const b = await (await fetch(src)).blob(); const bm = await createImageBitmap(b); const d = { w: bm.width, h: bm.height }; bm.close?.(); return d; })();
      bitmaps[src] = Promise.race([p, new Promise((ok) => setTimeout(() => ok(null), 1500))]).catch(() => null);
      return bitmaps[src];
    };
    for (const im of document.querySelectorAll('main img, header img')) {
      if (!im.complete || !im.naturalWidth || !vis(im) || im.closest('.kyw-footer')) continue;
      const q = im.getBoundingClientRect(); if (q.width < 120 || q.height < 80) continue;
      const src = im.currentSrc || im.src; const nom = decodeURIComponent(src.split('/').pop() || '').split('.')[0];
      if (nom && !/^data:/.test(src)) (vus[nom] ||= []).push(C.sel(im));
      if (q.width < 200) continue;
      const d = await dims(src); if (!d) continue;
      const fit = getComputedStyle(im).objectFit;
      const ech = fit === 'cover' ? Math.max(q.width / d.w, q.height / d.h) : fit === 'contain' || fit === 'scale-down' ? Math.min(q.width / d.w, q.height / d.h) : q.width / d.w;
      if (ech > 1.15) res.agrandies.push(`${nom} ${d.w}px affiché ×${ech.toFixed(2)} (${Math.round(q.width)}×${Math.round(q.height)}${fit === 'cover' ? ', cover' : ''})`);
    }
    for (const [nom, l] of Object.entries(vus)) if (l.length > 1) res.repetees.push(`${nom} ×${l.length}`);
    // G07 : même ornement (ombre portée, pseudo-élément décoratif, double filet) répété sur plus de 3 blocs
    if (W >= 1200) {
      const sig = {};
      for (const e of document.querySelectorAll('main *')) {
        const q = e.getBoundingClientRect(); if (q.width < 120 || q.height < 80 || !vis(e)) continue;
        const cs = getComputedStyle(e); const parts = [];
        if (cs.boxShadow && cs.boxShadow !== 'none' && Math.max(...(cs.boxShadow.match(/-?\d+(?:\.\d+)?px/g) || ['0px']).map((x) => Math.abs(parseFloat(x)))) >= 16) parts.push(`ombre ${cs.boxShadow.slice(0, 50)}`); // ombre marquée (flou ou décalage ≥ 16 px), pas l'ombre de 1-2 px d'une carte
        if (cs.borderTopStyle === 'double') parts.push('double filet');
        for (const ps of ['::before', '::after']) {
          const p = getComputedStyle(e, ps); if (!p.content || p.content === 'none' || p.content === 'normal') continue;
          if (p.position !== 'absolute') continue;
          const bg = p.backgroundColor !== 'rgba(0, 0, 0, 0)' || p.backgroundImage !== 'none'; const bd = parseFloat(p.borderTopWidth) > 0 || parseFloat(p.borderLeftWidth) > 0;
          if ((bg || bd) && parseFloat(p.width) >= 40 && parseFloat(p.height) >= 40) parts.push(`${ps} ${bg ? p.backgroundColor : 'filet'} ${Math.round(parseFloat(p.width) / q.width * 10)}`);
        }
        if (parts.length) { const k = parts.join(' + '); (sig[k] ||= []).push(C.sel(e)); }
      }
      for (const [k, l] of Object.entries(sig)) if (l.length > 3) res.motifs.push(`${l.length} blocs : ${k.slice(0, 70)}`);
    }
    // G10 : en-tête mobile sur une ligne (nom sans retour, au plus deux commandes visibles) ; sections de l'accueil ≤ 2 écrans
    if (W < 500) {
      const h = [...document.querySelectorAll('body > header, header')].find((e) => vis(e) && !e.closest('main, footer'));
      if (h) {
        const q = h.getBoundingClientRect();
        const marque = h.querySelector('[class*="marque"], [class*="logo"], a[href$="/"]');
        let lignes = 1;
        if (marque) { // lignes du texte seul (nœuds texte), regroupées à 8 px près
          const tops = []; const tw = document.createTreeWalker(marque, NodeFilter.SHOW_TEXT); let n;
          while ((n = tw.nextNode())) { if (!n.textContent.trim() || !n.parentElement || !vis(n.parentElement)) continue; const rg = document.createRange(); rg.selectNodeContents(n); for (const x of rg.getClientRects()) if (x.width > 2 && x.height > 4) tops.push(x.top); }
          tops.sort((a, b) => a - b); lignes = tops.length ? 1 + tops.filter((t, i) => i && t - tops[i - 1] > 8).length : 1;
        }
        const cmd = [...h.querySelectorAll('a, button')].filter((a) => vis(a) && a !== marque && !marque?.contains(a) && !a.closest('nav[hidden], [hidden], [aria-hidden="true"]')).filter((a) => { const r = a.getBoundingClientRect(); return r.top < q.top + q.height && r.bottom > q.top && r.right > 0 && r.left < W; });
        res.entete = { h: Math.round(q.height), lignes, commandes: cmd.length, libelles: cmd.map((a) => a.textContent.trim().slice(0, 14)) };
      }
      if (accueil) for (const s of document.querySelectorAll('main > section, main > div > section')) { const q = s.getBoundingClientRect(); if (vis(s) && q.height > 2 * H) res.longues.push(`${C.sel(s)} ${Math.round(q.height / H * 10) / 10} écrans`); }
    }
    return res;
  }, { W, H, accueil: r.route === '/' });
  if (v.h1 && v.h2 && v.h1 / v.h2 < 1.5) ajoute(BLOQUANT, 'echelle-titres', r.route, W, `h1 ${Math.round(v.h1)} px pour un h2 de ${Math.round(v.h2)} px (rapport ${(v.h1 / v.h2).toFixed(2)} < 1,5)`, v.h2t);
  if (v.petits.length) ajoute('WARN', 'paragraphe-sous-16px', r.route, W, `${v.petits.length} paragraphes de lecture sous 16 px (listes, libellés et légendes exclus)`, ex(v.petits, 3));
  if (v.creuses.length) ajoute(BLOQUANT, 'section-creuse', r.route, W, `${v.creuses.length} sections pleine largeur sans intertitre ni contenu utile (masquer la section ou la remplir)`, ex(v.creuses, 3));
  if (v.agrandies.length) ajoute(BLOQUANT, 'image-agrandie', r.route, W, `${v.agrandies.length} images affichées plus grandes que leur fichier (×1,15 au-delà ; borner à largeur_max ou corriger sizes)`, ex(v.agrandies, 4));
  if (v.repetees.length && W === 1440) ajoute(BLOQUANT, 'photo-repetee', r.route, W, `${v.repetees.length} photos affichées deux fois ou plus sur la page`, ex(v.repetees, 4));
  if (v.motifs.length) ajoute('WARN', 'motif-repete', r.route, W, `${v.motifs.length} ornements répétés sur plus de 3 blocs (le motif signature sert en majeur une fois par page)`, ex(v.motifs, 3));
  if (v.entete && (v.entete.lignes > 1 || v.entete.commandes > 2 || v.entete.h > 88)) ajoute(BLOQUANT, 'entete-mobile-deux-lignes', r.route, W, `en-tête ${v.entete.h} px, nom sur ${v.entete.lignes} ligne(s), ${v.entete.commandes} commandes (une ligne, au plus Appeler et Menu)`, v.entete.libelles.join(' | '));
  if (v.doubles.length) ajoute(BLOQUANT, 'phrase-double', r.route, W, `${v.doubles.length} phrases de 40 caractères ou plus écrites deux fois sur la page (chaque fait une fois)`, ex(v.doubles, 3));
  if (v.longues.length) ajoute(BLOQUANT, 'section-mobile-longue', r.route, W, `${v.longues.length} sections de l'accueil plus hautes que deux écrans à ${W} px`, ex(v.longues, 3));
}

// v5 : H08 filtres d'un registre sur une ligne (6 options au plus) ; H11 bouton principal de l'accueil vers une action
const appelsAccueil = [];
async function controlerV5(page, r, W, H) {
  await defiler(page, 0); await page.waitForTimeout(150);
  const v = await page.evaluate(({ W, H, accueil }) => {
    const C = window.__cg;
    const pose = (e) => { const q = e.getBoundingClientRect(); return e.getClientRects().length && q.width > 1 && q.height > 1 && getComputedStyle(e).visibility !== 'hidden'; };
    const res = { filtres: [], appel: null };
    // H08 : groupe de filtres (hors formulaire) : options = étiquettes de bouton radio ou case, boutons, onglets
    const groupes = new Set([...document.querySelectorAll('main fieldset, main [role="group"], main [role="tablist"], main [role="toolbar"], main [class*="filtre"], main [class*="filter"]')].filter((g) => !g.closest('form') && pose(g)));
    for (const g of groupes) {
      if ([...groupes].some((o) => o !== g && g.contains(o) && o.matches('fieldset, [role], [class*="filtre"], [class*="filter"]'))) continue; // on juge le groupe le plus intérieur
      const opts = [...g.querySelectorAll('label:has(input[type="radio"], input[type="checkbox"]), button, [role="tab"], a[aria-pressed], a[aria-current]')].filter(pose);
      if (opts.length < 3) continue;
      const tops = opts.map((o) => Math.round(o.getBoundingClientRect().top)).sort((a, b) => a - b);
      const lignes = 1 + tops.filter((t, i) => i && t - tops[i - 1] > 8).length;
      res.filtres.push({ sel: C.sel(g), options: opts.length, lignes, libelles: opts.map((o) => (o.innerText || '').trim().slice(0, 18)) });
    }
    // H11 : bouton principal du premier écran de l'accueil (contenu d'abord, en-tête sinon)
    if (accueil && W >= 1200) {
      const bouton = (a) => { const cs = getComputedStyle(a); return /bouton|btn|button|cta|appel/i.test(a.className || '') || (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent' && parseFloat(cs.paddingLeft) >= 8); };
      const dansEcran = (a) => { const q = a.getBoundingClientRect(); return q.top < H && q.bottom > 0; };
      const cands = (racine) => [...document.querySelectorAll(racine + ' a[href]')].filter((a) => pose(a) && dansEcran(a) && bouton(a) && !a.closest('nav, footer, .kyw-footer'));
      // rang : classe « principal / primary » d'abord, puis bouton hors téléphone, puis téléphone
      const rang = (a) => (/principal|primary|primaire/i.test(a.className || '') ? 0 : /^(tel|mailto):/i.test(a.getAttribute('href') || '') ? 2 : 1);
      const premier = (l) => l.map((a, i) => [rang(a), i, a]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).map((x) => x[2])[0];
      const a = premier(cands('main')) || premier(cands('header'));
      if (a) {
        const href = a.getAttribute('href') || ''; const u = new URL(a.href, location.href);
        const r0 = { href, texte: (a.innerText || '').trim().slice(0, 40), chemin: u.pathname, ancre: null };
        if (u.pathname === location.pathname && u.hash) {
          const c = document.getElementById(decodeURIComponent(u.hash.slice(1)));
          r0.ancre = c ? { form: !!c.querySelector('form') || c.matches('form'), tel: !!c.querySelector('a[href^="tel:"]') } : { form: false, tel: false };
        }
        res.appel = r0;
      }
    }
    return res;
  }, { W, H, accueil: r.route === '/' });
  for (const f of v.filtres) {
    if (f.lignes > 1) ajoute(BLOQUANT, 'filtres-multiligne', r.route, W, `filtres sur ${f.lignes} lignes (${f.options} options) : une ligne, options courtes aux noms des services, ligne défilante sur mobile`, `${f.sel} : ${f.libelles.join(' | ')}`.slice(0, 200));
    if (f.options > 6 && W >= 1200) ajoute('WARN', 'filtres-options', r.route, W, `${f.options} options de filtre (6 au plus)`, f.sel);
  }
  if (v.appel) appelsAccueil.push({ W, ...v.appel });
}

async function controlerPage(r) {
  const pg = { route: r.route, mots: 0, visible: [] }; parPage[r.route] = pg;
  const url = urlPage(port, id, r.route);
  { // bureau 1440, puis 768
    const { ctx, page, reseau } = await ouvrir(1440, 900, false);
    try {
      await preparerPage(page, url); await installer(page);
      await controlerV3(page, r, 1440, 900).catch((e) => ajoute('WARN', 'erreur-controle', r.route, 1440, 'règles v3 : ' + e.message.slice(0, 150), null));
      await controlerV4(page, r, 1440, 900).catch((e) => ajoute('WARN', 'erreur-controle', r.route, 1440, 'règles v4 : ' + e.message.slice(0, 150), null));
      await controlerV5(page, r, 1440, 900).catch((e) => ajoute('WARN', 'erreur-controle', r.route, 1440, 'règles v5 : ' + e.message.slice(0, 150), null));
      const tx = await controlerTextes(page, r, 1440);
      await controlerDivers(page, r, 1440);
      if (fiche && telRequis) pg.tel1440 = await controlerTel(page);
      await controlerEpingles(page, r, 1440, 900);
      await controlerImages(page, r, 1440, reseau);
      await controlerContraste(page, r, 1440, 900, tx);
      await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
      await page.waitForTimeout(150);
      pg.blocs = await page.evaluate(() => window.__cg.blocs()); pg.visible.push(...pg.blocs.map((b) => b.t)); pg.formTextes = new Set(pg.blocs.filter((b) => b.form).map((b) => b.t));
      pg.mots = await page.evaluate(() => { const m = document.querySelector('main'); let t = m ? m.innerText : document.body.innerText; if (!m) for (const e of document.querySelectorAll('header,footer,nav,.kyw-footer')) t = t.replace(e.innerText, ''); return (t.match(/[A-Za-zÀ-ÿ0-9’'-]{2,}/g) || []).length; });
      await controlerPiedKyw(page, r, 1440);
      const p = await poidsDe(reseau);
      const js = p.liste.filter((x) => x.type === 'script'); const fontes = p.liste.filter((x) => x.type === 'font');
      pg.js = { octets: js.reduce((s, x) => s + x.octets, 0), gsap: js.filter((x) => x.gsap).map((x) => x.url.split('/').pop()), lenis: js.some((x) => x.lenis) };
      pg.dataMotion = await page.evaluate(() => !!document.querySelector('[data-motion]'));
      const parHash = {}; for (const f of fontes) (parHash[f.hash] ||= []).push(f.url.split('/').pop());
      pg.fontesDoublees = Object.values(parHash).filter((l) => l.length > 1);
      if (r.route !== '404.html' && await page.locator('form').count()) pg.formulaire = await controlerFormulaire(page, r, 1440, url);
      // 1024 : chevauchements et tailles (grilles intermédiaires), puis 768 : débordements et en-tête
      await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = false; }));
      await page.setViewportSize({ width: 1024, height: 768 }); await page.waitForTimeout(500);
      { const H = await hauteurDoc(page); for (let y = 0; y < H; y += 600) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(60); } await defiler(page, 0); await page.waitForTimeout(300); }
      await controlerTextes(page, r, 1024);
      await page.setViewportSize({ width: 768, height: 1024 }); await page.waitForTimeout(500);
      await controlerBords(page, r, 768);
    } catch (e) { ajoute('WARN', 'erreur-controle', r.route, 1440, e.message.slice(0, 200), null); }
    await ctx.close();
  }
  { // mobile 390, puis 360
    const { ctx, page, reseau } = await ouvrir(390, 844, true);
    try {
      await preparerPage(page, url); await installer(page);
      await controlerV3(page, r, 390, 844).catch((e) => ajoute('WARN', 'erreur-controle', r.route, 390, 'règles v3 : ' + e.message.slice(0, 150), null));
      await controlerV4(page, r, 390, 844).catch((e) => ajoute('WARN', 'erreur-controle', r.route, 390, 'règles v4 : ' + e.message.slice(0, 150), null));
      await controlerV5(page, r, 390, 844).catch((e) => ajoute('WARN', 'erreur-controle', r.route, 390, 'règles v5 : ' + e.message.slice(0, 150), null));
      await controlerTextes(page, r, 390);
      await controlerDivers(page, r, 390);
      if (fiche && telRequis) pg.tel390 = await controlerTel(page);
      await controlerEpingles(page, r, 390, 844);
      await controlerImages(page, r, 390, reseau);
      const bl = await page.evaluate(() => window.__cg.blocs()); pg.visible.push(...bl.map((b) => b.t));
      await controlerFixes(page, r, 390, 844);
      if (r.route === '/') pg.menu = await controlerMenu(page, r, 390);
      await preparerPage(page, url, { attente: 400 }); await installer(page);
      await controlerPiedKyw(page, r, 390);
      await controlerBords(page, r, 390);
      const p = await poidsDe(reseau);
      pg.poids390 = Math.round(p.estime / 1024); pg.poids390brut = Math.round(p.brut / 1024);
      await page.setViewportSize({ width: 360, height: 780 }); await page.waitForTimeout(500);
      await controlerBords(page, r, 360);
    } catch (e) { ajoute('WARN', 'erreur-controle', r.route, 390, e.message.slice(0, 200), null); }
    await ctx.close();
  }
  if (r.route === '/') { // mouvement réduit : éléments laissés invisibles
    const { ctx, page } = await ouvrir(1440, 900, false, true);
    try {
      await preparerPage(page, url); await installer(page);
      const inv = await page.evaluate(() => [...document.querySelectorAll('main img, main h1, main h2, main h3, main p, main picture, main figure')].filter((e) => { const q = e.getBoundingClientRect(); return q.width > 40 && q.height > 16 && e.getClientRects().length && !e.closest('details:not([open])') && window.__cg.opEff(e) < 0.1 && !window.__cg.ah(e) && getComputedStyle(e).visibility !== 'hidden'; }).map((e) => window.__cg.sel(e) + ' ' + ((e.innerText || e.alt || '').trim().slice(0, 30))));
      if (inv.length) ajoute('WARN', 'mouvement-reduit-invisible', r.route, 1440, `${inv.length} images ou textes restent invisibles (opacité < 0,1) en mouvement réduit`, ex(inv));
    } catch (e) { ajoute('WARN', 'erreur-controle', r.route, 1440, 'mouvement réduit : ' + e.message.slice(0, 150), null); }
    await ctx.close();
  }
  R.mesures.pages.push({ route: r.route, mots: pg.mots, poids_390_ko: pg.poids390, poids_390_brut_ko: pg.poids390brut, js_ko: pg.js ? Math.round(pg.js.octets / 1024) : null, gsap: pg.js?.gsap?.length || 0, formulaire: !!pg.formulaire });
}

await pool(routes.map((r) => () => controlerPage(r)), Number(opt('paralleles', 3)));
await browser.close();
// v5 (H01) : une vraie adresse inexistante du gabarit (le serveur local sert la 404 du dossier, comme l'hébergement)
let reponse404 = null;
try {
  const rq = await fetch(`http://127.0.0.1:${port}/gabarits/${id}/adresse-inexistante-controle/`, { signal: AbortSignal.timeout(4000) });
  reponse404 = { statut: rq.status, html: await rq.text() };
} catch (e) { reponse404 = { statut: 0, html: '', erreur: e.message.slice(0, 80) }; }
if (serveur) serveur.close();

// ------------------------------------------------------------------ règles de contenu (texte visible)
function regleTexte(route, blocs, horsG01 = new Set()) {
  const tout = blocs.join('\n');
  const apos = blocs.flatMap((t) => [...t.matchAll(/[A-Za-zÀ-ÿ]'[A-Za-zÀ-ÿ]/g)].map((m) => t.slice(Math.max(0, m.index - 15), m.index + 15)));
  if (apos.length) ajoute('FAIL', 'typo-apostrophe-droite', route, null, `${apos.length} apostrophes droites visibles`, ex(apos, 3));
  const esp = blocs.flatMap((t) => [...t.matchAll(/\S( )([:;?!])(?=\s|$|[»")])/g)].map((m) => t.slice(Math.max(0, m.index - 18), m.index + 4)));
  if (esp.length) ajoute('FAIL', 'typo-espace-ponctuation', route, null, `${esp.length} espaces ordinaires avant « : ; ? ! » (insécable attendue)`, ex(esp, 3));
  const eli = blocs.flatMap((t) => [...t.matchAll(/\b(?:de (?=[AEIOUÉÈÊÂÎÔ][a-zà-ÿ]{2,})|des? Les\b|de Le\b)/g)].map((m) => t.slice(m.index, m.index + 28)));
  if (eli.length) ajoute('FAIL', 'typo-elision', route, null, `${eli.length} élisions ou contractions manquantes`, ex(eli, 3));
  const et = blocs.filter((t) => /(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\s+Et\s+/i.test(t) && /\sEt\s/.test(t));
  if (et.length) ajoute('FAIL', 'typo-capitalize', route, null, '« Et » capitalisé entre deux jours', ex(et, 2));
  const tn = norm(tout);
  for (const l of interdits) if (tn.includes(l)) ajoute('FAIL', 'phrase-interdite', route, null, 'ligne de client/interdits.txt visible', l.slice(0, 120));
  for (const c of cliches) {
    if (!tn.includes(c)) continue;
    const nums = c.match(/\d+(?:[ .]\d{3})*/g) || [];
    const fait = corpus.includes(c) || (nums.length && nums.every((n) => nombresConnus.has(normNombre(n))));
    ajoute(fait ? 'WARN' : 'FAIL', 'cliche-metier', route, null, fait ? 'cliché de la fiche métier, mais fait présent dans les données du client' : 'cliché de la fiche métier visible', c);
  }
  if (!donnees) return;
  const inv = [], amb = [];
  const connu = (n) => nombresConnus.has(normNombre(n));
  // quantité avec unité : connue si « n unité » figure dans les données, ou si n ≥ 10 figure dans les données (petits nombres trop fréquents)
  const unite = (n, u) => { const x = normNombre(n); if (corpus.includes(norm(`${n} ${u}`)) || corpus.includes(norm(`${n}${u}`))) return true; return Number(x) >= 10 && nombresConnus.has(x); };
  const ctx = (t, i, a = 30, b = 20) => t.slice(Math.max(0, i - a), i + b).replace(/\s+/g, ' ');
  for (const t of blocs.filter((b) => !horsG01.has(b))) { // libellés et options de formulaire : choix, pas des faits
    for (const m of t.matchAll(/(?<![\d©])(?<!© )(19[5-9]\d|20[0-3]\d)(?![\d,.]\d)/g)) if (!connu(m[1]) && Number(m[1]) !== new Date().getFullYear()) inv.push(`année ${m[1]} : « ${ctx(t, m.index)} »`);
    for (const m of t.matchAll(/(\d[\d \u00a0\u202f.]*(?:,\d+)?)\s?€|€\s?(\d[\d \u00a0\u202f.]*)/g)) { const n = (m[1] || m[2]).trim(); if (!(Number(normNombre(n)) >= 10 ? connu(n) : corpus.includes(norm(n + ' €')) || corpus.includes(norm(n + '€')))) inv.push(`prix ${n} € : « ${ctx(t, m.index, 30, 15)} »`); }
    for (const m of t.matchAll(/(?<![\d.,/+])(\d+(?:,\d+)?)\s?(m²|m2|m³|km|ans?\b|années?|mois\b|semaines?|jours?|heures?|kWc|kWh|kVA)/g)) if (!unite(m[1], m[2])) inv.push(`${m[1]} ${m[2]} : « ${ctx(t, m.index)} »`);
    for (const m of t.matchAll(/(?<![\d.,])(\d+(?:,\d+)?)\s?%/g)) if (!connu(m[1])) amb.push(`${m[1]} % : « ${ctx(t, m.index, 30, 10)} »`);
    for (const m of t.matchAll(/\b(un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|quinze|vingt|trente|quarante|cinquante|cent)\s+(jours?|semaines?|mois|ans|années|heures)\b/gi)) { const n = MOTS_NB[m[1].toLowerCase()]; if (!unite(String(n), m[2]) && !corpus.includes(norm(m[0]))) (n <= 1 ? amb : inv).push(`« ${m[0]} » : « ${ctx(t, m.index, 30, 30)} »`); }
    for (const m of t.matchAll(/[\w.+-]+@[\w-]+\.[a-z]{2,}/gi)) if (!corpus.includes(m[0].toLowerCase())) inv.push(`e-mail ${m[0]}`);
    for (const m of t.matchAll(RX_COMMUNES)) if (!corpus.includes(norm(m[1]))) inv.push(`commune ${m[1]} : « ${ctx(t, m.index)} »`);
  }
  if (inv.length) ajoute('FAIL', 'valeur-absente-des-donnees', route, null, `${new Set(inv).size} chiffres, dates, prix, durées, communes ou e-mails absents de donnees.json et d'exemples.json`, ex(inv, 6));
  if (amb.length) ajoute('WARN', 'valeur-absente-des-donnees', route, null, `${new Set(amb).size} valeurs ambiguës absentes des données (pourcentages, « un jour »…)`, ex(amb, 3));
}
for (const r of routes) {
  const pg = parPage[r.route]; if (!pg || !pg.blocs) continue;
  const textes = [...new Set(pg.visible)].filter((t) => !/Maquette KYW, certaines données/.test(t));
  regleTexte(r.route, textes, pg.formTextes);
  // lexique interdit (G02) : FAIL si le libellé est visible sur la page (1440 ou 390), WARN sinon
  const tn = norm(textes.join('\n'));
  const pageRel = r.route === '404.html' ? '/404.html' : r.route;
  for (const h of scan.hits || []) {
    if (!h.pages.includes(pageRel)) continue;
    const visible = tn.includes(norm(h.texte).slice(0, 60));
    const regle = /photo|portrait|image|visuel/i.test(h.texte) && /venir|fournir/i.test(h.texte) ? 'substitut-visible' : 'lexique-interdit';
    ajoute(h.severite === 'FAIL' && visible ? 'FAIL' : 'WARN', regle, r.route, null, `${h.motif}${visible ? '' : ' (dans le HTML, non visible à 1440 ni 390)'}`, h.texte.slice(0, 120));
  }
}
// pages intérieures (G10) : mots et phrases copiées de l'accueil
const phrases = (route) => new Set((parPage[route]?.blocs || []).filter((b) => b.zone === 'main' || b.zone === 'autre').flatMap((b) => b.t.split(/(?<=[.!?])\s+/)).map((s) => norm(s)).filter((s) => s.length >= 40));
const phrasesAccueil = phrases('/');
for (const r of routes) {
  if (r.route === '/' || !parPage[r.route]) continue;
  const pg = parPage[r.route]; const rt = r.route;
  if (rt === '404.html') { if (pg.mots < 8) ajoute('WARN', 'page-pauvre', rt, null, `404 : ${pg.mots} mots`, null); continue; }
  if (/mention|legal|confidential|cookies|plan-du-site/.test(rt)) continue;
  const formulaire = /devis|contact|rendez-vous|reservation|demande/.test(rt) || !!pg.formulaire;
  const index = /^\/[^/]+\/$/.test(rt) && routes.some((x) => x.route !== rt && x.route.startsWith(rt));
  // seuil de la fiche métier (arborescence[].mots_min, route la plus longue qui préfixe la page), sinon valeurs par défaut
  const arbo = (fiche?.arborescence || []).filter((a) => a?.route && a.mots_min && rt.startsWith(a.route) && a.route !== '/').sort((a, b) => b.route.length - a.route.length)[0];
  const seuil = arbo ? arbo.mots_min : formulaire ? 80 : index ? 150 : 250;
  if (arbo && pg.mots < Math.round(arbo.mots_min / 2)) ajoute('FAIL', 'page-pauvre', rt, null, `${pg.mots} mots visibles (moins de la moitié du minimum ${arbo.mots_min} de la fiche pour ${arbo.type || arbo.route})`, null);
  else if (!arbo && !formulaire && pg.mots < 100) ajoute('FAIL', 'page-pauvre', rt, null, `${pg.mots} mots visibles dans le contenu (moins de 100)`, null);
  else if (pg.mots < seuil) ajoute('WARN', 'page-pauvre', rt, null, `${pg.mots} mots visibles (seuil ${seuil} pour une page ${formulaire ? 'formulaire' : index ? 'index' : 'de contenu'})`, null);
  const copiees = [...phrases(rt)].filter((s) => phrasesAccueil.has(s));
  if (copiees.length >= 3) ajoute('WARN', 'phrases-copiees-accueil', rt, null, `${copiees.length} phrases de 40 caractères ou plus identiques à l'accueil`, ex(copiees, 3));
}
// téléphone dans l'en-tête (G16)
if (fiche && telRequis) for (const r of routes) {
  const pg = parPage[r.route]; if (!pg) continue;
  const manque = [pg.tel1440 === false && 1440, pg.tel390 === false && 390].filter(Boolean);
  if (manque.length) ajoute('FAIL', 'tel-en-tete', r.route, manque.join('+'), `lien tel: absent du haut de l'écran alors que ${parcoursEssentiels.filter((c) => c === 'V1' || c === 'V3').join(' et ')} est essentiel`, null);
}
// poids (G12) et JS selon le code M (G11)
for (const r of routes) {
  const pg = parPage[r.route]; if (!pg) continue;
  R.mesures.poids[r.route] = pg.poids390 ?? null;
  if (r.route === '/' && pg.poids390 > 900) ajoute('FAIL', 'poids-accueil-mobile', '/', 390, `accueil mobile ${pg.poids390} Ko estimés après défilement (900 Ko au plus ; brut ${pg.poids390brut} Ko)`, null);
  else if (r.route !== '/' && pg.poids390 > 1200) ajoute('WARN', 'poids-page-mobile', r.route, 390, `${pg.poids390} Ko estimés à 390 (1,2 Mo au plus)`, null);
  if (!pg.js) continue;
  R.mesures.js[r.route] = { ko: Math.round(pg.js.octets / 1024), ko_gzip_estime: Math.round((pg.js.octets * 0.33) / 1024), gsap: pg.js.gsap.length, lenis: pg.js.lenis };
  if (pg.js.gsap.length > 1) ajoute('FAIL', 'gsap-double', r.route, 1440, `GSAP chargé ${pg.js.gsap.length} fois`, pg.js.gsap);
  if (pg.fontesDoublees?.length) ajoute('FAIL', 'police-doublee', r.route, 1440, 'même fichier de police téléchargé sous plusieurs noms', pg.fontesDoublees.map((l) => l.join(' = ')));
  if (codeM) {
    const gz = (pg.js.octets * 0.33) / 1024; const m = Number(String(codeM).replace(/\D/g, ''));
    if (m <= 1 && pg.js.gsap.length) ajoute('FAIL', 'js-code-m', r.route, 1440, `direction ${codeM} : GSAP chargé (aucun JS d'animation en M0, CSS + IntersectionObserver en M1)`, pg.js.gsap);
    if (m <= 1 && pg.js.lenis) ajoute('FAIL', 'js-code-m', r.route, 1440, `direction ${codeM} : Lenis chargé`, null);
    if (m <= 1 && gz > 30) ajoute('WARN', 'js-code-m', r.route, 1440, `direction ${codeM} : ${Math.round(gz)} Ko de JS (gzip estimé, 30 Ko au plus)`, null);
    if (m >= 2 && pg.js.gsap.length && !pg.dataMotion && Object.values(parPage).some((p) => p.dataMotion)) ajoute('FAIL', 'js-code-m', r.route, 1440, 'GSAP chargé sur une page sans section data-motion', null);
  }
  if (pg.js.lenis && parcoursEssentiels.includes('V3')) ajoute('WARN', 'js-code-m', r.route, 1440, 'Lenis détourne la molette alors que le dépannage (V3) est essentiel', null);
}

// règles v3 sur le texte et les liens (WARN) : R1 accueil lié à chaque page service ; méta-discours et formules de communiqué
{
  const tous = routesGabarit(id);
  const RX_SERVICE = /^\/(services?|travaux|metiers|expertises|prestations|domaines|savoir-faire|soins|specialites)\/[^/]+\/$/;
  const services = tous.map((r) => r.route).filter((rt) => RX_SERVICE.test(rt));
  const accueil = tous.find((r) => r.route === '/');
  if (services.length && accueil) {
    const h = fs.readFileSync(path.join(distG, accueil.fichier), 'utf8');
    const hrefs = [...h.matchAll(/href=["']([^"'#?]+)/g)].map((m) => m[1].replace(/\/?$/, '/'));
    const manque = services.filter((rt) => !hrefs.some((x) => x.endsWith(rt)));
    R.mesures.services_lies_accueil = { pages_service: services.length, liees: services.length - manque.length };
    if (manque.length) ajoute('WARN', 'accueil-liens-services', '/', null, `${manque.length} pages service sur ${services.length} sans lien depuis l'accueil (chaque service mène à sa page)`, ex(manque, 6));
  }
  const RX_META = /\b\d+\s+(photos?|vues?)\b|d'après (les|ses|nos) photos|au moment des photos|encore visible|sans photo publiée|(chiffre|nombre)s? déclarée?s?|déclarée?s? par (le|la|l')|sur son site|selon (son|le|la) (site|registre)|données? (publiées?|vérifiées?|disponibles?)|même type\)|comptée?s? une à une|autre décompte|ne pas confondre/i;
  const RX_COMMUNIQUE = /a eu le plaisir|est (ravie?|fière?|heureuse?|heureux) d|avons le plaisir|sommes (ravis|fiers|heureux) d/i;
  for (const r of routes) {
    const pg = parPage[r.route]; if (!pg) continue;
    const textes = [...new Set(pg.visible)].filter((t) => !/Maquette KYW, certaines données/.test(t));
    const meta = textes.filter((t) => RX_META.test(t)); const com = textes.filter((t) => RX_COMMUNIQUE.test(t));
    if (meta.length) ajoute('WARN', 'meta-discours', r.route, null, `${meta.length} textes qui parlent des photos, des chiffres ou de leur source (jamais de méta-discours : à classer F0 au jury si confirmé)`, ex(meta.map((t) => t.match(RX_META) ? t.slice(Math.max(0, t.search(RX_META) - 30), t.search(RX_META) + 50) : t), 3));
    if (com.length) ajoute('WARN', 'formule-communique', r.route, null, `${com.length} formules de communiqué (« a eu le plaisir », « est fier de ») : raconter le cas sans elles`, ex(com, 3));
  }
}

// v5.1 (27/12/2026) : passe anti-slop par grep (chantier anti-slop des restaurants, data/retours-antislop/REPONSE-KYWG.md),
// tics qu'Impeccable et les règles précédentes ne voient pas, tous en WARN : fleche-texte (« → » dans le texte visible,
// hors flèche seule en élément séparé `.fleche`, G13), titre-point-final, titre-deux-points (chute à deux-points dans
// un titre), boucle-infinie (repeat: -1, gsap.ticker, setInterval sans arrêt en mouvement réduit), easing-rebond
// (bounce, back.out, elastic, cubic-bezier qui dépasse 1), curseur-decoratif (data-cursor).
{
  const SP = '[\\s\\u00a0\\u202f]';
  const RX_FLECHE = /→/;
  for (const r of routes) {
    const pg = parPage[r.route]; if (!pg) continue;
    const fl = [...new Set(pg.visible)].filter((t) => RX_FLECHE.test(t) && t.replace(/[→\s]/g, '') !== '');
    if (fl.length) ajoute('WARN', 'fleche-texte', r.route, null, `${fl.length} textes visibles avec « → » (flèche décorative : verbe clair, ou flèche seule en élément .fleche, G13)`, ex(fl, 3));
  }
  const texteHtml = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;|&#xa0;/gi, '\u00a0').replace(/&#8239;|&#x202f;/gi, '\u202f').replace(/&#39;|&rsquo;|&#x27;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  const RX_POINT = /[^.]\.$/;
  const RX_DEUX_POINTS = new RegExp(`[^\\d\\s]${SP}*:${SP}+\\S`);
  const tous = routesGabarit(id);
  const curseurs = [];
  const scriptsInline = [];
  for (const r of tous) {
    let h; try { h = fs.readFileSync(path.join(distG, r.fichier), 'utf8'); } catch { continue; }
    const corps = h.replace(/<head[\s\S]*?<\/head>/, ' ');
    const titres = [...corps.matchAll(/<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>/gi)]
      .filter((m) => !/sr-only|visually-hidden/.test(m[2])).map((m) => ({ n: m[1], t: texteHtml(m[3]) })).filter((x) => x.t);
    const points = titres.filter((x) => RX_POINT.test(x.t));
    const dp = titres.filter((x) => RX_DEUX_POINTS.test(x.t));
    if (points.length) ajoute('WARN', 'titre-point-final', r.route, null, `${points.length} titres terminés par un point (titre-slogan : retirer le point ou réécrire)`, ex(points.map((x) => `h${x.n} « ${x.t} »`), 3));
    if (dp.length) ajoute('WARN', 'titre-deux-points', r.route, null, `${dp.length} titres en chute à deux-points (« X : Y ») : dire la chose directement`, ex(dp.map((x) => `h${x.n} « ${x.t} »`), 3));
    const nc = (corps.match(/\sdata-cursor\b/g) || []).length;
    if (nc) curseurs.push(`${r.route} (${nc})`);
    for (const m of h.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)) if (m[1].trim() && !/application\/(ld\+)?json/.test(m[0].slice(0, 80))) scriptsInline.push({ nom: `${r.route} (script en ligne)`, code: m[1] });
  }
  if (curseurs.length) ajoute('WARN', 'curseur-decoratif', null, null, `data-cursor sur ${curseurs.length} pages (curseur personnalisé : à retirer sauf signature déclarée au cahier)`, ex(curseurs, 4));
  // code d'animation propre au gabarit (bibliothèques GSAP et Lenis exclues)
  const dossierAstro = path.join(distG, '_astro');
  const fichiers = fs.existsSync(dossierAstro) ? fs.readdirSync(dossierAstro).filter((f) => /\.(m?js|css)$/.test(f)) : [];
  const lus = new Map(fichiers.map((f) => [f, fs.readFileSync(path.join(dossierAstro, f), 'utf8')]));
  const VENDOR = /GreenSockGlobals|gsap\.com|greensock|lenisVersion/i;
  const RM = /prefers-reduced-motion/;
  const gardeImport = (code) => [...code.matchAll(/from\s*["']\.\/([^"']+)["']|import\s*["']\.\/([^"']+)["']/g)].some((m) => { const c = lus.get(m[1] || m[2]); return c && !VENDOR.test(c) && RM.test(c); });
  const sources = [...[...lus].filter(([f, c]) => !VENDOR.test(c)).map(([f, c]) => ({ nom: f, code: c, css: f.endsWith('.css') })), ...scriptsInline];
  const boucles = []; const gardees = []; const rebonds = [];
  for (const s of sources) {
    if (!s.css) {
      const motifs = [/repeat\s*:\s*-1\b/.test(s.code) && 'repeat: -1', /\.ticker\.add\s*\(/.test(s.code) && 'gsap.ticker', /\bsetInterval\s*\(/.test(s.code) && 'setInterval'].filter(Boolean);
      if (motifs.length) (RM.test(s.code) || gardeImport(s.code) ? gardees : boucles).push(`${s.nom} : ${motifs.join(', ')}`);
      const e = [...new Set([...s.code.matchAll(/["'`]((?:bounce|back|elastic)(?:\.(?:in|out|inOut))?)(?:\(|["'`])/g)].map((m) => m[1]))];
      if (e.length) rebonds.push(`${s.nom} : ${e.join(', ')}`);
    }
    const cb = [...s.code.matchAll(/cubic-bezier\(\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*,\s*([-\d.]+)\s*\)/g)].filter((m) => [m[2], m[4]].some((y) => Number(y) > 1 || Number(y) < 0)).map((m) => m[0].replace(/\s+/g, ''));
    if (cb.length) rebonds.push(`${s.nom} : ${[...new Set(cb)].join(', ')}`);
  }
  R.mesures.antislop_grep = { boucles_sans_arret: boucles.length, boucles_avec_arret_mouvement_reduit: gardees.length, rebonds: rebonds.length, pages_data_cursor: curseurs.length };
  if (boucles.length) ajoute('WARN', 'boucle-infinie', null, null, `${boucles.length} scripts avec une boucle sans fin (repeat: -1, gsap.ticker, setInterval) sans arrêt en mouvement réduit : arrêter, borner (< 5 s), piloter par le défilement ou ajouter une pause`, ex(boucles, 4));
  if (rebonds.length) ajoute('WARN', 'easing-rebond', null, null, `${rebonds.length} fichiers avec un easing à rebond (bounce, back.out, elastic, cubic-bezier qui dépasse 1) : sauf rebond déclaré au DESIGN.md`, ex(rebonds, 4));
}

// règles v4-v5 sur le HTML (deroule-generique et appel-sans-action bloquants en v5) : G13 404 sans le nom ; G04 déroulé générique (G08 phrase-double : dans controlerV4)
{
  const nomE = donnees ? (donnees.entreprise || donnees.cabinet || donnees.etablissement || donnees.restaurant || {}).nom : null;
  const f404 = path.join(distG, '404.html');
  // v5 : la page jugée est celle que le serveur répond à une adresse inexistante du gabarit (repli : le fichier 404.html)
  const html404 = reponse404?.html || (fs.existsSync(f404) ? fs.readFileSync(f404, 'utf8') : '');
  if (nomE && html404) {
    const t = norm(html404.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#39;|&rsquo;/g, "'"));
    const corps = norm(html404.replace(/<head[\s\S]*?<\/head>/, ' ').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&#39;|&rsquo;/g, "'"));
    R.mesures.page_404 = { adresse: `/gabarits/${id}/adresse-inexistante-controle/`, statut: reponse404?.statut ?? null, nom_dans_la_page: corps.includes(norm(nomE)) };
    if (!t.includes(norm(nomE)) || !corps.includes(norm(nomE))) ajoute('WARN', '404-sans-nom', '404.html', null, `l'adresse inexistante /gabarits/${id}/adresse-inexistante-controle/ ne répond pas une page au nom « ${nomE} » (404 du gabarit absente ou générique)`, `statut ${reponse404?.statut ?? '?'}`);
    if (reponse404 && reponse404.statut && reponse404.statut !== 404) ajoute('WARN', '404-sans-nom', '404.html', null, `l'adresse inexistante répond ${reponse404.statut} au lieu de 404`, null);
  }
  // v5 (H11) : le bouton principal de l'accueil mène à une action immédiate (formulaire ou téléphone dans le contenu)
  for (const a of appelsAccueil) {
    let ok = null; let cible = a.href;
    if (/^tel:|^mailto:/i.test(a.href)) ok = true;
    else if (a.ancre) ok = a.ancre.form || a.ancre.tel;
    else {
      const pre = `/gabarits/${id}`; let rel = a.chemin.startsWith(pre) ? a.chemin.slice(pre.length) : a.chemin;
      rel = rel.replace(/^\/+/, ''); const f = [path.join(distG, rel, 'index.html'), path.join(distG, rel), path.join(distG, rel + '.html')].find((x) => { try { return fs.statSync(x).isFile(); } catch { return false; } });
      if (f) { const h = fs.readFileSync(f, 'utf8'); const m = h.match(/<main[\s\S]*<\/main>/); const c = m ? m[0] : h; ok = /<form\b/i.test(c) || /href=["']tel:/i.test(c); cible = path.relative(distG, f); }
    }
    R.mesures.appel_principal = { texte: a.texte, href: a.href, cible, action: ok };
    if (ok === false) ajoute(BLOQUANT, 'appel-sans-action', '/', a.W, `le bouton principal « ${a.texte} » mène à une page sans formulaire ni téléphone dans son contenu (${cible})`, a.href);
    else if (ok === null) ajoute('WARN', 'appel-sans-action', '/', a.W, `cible du bouton principal « ${a.texte} » introuvable dans dist/`, a.href);
  }
  if (!appelsAccueil.length && routes.some((r) => r.route === '/')) ajoute('WARN', 'appel-sans-action', '/', 1440, 'aucun bouton principal repéré au premier écran de l\'accueil', null);
  const tous = routesGabarit(id);
  const RX_SERVICE = /^\/(services?|travaux|metiers|expertises|prestations|domaines|savoir-faire|soins|specialites)\/[^/]+\/$/;
  const pagesService = tous.filter((r) => RX_SERVICE.test(r.route));
  if (pagesService.length >= 2) {
    const texte = (h) => norm(h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' '));
    const signatures = pagesService.map((r) => {
      const h = fs.readFileSync(path.join(distG, r.fichier), 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ');
      const m = h.match(/<main[\s\S]*<\/main>/); const corps = m ? m[0] : h;
      const s = new Set();
      for (const ol of corps.matchAll(/<ol\b[\s\S]*?<\/ol>/g)) { const titres = [...ol[0].matchAll(/<h[3-4][^>]*>([\s\S]*?)<\/h[3-4]>/g)].map((x) => texte(x[1])); if (titres.length >= 2) s.add(titres.join(' | ')); }
      for (const d of corps.matchAll(/<(p|div|ul)\b[^>]*class="[^"]*(?:deroule|etapes|methode)[^"]*"[^>]*>([\s\S]*?)<\/\1>/g)) { const t = texte(d[2]); if (t.length >= 15) s.add(t.slice(0, 200)); }
      return s;
    });
    const communes = [...signatures[0]].filter((x) => signatures.every((s) => s.has(x)));
    if (communes.length) ajoute(BLOQUANT, 'deroule-generique', pagesService[0].route, null, `le même déroulé d'étapes figure sur les ${pagesService.length} pages service (étapes propres au service ou pas de déroulé)`, ex(communes, 2));
  }
}

// ------------------------------------------------------------------ sortie
R.mesures.duree_s = Math.round((Date.now() - t0) / 1000);
R.mesures.nb_pages = routes.length;
fs.mkdirSync(path.dirname(path.resolve(sortie)), { recursive: true });
fs.writeFileSync(sortie, JSON.stringify(R, null, 1));
const compte = (l) => Object.entries(l.reduce((m, x) => ((m[x.regle] = (m[x.regle] || 0) + 1), m), {})).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', ');
console.log(`${id} : ${routes.length} pages, ${R.fail.length} FAIL, ${R.warn.length} WARN, ${R.mesures.duree_s} s → ${sortie}`);
if (R.fail.length) console.log('FAIL : ' + compte(R.fail));
if (R.warn.length) console.log('WARN : ' + compte(R.warn));
if (reglesSautees.length) console.log('sautées : ' + reglesSautees.map((s) => s.regle).join(', '));
for (const f of R.fail.slice(0, 10)) console.log(`  ✗ ${f.regle} ${f.page}${f.largeur ? ' @' + f.largeur : ''} : ${f.detail}`.slice(0, 200));
process.exit(R.fail.length ? 1 : 0);
