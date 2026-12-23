#!/usr/bin/env node
// Planche des heros d'une collection (chantier A de la v2 de portfolio-creation, 23/12/2026, problème G09) :
// capture l'accueil de chaque gabarit dist/gabarits/<slug>-*/ à 1440×900 et 390×844, compose deux planches PNG
// (bureau, mobile) et heros.json : par gabarit, couleur de fond moyenne, teinte d'accent dominante, présence d'une photo
// dans le premier écran, photo d'ouverture (nom de fichier sans empreinte ni suffixe de taille).
// Usage : scripts/q.sh heros-<slug> node scripts/planche-heros.mjs <slug> --port <p> --out <dossier> [--attente 2500]
// Collection restaurants (gabarits sans préfixe) : slug « restaurants » (liste lue dans data/portfolio/directions.json).
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, lancerNavigateur, assurerServeur, urlPage } from './capture-gabarit.mjs';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const slug = args.find((a, i) => !a.startsWith('--') && !(args[i - 1] || '').startsWith('--'));
const port = Number(opt('port', 0)); const out = opt('out', null); const attente = Number(opt('attente', 2500));
if (!slug || !port || !out) { console.error('usage : node scripts/planche-heros.mjs <slug> --port <p> --out <dossier>'); process.exit(2); }
const t0 = Date.now();
const distG = path.join(ROOT, 'dist/gabarits');
let ids = fs.readdirSync(distG).filter((d) => d.startsWith(slug + '-') && fs.existsSync(path.join(distG, d, 'index.html'))).sort();
if (!ids.length && /^(restaurants?|portfolio)$/.test(slug)) {
  const dj = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/portfolio/directions.json'), 'utf8'));
  ids = dj.directions.map((d) => d.id).filter((d) => fs.existsSync(path.join(distG, d, 'index.html')));
}
if (!ids.length) { console.error(`aucun gabarit dist/gabarits/${slug}-*`); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
const sharp = (await import('sharp')).default;
const serveur = await assurerServeur(port);
const browser = await lancerNavigateur();

const nomPhoto = (u) => { if (!u) return null; const b = decodeURIComponent(u.split('?')[0].split('/').pop()); return b.replace(/\.[A-Za-z0-9_-]{6,}(?=\.\w+$)/, '').replace(/[-_]\d{3,4}w?(?=\.\w+$)/, '').replace(/\.\w+$/, ''); };

async function analyser(fichier) {
  const { data, info } = await sharp(fichier).resize({ width: 240 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let r = 0, g = 0, b = 0; const n = info.width * info.height; const teintes = new Array(24).fill(0); const somme = Array.from({ length: 24 }, () => [0, 0, 0]);
  for (let i = 0; i < data.length; i += 3) {
    const R = data[i], G = data[i + 1], B = data[i + 2]; r += R; g += G; b += B;
    const mx = Math.max(R, G, B), mn = Math.min(R, G, B), s = mx ? (mx - mn) / mx : 0, v = mx / 255;
    if (s < 0.35 || v < 0.25) continue;
    let h = mx === mn ? 0 : mx === R ? ((G - B) / (mx - mn)) % 6 : mx === G ? (B - R) / (mx - mn) + 2 : (R - G) / (mx - mn) + 4;
    h = (h * 60 + 360) % 360; const k = Math.floor(h / 15); teintes[k]++; somme[k][0] += R; somme[k][1] += G; somme[k][2] += B;
  }
  const hex = (a) => '#' + a.map((x) => Math.round(x).toString(16).padStart(2, '0')).join('');
  const k = teintes.indexOf(Math.max(...teintes)); const part = teintes[k] / n;
  return { fond_moyen: hex([r / n, g / n, b / n]), accent: part > 0.01 ? { teinte: k * 15 + 7, couleur: hex(somme[k].map((x) => x / teintes[k])), part: Math.round(part * 1000) / 1000 } : null };
}

const resultats = [];
for (const id of ids) {
  const rec = { gabarit: id };
  for (const [W, H, cle] of [[1440, 900, 'bureau'], [390, 844, 'mobile']]) {
    const mobile = W < 800;
    const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile, locale: 'fr-BE' });
    const page = await ctx.newPage();
    try {
      await page.goto(urlPage(port, id, '/'), { waitUntil: 'load', timeout: 30000 }).catch(() => {});
      await page.waitForTimeout(attente);
      const f = path.join(out, `${id}-${cle}.png`);
      await page.screenshot({ path: f });
      rec[cle] = { capture: path.relative(out, f), ...(await analyser(f)) };
      rec[cle].photos = await page.evaluate(() => {
        const vw = innerWidth, vh = innerHeight, res = [];
        const vis = (el) => { for (let a = el; a; a = a.parentElement) { const c = getComputedStyle(a); if (c.display === 'none' || c.visibility === 'hidden' || parseFloat(c.opacity) < 0.15) return false; } return true; };
        const aire = (r) => Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
        for (const im of document.querySelectorAll('img,video')) {
          const r = im.getBoundingClientRect(); const a = aire(r); if (a < vw * vh * 0.04 || !vis(im)) continue;
          const nw = im.naturalWidth || im.videoWidth || 0; if (nw && nw < 200) continue;
          if (/\.svg(\?|$)/.test(im.currentSrc || im.src || '')) continue;
          res.push({ src: im.currentSrc || im.src || im.poster || '', part: Math.round((a / (vw * vh)) * 100) / 100 });
        }
        for (const el of document.querySelectorAll('body *')) {
          const bg = getComputedStyle(el).backgroundImage; if (!bg || !/url\(/.test(bg) || /\.svg|data:image\/svg/.test(bg)) continue;
          const r = el.getBoundingClientRect(); const a = aire(r); if (a < vw * vh * 0.04 || !vis(el)) continue;
          res.push({ src: bg.match(/url\("?([^")]+)"?\)/)[1], part: Math.round((a / (vw * vh)) * 100) / 100 });
        }
        return res.sort((x, y) => y.part - x.part).slice(0, 5);
      });
      rec[cle].photo = rec[cle].photos.reduce((t, p) => t + p.part, 0) >= 0.12; // photos visibles ≥ 12 % du premier écran
      rec[cle].photo_ouverture = rec[cle].photos.length ? nomPhoto(rec[cle].photos[0].src) : null;
      rec[cle].photos = rec[cle].photos.map((p) => ({ fichier: nomPhoto(p.src), part: p.part }));
    } catch (e) { rec[cle] = { erreur: e.message.slice(0, 160) }; }
    await ctx.close();
  }
  resultats.push(rec);
}
await browser.close();
if (serveur) serveur.close();

// planches : bureau 4 colonnes de 400 px, mobile 8 colonnes de 160 px, légende sous chaque vignette
async function grille(cle, larg, cols) {
  const items = resultats.filter((r) => r[cle]?.capture);
  const vign = []; for (const r of items) { const buf = await sharp(path.join(out, r[cle].capture)).resize({ width: larg }).png().toBuffer(); vign.push({ buf, h: (await sharp(buf).metadata()).height, nom: r.gabarit.replace(slug + '-', '') }); }
  const hL = Math.max(...vign.map((v) => v.h)) + 26, m = 10, comp = [];
  vign.forEach((v, i) => {
    const x = m + (i % cols) * (larg + m), y = m + Math.floor(i / cols) * (hL + m);
    comp.push({ input: v.buf, left: x, top: y });
    comp.push({ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${larg}" height="22"><text x="2" y="16" font-family="sans-serif" font-size="14" fill="#111">${v.nom.replace(/&/g, '&amp;')}</text></svg>`), left: x, top: y + v.h + 2 });
  });
  const f = path.join(out, `planche-heros-${cle}.png`);
  await sharp({ create: { width: m + cols * (larg + m), height: m + Math.ceil(vign.length / cols) * (hL + m), channels: 3, background: '#e9e9e6' } }).composite(comp).png().toFile(f);
  return path.relative(out, f);
}
const planches = { bureau: await grille('bureau', 400, 4), mobile: await grille('mobile', 160, 8) };
// paires suspectes : même photo d'ouverture, fonds ou accents proches
const proches = [];
for (let i = 0; i < resultats.length; i++) for (let j = i + 1; j < resultats.length; j++) {
  const a = resultats[i].bureau, b = resultats[j].bureau; if (!a?.fond_moyen || !b?.fond_moyen) continue;
  const d = (x, y) => { const p = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16)); const [u, v] = [p(x), p(y)]; return Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]); };
  const motifs = [];
  if (a.photo_ouverture && a.photo_ouverture === b.photo_ouverture) motifs.push(`même photo d'ouverture ${a.photo_ouverture}`);
  if (d(a.fond_moyen, b.fond_moyen) < 18 && a.accent && b.accent && Math.abs(a.accent.teinte - b.accent.teinte) <= 15) motifs.push('fond moyen et accent proches');
  if (motifs.length) proches.push({ a: resultats[i].gabarit, b: resultats[j].gabarit, motifs });
}
const res = { slug, date: new Date().toISOString(), planches, gabarits: resultats, paires_proches: proches, duree_s: Math.round((Date.now() - t0) / 1000) };
fs.writeFileSync(path.join(out, 'heros.json'), JSON.stringify(res, null, 1));
console.log(`${slug} : ${resultats.length} heros, ${resultats.filter((r) => r.bureau?.photo).length} avec photo (bureau), ${proches.length} paires proches, ${res.duree_s} s → ${path.join(out, 'heros.json')}`);
for (const p of proches.slice(0, 8)) console.log(`  ~ ${p.a} / ${p.b} : ${p.motifs.join(', ')}`);
