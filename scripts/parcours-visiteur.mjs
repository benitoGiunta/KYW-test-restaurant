#!/usr/bin/env node
// Parcours visiteur (correction approche 7, 01/01/2027, demande du porteur : « l'agent de vérification ne navigue pas
// réellement sur le site »). Simule un vrai visiteur sur iPhone, iPad (portrait et paysage) et PC (1440 et 1280) :
// ouvre l'accueil, ouvre et ferme le menu, clique chaque lien interne, revient en arrière, fait défiler lentement,
// suit les ancres, contrôle les liens d'appel, d'e-mail et de réservation, remplit et envoie les formulaires (requêtes
// externes bloquées : rien ne part), mesure les zones à toucher. Chaque défaut a une capture d'écran.
// Limite : Chromium déguisé (taille, densité, tactile, identité d'iPhone/iPad), pas le moteur de Safari.
// Usage : node scripts/parcours-visiteur.mjs <url de base du site, ex. http://127.0.0.1:9700/slug/variante/> --out <dossier>
//         [--appareils iphone,ipad-portrait,ipad-paysage,pc,pc-1280] [--pages 8]
// Sortie : <dossier>/parcours.json + <dossier>/<appareil>/dNN.png ; code 0 (le JSON dit le nombre de défauts).
import fs from 'node:fs';
import path from 'node:path';
import { launch } from '../.claude/skills/awwwards/scripts/browser.mjs';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const base = args.find((a) => /^https?:/.test(a));
const out = opt('out', null);
if (!base || !out) { console.error('usage : node scripts/parcours-visiteur.mjs <url> --out <dossier>'); process.exit(1); }
const MAXPAGES = Number(opt('pages', 8));
const UA_IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const UA_IPAD = 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const APPAREILS = {
  'iphone': { viewport: { width: 393, height: 659 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, userAgent: UA_IPHONE },
  'ipad-portrait': { viewport: { width: 834, height: 1194 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA_IPAD },
  'ipad-paysage': { viewport: { width: 1194, height: 834 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: UA_IPAD },
  'pc': { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  'pc-1280': { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
};
const choisis = opt('appareils', Object.keys(APPAREILS).join(',')).split(',');
const baseURL = new URL(base);
const prefixe = baseURL.pathname.endsWith('/') ? baseURL.pathname : baseURL.pathname + '/';
const interne = (u) => { try { const x = new URL(u, base); return x.origin === baseURL.origin && x.pathname.startsWith(prefixe); } catch { return false; } };
const cle = (u) => { const x = new URL(u, base); return x.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/'); };
const court = (u) => cle(u).slice(prefixe.length) || '(accueil)';

fs.mkdirSync(out, { recursive: true });
const rapport = { url: base, date: new Date().toISOString(), moteur: 'chromium (déguisé)', appareils: [], total: 0 };
const browser = await launch();

async function capture(page, dossier, n, el) {
  const f = path.join(dossier, `d${String(n).padStart(2, '0')}.png`);
  try { if (el) await el.scrollIntoViewIfNeeded({ timeout: 2000 }).catch(() => {}); await page.screenshot({ path: f, timeout: 10000 }); return path.relative(process.cwd(), f); } catch { return null; }
}

// Sondes exécutées dans la page
const SONDE_PAGE = () => {
  const vw = window.innerWidth;
  const r = { titre: document.title.trim(), h1: document.querySelectorAll('h1').length, debordement: Math.max(0, document.documentElement.scrollWidth - vw),
    imagesCassees: [], liens: [], telMail: [], formulaires: document.querySelectorAll('form').length, petitesCibles: [] };
  for (const img of document.images) if (img.complete && img.naturalWidth === 0 && (img.currentSrc || img.src)) r.imagesCassees.push(img.currentSrc || img.src);
  for (const a of document.querySelectorAll('a[href]')) {
    const h = a.getAttribute('href'); const t = (a.innerText || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    if (/^(tel|mailto|sms):/i.test(h)) r.telMail.push({ href: h, texte: t }); else r.liens.push({ href: a.href, brut: h, texte: t, cible: a.target || '' });
  }
  if (window.matchMedia('(pointer: coarse)').matches) {
    for (const el of document.querySelectorAll('a[href], button, [role=button], input:not([type=hidden]), select, textarea')) {
      const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      if (el.closest('p, li p, td, .kyw-footer, footer small')) continue; // lien dans une phrase : règle différente
      const b = el.getBoundingClientRect(); if (b.width === 0 || b.height === 0) continue;
      if (b.width < 32 || b.height < 32) r.petitesCibles.push({ texte: (el.innerText || el.getAttribute('aria-label') || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 40), l: Math.round(b.width), h: Math.round(b.height) });
    }
  }
  return r;
};
// éléments de contenu visibles dans la fenêtre mais transparents (animation d'apparition restée bloquée)
const SONDE_INVISIBLES = () => {
  const res = []; const H = window.innerHeight;
  const opa = (el) => { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none') return 0; o *= parseFloat(cs.opacity); } return o; };
  for (const el of document.querySelectorAll('h1,h2,h3,p,li,img,a.btn,button,figure')) {
    const b = el.getBoundingClientRect(); if (b.width < 20 || b.height < 10 || b.bottom < 40 || b.top > H - 40) continue;
    if (el.tagName !== 'IMG' && !(el.innerText || '').trim()) continue;
    if (el.closest('[aria-hidden=true], dialog:not([open]), nav[hidden]')) continue;
    if (opa(el) < 0.15) res.push((el.innerText || el.alt || el.tagName).trim().replace(/\s+/g, ' ').slice(0, 50));
  }
  return res.slice(0, 5);
};
const SONDE_MENU = () => {
  const vis = (el) => { const cs = getComputedStyle(el); const b = el.getBoundingClientRect(); return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.1 && b.width > 0 && b.height > 0 && b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth; };
  const cands = [...document.querySelectorAll('button, [role=button], a[href="#"], summary')].filter((b) => vis(b) && (b.hasAttribute('aria-expanded') || b.hasAttribute('aria-controls') || /menu|burger|nav|hamb/i.test((b.className && b.className.baseVal !== undefined ? b.className.baseVal : b.className) + ' ' + (b.getAttribute('aria-label') || '') + ' ' + (b.innerText || ''))));
  return cands.length ? cands.map((b, i) => { b.setAttribute('data-parcours-menu', String(i)); return (b.getAttribute('aria-label') || b.innerText || 'bouton').trim().slice(0, 30); }) : [];
};
const LIENS_NAV_VISIBLES = () => [...document.querySelectorAll('nav a[href], header a[href], [role=dialog] a[href], dialog a[href]')].filter((a) => { const cs = getComputedStyle(a); const b = a.getBoundingClientRect(); return cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0.1 && b.width > 0 && b.height > 0 && b.top < innerHeight && b.bottom > 0 && b.left < innerWidth && b.right > 0; }).length;

async function parcourir(nom) {
  const conf = APPAREILS[nom]; if (!conf) return;
  const dossier = path.join(out, nom); fs.mkdirSync(dossier, { recursive: true });
  const ctx = await browser.newContext({ ...conf, locale: 'fr-BE', timezoneId: 'Europe/Brussels' });
  const page = await ctx.newPage();
  const A = { nom, viewport: conf.viewport, tactile: !!conf.hasTouch, pages: [], defauts: [], menu: null, etapes: 0 };
  let n = 0; const erreursJS = []; const reqKO = [];
  page.on('pageerror', (e) => erreursJS.push({ page: court(page.url()), message: String(e.message).slice(0, 200) }));
  page.on('console', (m) => { if (m.type() === 'error') erreursJS.push({ page: court(page.url()), message: m.text().slice(0, 200) }); });
  page.on('response', (r) => { if (r.status() >= 400 && new URL(r.url()).origin === baseURL.origin) reqKO.push({ page: court(page.url()), url: r.url().replace(baseURL.origin, ''), code: r.status() }); });
  const defaut = async (type, gravite, pageNom, description, preuve, el) => { n++; A.defauts.push({ id: `${nom}-${String(n).padStart(2, '0')}`, type, gravite_suggeree: gravite, page: pageNom, description, preuve, capture: await capture(page, dossier, n, el) }); };
  const aller = async (u) => { const r = await page.goto(u, { waitUntil: 'networkidle', timeout: 30000 }).catch((e) => ({ erreur: String(e.message).slice(0, 120) })); await page.waitForTimeout(900); A.etapes++; return r; };

  // 1. Accueil + défilement lent (comme un visiteur : par demi-écrans), animations bloquées
  const r0 = await aller(base);
  if (!r0 || r0.erreur || r0.status() >= 400) { await defaut('fonctionnel', 'bloquant', '(accueil)', "l'accueil ne s'ouvre pas", r0?.erreur || `HTTP ${r0?.status?.()}`); }
  const aVisiter = [cle(base)]; const vues = new Set();
  for (let i = 0; i < aVisiter.length && i < MAXPAGES; i++) {
    const k = aVisiter[i]; if (vues.has(k)) continue; vues.add(k);
    const url = baseURL.origin + k; const pn = court(url);
    if (i > 0) { const r = await aller(url); if (!r || r.erreur || r.status() >= 400) { await defaut('fonctionnel', 'bloquant', pn, 'page inaccessible', r?.erreur || `HTTP ${r?.status?.()}`); continue; } }
    const H = conf.viewport.height; const total = await page.evaluate(() => document.documentElement.scrollHeight);
    const invisibles = new Set();
    for (let y = 0; y < total; y += Math.round(H / 2)) {
      await page.mouse.wheel(0, 0).catch(() => {}); await page.evaluate((v) => window.scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(350);
      if (y % (H * 2) < H / 2) { await page.waitForTimeout(900); for (const t of await page.evaluate(SONDE_INVISIBLES)) invisibles.add(`${t} (y≈${y})`); }
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await page.waitForTimeout(300);
    const s = await page.evaluate(SONDE_PAGE);
    A.pages.push({ page: pn, titre: s.titre, h1: s.h1, hauteur: total, liens: s.liens.length, formulaires: s.formulaires });
    if (!s.titre) await defaut('fonctionnel', 'mineur', pn, 'page sans titre (onglet du navigateur vide)', '<title> vide');
    if (s.h1 !== 1) await defaut('contenu', 'mineur', pn, `${s.h1} titre(s) h1 sur la page (1 attendu)`, `h1=${s.h1}`);
    if (s.debordement > 1) await defaut('disposition', 'important', pn, `la page déborde sur le côté de ${s.debordement} px : le visiteur peut la faire glisser horizontalement`, `scrollWidth - largeur = ${s.debordement}`);
    for (const src of s.imagesCassees.slice(0, 3)) await defaut('fonctionnel', 'important', pn, 'image cassée (ne se charge pas)', src.replace(baseURL.origin, ''));
    if (invisibles.size) await defaut('animation', 'important', pn, 'contenu resté invisible à l\'écran après défilement et attente (animation d\'apparition bloquée ?)', [...invisibles].slice(0, 4).join(' | '));
    for (const t of s.telMail) {
      const ok = /^tel:\+?[\d\s().-]{6,}$/i.test(t.href) || /^mailto:[^@\s]+@[^@\s]+\.[a-z]{2,}/i.test(t.href) || /^sms:/i.test(t.href);
      if (!ok) await defaut('fonctionnel', 'important', pn, `lien d'appel ou d'e-mail mal formé (« ${t.texte} »)`, t.href);
    }
    if (conf.hasTouch && s.petitesCibles.length) await defaut('lisibilite', 'mineur', pn, `${s.petitesCibles.length} bouton(s) ou lien(s) trop petits pour un doigt (< 32 px)`, s.petitesCibles.slice(0, 5).map((c) => `${c.texte} ${c.l}×${c.h}`).join(' | '));
    for (const l of s.liens) {
      if (interne(l.href)) { const k2 = cle(l.href); if (!vues.has(k2) && !aVisiter.includes(k2)) aVisiter.push(k2); }
      if (l.brut === '#' || l.brut === '') await defaut('fonctionnel', 'important', pn, `lien qui ne mène nulle part (« ${l.texte} »)`, `href="${l.brut}"`);
    }
    // ancres de la page : la cible ne doit pas finir cachée sous l'en-tête fixe
    const ancres = s.liens.filter((l) => l.brut.startsWith('#') && l.brut.length > 1 && !/aller au contenu|passer au contenu|skip/i.test(l.texte)).slice(0, 4);
    for (const a of ancres) {
      const res = await page.evaluate((h) => {
        const cible = document.getElementById(decodeURIComponent(h.slice(1))); if (!cible) return { absente: true };
        const lien = [...document.querySelectorAll(`a[href="${h}"]`)].find((x) => x.getBoundingClientRect().width > 0); if (!lien) return { cache: true };
        lien.click(); return { ok: true };
      }, a.brut);
      if (res.absente) { await defaut('fonctionnel', 'important', pn, `ancre vers une section qui n'existe pas (« ${a.texte} »)`, a.brut); continue; }
      if (!res.ok) continue;
      await page.waitForTimeout(1200);
      const cache = await page.evaluate((h) => {
        const c = document.getElementById(decodeURIComponent(h.slice(1))); const top = c.getBoundingClientRect().top;
        const fixes = [...document.querySelectorAll('header, nav, [class*=header], [class*=nav]')].filter((e) => { const cs = getComputedStyle(e); return (cs.position === 'fixed' || cs.position === 'sticky') && e.getBoundingClientRect().top <= 0 + 2; });
        const h2 = Math.max(0, ...fixes.map((e) => e.getBoundingClientRect().bottom)); return { top: Math.round(top), entete: Math.round(h2) };
      }, a.brut);
      if (cache.entete > 0 && cache.top < cache.entete - 4) await defaut('disposition', 'mineur', pn, `l'ancre « ${a.texte} » amène le titre de la section sous l'en-tête fixe`, `haut de la section ${cache.top} px, bas de l'en-tête ${cache.entete} px`);
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    }
  }
  A.pages_decouvertes = aVisiter.length;
  if (aVisiter.length > MAXPAGES) A.pages_non_visitees = aVisiter.slice(MAXPAGES).map((k) => k.slice(prefixe.length));

  // 2. Menu : l'ouvrir, vérifier des liens visibles, Échap le ferme, puis naviguer par le menu et revenir en arrière
  await aller(base);
  const liensAvant = await page.evaluate(LIENS_NAV_VISIBLES);
  const boutons = await page.evaluate(SONDE_MENU);
  if (!boutons.length) {
    A.menu = { bouton: null, liens_visibles_sans_menu: liensAvant };
    if (liensAvant === 0 && A.pages_decouvertes > 1) await defaut('fonctionnel', 'bloquant', '(accueil)', "aucun menu ni lien de navigation visible en haut de page : le visiteur ne trouve pas les autres pages", `liens de navigation visibles : 0, pages du site : ${A.pages_decouvertes}`);
  } else {
    const btn = page.locator('[data-parcours-menu="0"]');
    await (conf.hasTouch ? btn.tap({ timeout: 3000 }) : btn.click({ timeout: 3000 })).catch(() => {});
    await page.waitForTimeout(900);
    const liensOuvert = await page.evaluate(LIENS_NAV_VISIBLES);
    const expanded = await btn.getAttribute('aria-expanded').catch(() => null);
    A.menu = { bouton: boutons[0], liens_avant: liensAvant, liens_ouvert: liensOuvert, aria_expanded: expanded };
    if (liensOuvert <= liensAvant && liensAvant < 2) await defaut('fonctionnel', 'bloquant', '(accueil)', `le bouton « ${boutons[0]} » ne fait apparaître aucun lien de navigation`, `liens visibles avant ${liensAvant}, après ${liensOuvert}`);
    else if (liensOuvert > liensAvant) {
      if (expanded === 'false') await defaut('fonctionnel', 'mineur', '(accueil)', 'menu ouvert mais aria-expanded reste à false (lecteurs d\'écran)', 'aria-expanded="false"');
      await page.keyboard.press('Escape'); await page.waitForTimeout(700);
      const apresEchap = await page.evaluate(LIENS_NAV_VISIBLES);
      if (apresEchap > liensAvant && !conf.hasTouch) await defaut('fonctionnel', 'mineur', '(accueil)', 'la touche Échap ne ferme pas le menu', `liens visibles après Échap ${apresEchap}`);
      // navigation par le menu (rouvert si besoin)
      if (apresEchap <= liensAvant) { await (conf.hasTouch ? btn.tap({ timeout: 3000 }) : btn.click({ timeout: 3000 })).catch(() => {}); await page.waitForTimeout(800); }
    }
  }
  // clic sur un lien de navigation interne visible (menu ouvert ou barre), puis retour arrière
  const cibleNav = await page.evaluate((pre) => { const l = [...document.querySelectorAll('nav a[href], header a[href], [role=dialog] a[href], dialog a[href]')].find((a) => { const b = a.getBoundingClientRect(); const u = new URL(a.href, location.href); return b.width > 0 && b.height > 0 && b.top < innerHeight && b.bottom > 0 && u.pathname.startsWith(pre) && u.pathname.replace(/\/?$/, '/') !== location.pathname.replace(/\/?$/, '/') && !a.getAttribute('href').startsWith('#'); }); if (!l) return null; l.setAttribute('data-parcours-nav', '1'); return { href: l.href, texte: (l.innerText || '').trim().slice(0, 40) }; }, prefixe);
  if (cibleNav) {
    const avant = page.url(); const lien = page.locator('[data-parcours-nav="1"]');
    await Promise.all([page.waitForLoadState('networkidle').catch(() => {}), (conf.hasTouch ? lien.tap({ timeout: 4000 }) : lien.click({ timeout: 4000 })).catch(async () => { await defaut('fonctionnel', 'important', '(accueil)', `le lien de menu « ${cibleNav.texte} » n'est pas cliquable (recouvert par un autre élément ?)`, cibleNav.href.replace(baseURL.origin, '')); })]);
    await page.waitForTimeout(1200); A.etapes++;
    if (cle(page.url()) !== cle(cibleNav.href) && !cibleNav.href.includes('#')) await defaut('fonctionnel', 'important', '(accueil)', `le clic sur « ${cibleNav.texte} » n'ouvre pas la page attendue`, `attendu ${court(cibleNav.href)}, obtenu ${court(page.url())}`);
    await page.goBack({ waitUntil: 'networkidle' }).catch(() => {}); await page.waitForTimeout(900); A.etapes++;
    if (cle(page.url()) !== cle(avant)) await defaut('fonctionnel', 'important', court(cibleNav.href), 'le retour arrière ne ramène pas à la page précédente', `obtenu ${court(page.url())}`);
    const ouvert = await page.evaluate(LIENS_NAV_VISIBLES);
    if (A.menu?.liens_ouvert > A.menu?.liens_avant && ouvert >= A.menu.liens_ouvert && conf.hasTouch) await defaut('disposition', 'mineur', '(accueil)', 'après retour arrière, le menu est resté ouvert par-dessus la page', `liens visibles ${ouvert}`);
  }

  // 3. Formulaires : remplis et envoyés, requêtes externes bloquées (rien ne part)
  await ctx.route((u) => new URL(u.toString()).origin !== baseURL.origin, (r) => r.abort());
  for (const k of [...vues]) {
    const url = baseURL.origin + k; const pn = court(url);
    if (!A.pages.find((p) => p.page === pn && p.formulaires)) continue;
    await aller(url);
    const nf = await page.evaluate(() => document.querySelectorAll('form').length);
    for (let f = 0; f < Math.min(nf, 2); f++) {
      const info = await page.evaluate((i) => {
        const form = document.querySelectorAll('form')[i]; const vals = { email: 'visiteur.test@example.com', tel: '+32 470 00 00 00', number: '2', date: new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10), time: '19:30', text: 'Visiteur Test', textarea: 'Message de test du parcours visiteur.' };
        let remplis = 0;
        for (const el of form.querySelectorAll('input, textarea, select')) {
          const t = (el.type || el.tagName).toLowerCase(); if (['hidden', 'submit', 'button', 'reset', 'file'].includes(t)) continue;
          if (t === 'checkbox' || t === 'radio') { if (el.required || t === 'radio') el.checked = true; continue; }
          if (el.tagName === 'SELECT') { if (el.options.length > 1) el.selectedIndex = 1; }
          else el.value = vals[t] || (el.tagName === 'TEXTAREA' ? vals.textarea : vals.text);
          el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); remplis++;
        }
        const sub = form.querySelector('button[type=submit], input[type=submit], button:not([type])');
        if (sub) sub.setAttribute('data-parcours-envoi', String(i));
        return { remplis, action: form.getAttribute('action') || '', envoi: !!sub, texteAvant: document.body.innerText.length, recherche: form.getAttribute('role') === 'search' || (!!form.querySelector('input[type=search]') && !form.querySelector('textarea, input[type=email], input[type=tel]')) };
      }, f);
      if (info.recherche) {
        const r = await page.evaluate(async (i) => {
          const form = document.querySelectorAll('form')[i]; form.hidden = false; const inp = form.querySelector('input[type=search], input');
          const vis = () => [...document.querySelectorAll('main li, main article, main h3, main tr, main .plat, main [class*=item]')].filter((e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden').length;
          const mots = (document.querySelector('main')?.innerText || '').match(/[A-Za-zÀ-ÿ]{6,}/g) || []; const mot = mots[Math.floor(mots.length / 2)] || 'test';
          const avant = vis(); inp.value = mot; inp.dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 700));
          const apres = vis(); const statut = (form.querySelector('[role=status]')?.innerText || '').trim();
          inp.value = ''; inp.dispatchEvent(new Event('input', { bubbles: true })); return { mot, avant, apres, statut };
        }, f);
        A.etapes++;
        if (r.avant === r.apres && !r.statut) await defaut('fonctionnel', 'important', pn, `la recherche du formulaire ${f + 1} ne réagit pas quand on tape un mot de la page`, `mot « ${r.mot} », éléments visibles ${r.avant} → ${r.apres}, aucun message`);
        continue;
      }
      if (!info.envoi) { await defaut('fonctionnel', 'important', pn, `formulaire ${f + 1} sans bouton d'envoi`, `${info.remplis} champ(s)`); continue; }
      const avant = page.url();
      await page.locator(`[data-parcours-envoi="${f}"]`).click({ timeout: 3000 }).catch(() => {});
      await page.waitForTimeout(1800); A.etapes++;
      const apres = await page.evaluate((t0) => {
        const msg = [...document.querySelectorAll('[role=status], [role=alert], [aria-live], .merci, .success, .confirmation, output')].map((e) => e.innerText.trim()).filter(Boolean).join(' | ').slice(0, 160);
        return { msg, delta: document.body.innerText.length - t0, titre: document.title };
      }, info.texteAvant);
      const navigue = page.url() !== avant;
      const erreur = navigue && (/404|erreur|error/i.test(apres.titre));
      if (erreur) await defaut('fonctionnel', 'bloquant', pn, `l'envoi du formulaire ${f + 1} mène à une page d'erreur`, `${court(page.url())} « ${apres.titre} »`);
      else if (!navigue && !apres.msg && Math.abs(apres.delta) < 15) await defaut('fonctionnel', 'important', pn, `après envoi du formulaire ${f + 1}, le visiteur n'a aucun retour (ni message, ni page de confirmation)`, `action="${info.action}", ${info.remplis} champ(s) remplis`);
      if (navigue) await page.goBack({ waitUntil: 'networkidle' }).catch(() => {});
    }
  }
  await ctx.unroute('**').catch(() => {});

  // 4. Liens externes de réservation et d'appel repérés (vérifiés hors navigateur, sans les suivre)
  const externes = new Map();
  for (const k of vues) { await aller(baseURL.origin + k).catch(() => {}); for (const l of (await page.evaluate(SONDE_PAGE)).liens) if (!interne(l.href) && /^https?:/.test(l.href) && /reserv|book|table|zenchef|resy|thefork|lafourchette|commande|order|uber|deliveroo|takeaway|maps|google/i.test(l.href + ' ' + l.texte)) externes.set(l.href, { texte: l.texte, page: court(baseURL.origin + k) }); }
  A.liens_externes_cles = [...externes.entries()].slice(0, 12).map(([href, v]) => ({ href, ...v }));

  for (const e of erreursJS.slice(0, 5)) await defaut('fonctionnel', 'important', e.page, 'erreur JavaScript dans la console', e.message);
  const vu = new Set(); for (const q of reqKO) { if (vu.has(q.url)) continue; vu.add(q.url); if (vu.size > 5) break; await defaut('fonctionnel', 'important', q.page, `ressource du site introuvable (HTTP ${q.code})`, q.url); }
  rapport.appareils.push(A); rapport.total += A.defauts.length;
  await ctx.close();
  console.log(`${nom} : ${A.pages.length} page(s), ${A.etapes} étapes, ${A.defauts.length} défaut(s)`);
}
await Promise.all(choisis.map((n) => parcourir(n)));
rapport.appareils.sort((a, b) => choisis.indexOf(a.nom) - choisis.indexOf(b.nom));
await browser.close();
// défauts identiques sur plusieurs appareils : regroupés pour l'agent (un défaut répété = un problème)
const groupes = {};
for (const a of rapport.appareils) for (const d of a.defauts) { const desc = d.description.replace(/^\d+ bouton/, 'N bouton'); const k = `${d.type}|${desc}`; (groupes[k] ||= { type: d.type, gravite_suggeree: d.gravite_suggeree, description: desc, pages: [], appareils: [], preuves: [], captures: [] }); const g = groupes[k]; if (!g.pages.includes(d.page)) g.pages.push(d.page); if (!g.appareils.includes(a.nom)) g.appareils.push(a.nom); g.preuves.push(d.preuve); if (d.capture) g.captures.push(d.capture); }
rapport.defauts_regroupes = Object.values(groupes).map((g, i) => ({ id: `P${String(i + 1).padStart(2, '0')}`, ...g, preuves: [...new Set(g.preuves)].slice(0, 3), captures: g.captures.slice(0, 2) }));
fs.writeFileSync(path.join(out, 'parcours.json'), JSON.stringify(rapport, null, 1));
console.log(`total : ${rapport.total} défaut(s) brut(s), ${rapport.defauts_regroupes.length} regroupé(s) → ${path.join(out, 'parcours.json')}`);
