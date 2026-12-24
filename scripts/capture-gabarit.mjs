#!/usr/bin/env node
// Captures d'un gabarit du portfolio (chantier A de la v2 de portfolio-creation, 23/12/2026, problème G07 de
// data/revue-portfolios/RAPPORT.md) : toutes les routes HTML de dist/gabarits/<id>/ (+ 404.html), à 1440, 1024, 768, 390
// et 360, en mouvement normal et réduit, fenêtre aux positions 0/50/100 % et pleine page, plus 5 positions de chaque
// section épinglée (pin-spacer GSAP ou sticky plein écran). Écrit les captures (JPEG), des planches PNG par page et
// <dossier>/captures.json.
// Usage : scripts/q.sh cap-<id> node scripts/capture-gabarit.mjs <id-gabarit> --port <p> --out <dossier>
//           [--pages toutes|accueil] [--positions 3] [--largeurs 1440,1024,768,390,360] [--etats normal,reduit]
//           [--paralleles 4]
// Sert lui-même dist/ si rien n'écoute sur le port. Navigateur : launch() de .claude/skills/awwwards/scripts/browser.mjs.
// Ce fichier exporte aussi les aides communes à scripts/controle-gabarit.mjs (routes, serveur, préparation de page,
// détection des épinglages).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BROWSER = path.join(ROOT, '.claude/skills/awwwards/scripts/browser.mjs');
const SERVE = path.join(ROOT, '.claude/skills/awwwards/scripts/serve.mjs');

export async function lancerNavigateur() {
  const { launch } = await import(BROWSER);
  return launch();
}

/** Routes HTML du gabarit : [{route, fichier, nom}] ; la 404 en dernier (route '404.html'). */
export function routesGabarit(id) {
  const base = path.join(ROOT, 'dist/gabarits', id);
  if (!fs.existsSync(base)) throw new Error(`dist/gabarits/${id} absent : construire le gabarit d'abord`);
  const res = [];
  const marche = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) { if (!['_astro', 'photos', 'fonts', 'kyw', 'images', 'img', 'assets'].includes(e.name)) marche(p); continue; }
      if (!e.name.endsWith('.html')) continue;
      const rel = path.relative(base, p).replace(/\\/g, '/');
      if (rel === '404.html') continue;
      const route = '/' + rel.replace(/index\.html$/, '');
      res.push({ route, fichier: rel, nom: nomPage(route) });
    }
  };
  marche(base);
  res.sort((a, b) => (a.route === '/' ? -1 : b.route === '/' ? 1 : a.route.localeCompare(b.route)));
  if (fs.existsSync(path.join(base, '404.html'))) res.push({ route: '404.html', fichier: '404.html', nom: '404' });
  return res;
}
export function nomPage(route) {
  if (route === '/') return 'accueil';
  if (route === '404.html') return '404';
  return route.replace(/^\/|\/$/g, '').replace(/\.html$/, '').replace(/\//g, '-') || 'accueil';
}
export const urlPage = (port, id, route) => `http://127.0.0.1:${port}/gabarits/${id}${route === '404.html' ? '/404.html' : route}`;

/** Sert dist/ sur le port si rien n'y répond. Rend le serveur créé (à fermer) ou null. */
export async function assurerServeur(port) {
  try { const r = await fetch(`http://127.0.0.1:${port}/`, { signal: AbortSignal.timeout(2000) }); if (r.status) return null; } catch {}
  const { serve } = await import(SERVE);
  return serve(path.join(ROOT, 'dist'), port);
}

/** Défilement robuste : scrollTop natif, puis molette si la page a détourné le défilement (Lenis…). */
export async function defiler(page, y) {
  await page.evaluate((y) => { document.scrollingElement.scrollTop = y; window.scrollTo(0, y); }, y);
  await page.waitForTimeout(120);
  const reel = await page.evaluate(() => window.scrollY);
  if (y > 50 && reel < y * 0.5) { for (let k = 0; k < 6; k++) { await page.mouse.wheel(0, Math.round((y - reel) / 6)); await page.waitForTimeout(80); } }
}
export const hauteurDoc = (page) => page.evaluate(() => Math.max(document.body.scrollHeight, document.documentElement.scrollHeight));

/** Charge la page, attend la fin d'un éventuel loader (≤ 5 s), déclenche les apparitions au défilement, revient en haut. */
export async function preparerPage(page, url, { revele = true, attente = 1200 } = {}) {
  await page.goto(url, { waitUntil: 'load', timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(attente);
  for (let t = 0; t < 16; t++) {
    const voile = await page.evaluate(() => {
      const e = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
      for (let a = e; a && a !== document.body; a = a.parentElement) {
        const cs = getComputedStyle(a); const r = a.getBoundingClientRect();
        if (cs.position === 'fixed' && r.width >= innerWidth * 0.9 && r.height >= innerHeight * 0.9 && (parseInt(cs.zIndex) || 0) >= 10 && parseFloat(cs.opacity) > 0.5 && !a.querySelector('a[href],nav')) return true;
      }
      return false;
    }).catch(() => false);
    if (!voile) break;
    await page.waitForTimeout(300);
  }
  if (revele) {
    const H = await hauteurDoc(page); const vh = page.viewportSize().height;
    for (let y = 0; y < H; y += Math.round(vh * 0.75)) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(90); }
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await page.waitForTimeout(250);
    await defiler(page, 0); await page.waitForTimeout(450);
  }
}

/** Dans la page : sections épinglées (pin-spacer GSAP, sticky ≥ 80 % de l'écran). [{type, sel, haut, course, hauteurEl}] */
export const SONDE_EPINGLES = () => {
  const sel = (el) => { const p = []; let e = el; while (e && e.nodeType === 1 && p.length < 3 && e !== document.body) { let s = e.tagName.toLowerCase(); if (e.id) { p.unshift(s + '#' + e.id); break; } const c = [...e.classList].filter((x) => !/^astro-|^is-/.test(x)).slice(0, 2).join('.'); if (c) s += '.' + c; p.unshift(s); e = e.parentElement; } return p.join(' > '); };
  const vh = innerHeight, res = [];
  for (const sp of document.querySelectorAll('.pin-spacer')) {
    const c = sp.firstElementChild; if (!c) continue;
    const course = sp.offsetHeight - c.offsetHeight; if (course < 60) continue;
    res.push({ type: 'gsap', sel: sel(c), haut: Math.round(sp.getBoundingClientRect().top + scrollY), course: Math.round(course), hauteurEl: c.offsetHeight });
  }
  for (const el of document.body.querySelectorAll('*')) {
    if (el.closest('.pin-spacer')) continue;
    const cs = getComputedStyle(el); if (cs.position !== 'sticky') continue;
    if (/^(HEADER|NAV)$/.test(el.tagName) || el.closest('header,nav,[role=banner]')) continue;
    const h = el.offsetHeight; if (h < vh * 0.8) continue;
    const p = el.parentElement; if (!p || p === document.body) continue;
    const course = p.offsetHeight - h; if (course < 60) continue;
    if (p.offsetHeight > document.documentElement.scrollHeight * 0.7) continue; // fond collant de toute la page
    res.push({ type: 'sticky', sel: sel(el), haut: Math.round(p.getBoundingClientRect().top + scrollY), course: Math.round(course), hauteurEl: h });
  }
  return res;
};

// ---------------------------------------------------------------- captures
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };

async function pool(taches, n) {
  const res = []; let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, taches.length) }, async () => { while (i < taches.length) { const k = i++; res[k] = await taches[k](); } }));
  return res;
}

async function planche(sharp, lignes, sortie, hauteurVignette = 240) {
  // lignes : [{titre, fichiers: [chemin…]}] → une rangée par ligne, vignettes à hauteur fixe, titre à gauche
  const marge = 8, titreL = 150, comp = []; let y = marge, largeurMax = 0;
  for (const l of lignes) {
    let x = titreL;
    for (const f of l.fichiers) {
      if (!f || !fs.existsSync(f)) continue;
      const buf = await sharp(f).resize({ height: hauteurVignette }).png().toBuffer();
      const m = await sharp(buf).metadata();
      comp.push({ input: buf, left: x, top: y }); x += m.width + marge;
    }
    const txt = l.titre.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    comp.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${titreL - 6}" height="40"><text x="4" y="24" font-family="sans-serif" font-size="15" fill="#111">${txt}</text></svg>`), left: 0, top: y });
    largeurMax = Math.max(largeurMax, x); y += hauteurVignette + marge;
  }
  if (!comp.length) return null;
  await sharp({ create: { width: Math.max(largeurMax, 400), height: y, channels: 3, background: '#e9e9e6' } }).composite(comp).png().toFile(sortie);
  return sortie;
}

async function principal() {
  const id = args.find((a, i) => !a.startsWith('--') && !(args[i - 1] || '').startsWith('--'));
  const port = Number(opt('port', 0)); const out = opt('out', null);
  if (!id || !port || !out) { console.error('usage : node scripts/capture-gabarit.mjs <id-gabarit> --port <p> --out <dossier> [--pages toutes|accueil] [--positions 3]'); process.exit(2); }
  const t0 = Date.now();
  const nbPos = Math.max(1, Number(opt('positions', 3)));
  const largeurs = opt('largeurs', '1440,1024,768,390,360').split(',').map(Number);
  const etats = opt('etats', 'normal,reduit').split(',');
  let routes = routesGabarit(id);
  if (opt('pages', 'toutes') === 'accueil') routes = routes.filter((r) => r.route === '/');
  fs.mkdirSync(out, { recursive: true });
  const serveur = await assurerServeur(port);
  const browser = await lancerNavigateur();
  const sharp = (await import('sharp')).default;
  const manifeste = { gabarit: id, date: new Date().toISOString(), base: urlPage(port, id, '/'), largeurs, etats, positions: nbPos, pages: [], planches: [], erreurs: [] };
  const parPage = Object.fromEntries(routes.map((r) => [r.nom, { route: r.route, nom: r.nom, captures: {} }]));
  const taches = [];
  for (const r of routes) for (const W of largeurs) for (const etat of etats) taches.push(async () => {
    const H = W >= 1000 ? 900 : W >= 700 ? 1024 : 844; const mobile = W < 800;
    const dir = path.join(out, r.nom); fs.mkdirSync(dir, { recursive: true });
    const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, locale: 'fr-BE', reducedMotion: etat === 'reduit' ? 'reduce' : 'no-preference' });
    const page = await ctx.newPage();
    const rec = { fenetre: [], pleine: null, epingles: [] };
    try {
      await preparerPage(page, urlPage(port, id, r.route));
      const total = await hauteurDoc(page);
      for (let k = 0; k < nbPos; k++) {
        const pct = nbPos === 1 ? 0 : Math.round((100 * k) / (nbPos - 1));
        await defiler(page, Math.round(((total - H) * pct) / 100)); await page.waitForTimeout(450);
        const f = path.join(dir, `${W}-${etat}-p${pct}.jpg`);
        await page.screenshot({ path: f, type: 'jpeg', quality: 72 }); rec.fenetre.push(path.relative(out, f));
      }
      const pins = await page.evaluate(SONDE_EPINGLES);
      for (const [n, pin] of pins.slice(0, 6).entries()) {
        const fichiers = [];
        for (const pct of [0, 25, 50, 75, 100]) {
          await defiler(page, Math.round(pin.haut + (pin.course * pct) / 100)); await page.waitForTimeout(400);
          const f = path.join(dir, `${W}-${etat}-pin${n + 1}-${pct}.jpg`);
          await page.screenshot({ path: f, type: 'jpeg', quality: 72 }); fichiers.push(path.relative(out, f));
        }
        rec.epingles.push({ ...pin, fichiers });
      }
      await defiler(page, 0); await page.waitForTimeout(300);
      const fp = path.join(dir, `${W}-${etat}-pleine.jpg`);
      await page.screenshot({ path: fp, type: 'jpeg', quality: 60, fullPage: true }).then(() => { rec.pleine = path.relative(out, fp); }).catch((e) => manifeste.erreurs.push(`${r.nom} ${W} ${etat} pleine : ${e.message.slice(0, 120)}`));
    } catch (e) { manifeste.erreurs.push(`${r.nom} ${W} ${etat} : ${e.message.slice(0, 160)}`); }
    await ctx.close();
    (parPage[r.nom].captures[W] ||= {})[etat] = rec;
  });
  await pool(taches, Number(opt('paralleles', 4)));
  await browser.close();
  if (serveur) serveur.close();

  // planches : fenêtres (rangées = largeurs), épinglages (rangées = largeur × pin), pleines pages (une colonne par largeur)
  const P = (f) => (f ? path.join(out, f) : null);
  for (const r of routes) {
    const pg = parPage[r.nom]; manifeste.pages.push(pg);
    for (const etat of etats) {
      const lignes = largeurs.map((W) => ({ titre: `${W} ${etat}`, fichiers: (pg.captures[W]?.[etat]?.fenetre || []).map(P) }));
      const f1 = await planche(sharp, lignes, path.join(out, `planche-${r.nom}-${etat}.png`), 240).catch(() => null);
      if (f1) manifeste.planches.push(path.relative(out, f1));
      const lp = [];
      for (const W of largeurs) for (const [n, pin] of (pg.captures[W]?.[etat]?.epingles || []).entries()) lp.push({ titre: `${W} pin${n + 1} ${Math.round(pin.course / (W >= 1000 ? 900 : W >= 700 ? 1024 : 844) * 100)}vh`, fichiers: pin.fichiers.map(P) });
      if (lp.length) { const f2 = await planche(sharp, lp, path.join(out, `planche-${r.nom}-${etat}-epingles.png`), 220).catch(() => null); if (f2) manifeste.planches.push(path.relative(out, f2)); }
      // pleines pages : coupées à 2 400 px de haut après réduction
      const comp = []; let x = 8, hMax = 0;
      for (const W of largeurs) {
        const f = P(pg.captures[W]?.[etat]?.pleine); if (!f || !fs.existsSync(f)) continue;
        const larg = W >= 1000 ? 288 : W >= 700 ? 230 : 180;
        let img = sharp(f).resize({ width: larg }); const buf = await img.png().toBuffer(); const m = await sharp(buf).metadata();
        const h = Math.min(m.height, 2400); const crop = await sharp(buf).extract({ left: 0, top: 0, width: m.width, height: h }).png().toBuffer();
        comp.push({ input: crop, left: x, top: 8 }); x += m.width + 8; hMax = Math.max(hMax, h);
      }
      if (comp.length) { const f3 = path.join(out, `planche-${r.nom}-${etat}-pleine.png`); await sharp({ create: { width: x, height: hMax + 16, channels: 3, background: '#e9e9e6' } }).composite(comp).png().toFile(f3); manifeste.planches.push(path.relative(out, f3)); }
    }
  }
  manifeste.duree_s = Math.round((Date.now() - t0) / 1000);
  fs.writeFileSync(path.join(out, 'captures.json'), JSON.stringify(manifeste, null, 1));
  const nb = manifeste.pages.reduce((s, p) => s + Object.values(p.captures).reduce((s2, e) => s2 + Object.values(e).reduce((s3, x) => s3 + x.fenetre.length + (x.pleine ? 1 : 0) + x.epingles.reduce((s4, q) => s4 + q.fichiers.length, 0), 0), 0), 0);
  console.log(`${id} : ${routes.length} pages, ${nb} captures, ${manifeste.planches.length} planches, ${manifeste.erreurs.length} erreurs, ${manifeste.duree_s} s → ${path.join(out, 'captures.json')}`);
  for (const e of manifeste.erreurs.slice(0, 5)) console.log('  ! ' + e);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await principal();
