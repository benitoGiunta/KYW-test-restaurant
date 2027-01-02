#!/usr/bin/env node
// Page de relecture (correction approche 8, 02/01/2027) : pour une liste de sites corrigés, une page HTML par site
// trié, chaque problème avec sa gravité, sa catégorie, l'appareil, ce qui l'a trouvé, le problème, la solution, une
// capture de la section concernée (prise sur le dist local après correction) et le lien vers la page en ligne.
// Source : data/review/<slug>/<v>.json (champs problemes[].decision, changement, cible {page, selecteur|texte, appareil}),
// a_verifier[], bords[] ; planches avant/après de data/review/<slug>/relecture/<v>/ si présentes.
// Usage : node scripts/page-relecture.mjs --out <dossier> [--titre "…"] [--annexe fichier.html] <slug>/<variante> …
// Écrit <dossier>/index.html + <dossier>/shots/*.jpg (une image par problème). Aucun réseau hors du serveur local.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { launch } from '../.claude/skills/awwwards/scripts/browser.mjs';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const out = opt('out', null); const titre = opt('titre', 'Relecture des corrections'); const annexe = opt('annexe', null);
const sites = args.filter((a, i) => /^[a-z0-9-]+\/[a-z-]+$/.test(a) && !['--out', '--titre', '--annexe'].includes(args[i - 1]));
if (!out || !sites.length) { console.error('usage : node scripts/page-relecture.mjs --out <dossier> <slug>/<variante> …'); process.exit(1); }
fs.mkdirSync(path.join(out, 'shots'), { recursive: true });
const ENLIGNE = 'https://kyw-test-restaurant.vercel.app';
const D = { iphone: { viewport: { width: 393, height: 659 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 'ipad-portrait': { viewport: { width: 834, height: 1194 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }, 'ipad-paysage': { viewport: { width: 1194, height: 834 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }, pc: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, 'pc-1280': { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 } };
const appareil = (p) => { const s = `${p.cible?.appareil || ''} ${p.viewport || ''}`.toLowerCase(); if (D[p.cible?.appareil]) return p.cible.appareil; if (/ipad|834|tablette.*portrait/.test(s)) return 'ipad-portrait'; if (/1194|paysage/.test(s)) return 'ipad-paysage'; if (/mobile|iphone|390|393|t[ée]l[ée]phone/.test(s)) return 'iphone'; return 'pc'; };
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const port = 9600 + Math.floor(Math.random() * 400);
const srv = spawn('node', ['.claude/skills/awwwards/scripts/serve.mjs', 'dist', '--port', String(port)], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 1500));
const browser = await launch();
const blocs = [];
let nb = 0, nbParcours = 0;
for (const sv of sites) {
  const [slug, v] = sv.split('/');
  const rev = JSON.parse(fs.readFileSync(`data/review/${slug}/${v}.json`, 'utf8'));
  const probs = (rev.problemes || []).slice().sort((a, b) => ['bloquant', 'important', 'mineur'].indexOf(a.gravite) - ['bloquant', 'important', 'mineur'].indexOf(b.gravite));
  const cartes = [];
  for (const p of probs) {
    const dev = appareil(p); const page = (p.cible?.page ?? (p.page === 'accueil' ? '' : p.page) ?? '').replace(/^\/|\/$/g, '');
    const chemin = `${slug}/${v}/${page ? page + '/' : ''}`; const id = `${slug}-${v}-${p.id}`.replace(/[^a-z0-9-]/gi, '-');
    let img = null;
    const ctx = await browser.newContext(D[dev]); const pg = await ctx.newPage();
    try {
      await pg.goto(`http://127.0.0.1:${port}/${chemin}`, { waitUntil: 'networkidle', timeout: 30000 }); await pg.waitForTimeout(1000);
      const h = await pg.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < h; y += 400) { await pg.evaluate((y2) => scrollTo(0, y2), y); await pg.waitForTimeout(50); }
      await pg.evaluate(() => scrollTo(0, 0)); await pg.waitForTimeout(400);
      const W = D[dev].viewport.width, H = D[dev].viewport.height; const f = path.join(out, 'shots', `${id}.jpg`);
      const sel = p.cible?.selecteur; const txt = p.cible?.texte;
      if (/^(\.?header|\.entete|#header|\.site-header)$/.test(sel || '')) await pg.screenshot({ path: f, quality: 78, clip: { x: 0, y: 0, width: W, height: Math.min(260, H) } });
      else if (sel || txt) {
        let el = null; if (sel) { try { el = pg.locator(sel).first(); if (!(await el.count())) el = null; } catch { el = null; } }
        if (!el) el = pg.getByText(txt || sel, { exact: false }).first();
        await el.scrollIntoViewIfNeeded({ timeout: 5000 }); await pg.evaluate(() => scrollBy(0, -140)); await pg.waitForTimeout(900);
        const bb = await el.boundingBox(); const y0 = Math.max(0, bb.y - 160), y1 = Math.min(H, bb.y + bb.height + 220);
        await pg.screenshot({ path: f, quality: 78, clip: { x: 0, y: y0, width: W, height: Math.max(200, y1 - y0) } });
      } else await pg.screenshot({ path: f, quality: 78 });
      img = `shots/${id}.jpg`;
    } catch { try { const f = path.join(out, 'shots', `${id}.jpg`); await pg.screenshot({ path: f, quality: 78 }); img = `shots/${id}.jpg`; } catch {} }
    await ctx.close();
    const dec = p.decision || 'corrige'; if (dec === 'corrige') nb++; if ((p.source || '').includes('parcours')) nbParcours++;
    cartes.push(`<article class="pb ${esc(dec)}"><div class="tags"><span class="g ${esc(p.gravite)}">${esc(p.gravite)}</span><span>${esc(p.categorie)}</span><span>${esc(p.viewport || dev)}</span><span>trouvé par : ${esc(p.source || 'captures')}</span>${dec !== 'corrige' ? `<span class="d">${esc(dec)}</span>` : ''}</div>
<div class="cols"><div><h4>Problème</h4><p>${esc(p.description || p.titre)}</p><h4>${dec === 'corrige' ? 'Solution' : 'Décision'}</h4><p>${esc(p.changement || p.suggestion || '')}</p><a class="lien" href="${ENLIGNE}/${chemin}" target="_blank" rel="noopener">Voir la page ${esc(page || 'accueil')} ↗</a></div>${img ? `<a href="${img}" target="_blank"><img loading="lazy" src="${img}" alt="Section concernée : ${esc(p.titre || p.id)}"></a>` : ''}</div></article>`);
  }
  const av = (rev.a_verifier || []).map((x) => `<li>${esc(typeof x === 'string' ? x : `${x.sujet} : ${x.valeur_site ?? ''}${x.raison ? ' (' + x.raison + ')' : ''}`)}</li>`).join('');
  const bo = (rev.bords || []).filter((b) => b.decision !== 'corrige').map((b) => `<li>${esc(b.id)} · ${esc(b.decision)} : ${esc(b.raison || '')}</li>`).join('');
  blocs.push(`<section class="site"><header><h2>${esc(rev.restaurant || slug)} <small>${esc(v)}</small></h2><p>${probs.length} problème(s) · statut ${esc(rev.statut || '')}</p><a href="${ENLIGNE}/${slug}/${v}/" target="_blank" rel="noopener">Ouvrir le site ↗</a></header>${cartes.join('')}${av ? `<div class="enc"><h4>À vérifier par toi</h4><ul>${av}</ul></div>` : ''}${bo ? `<div class="enc gris"><h4>Bords : écartés ou refusés</h4><ul>${bo}</ul></div>` : ''}</section>`);
}
await browser.close(); srv.kill();
const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${esc(titre)}</title><style>
:root{--ardoise:#1f2a30;--peche:#f4b393;--clair:#f6f3ee;--rouge:#c0392b;--ambre:#c7831d;--vert:#2f7d5b}
*{box-sizing:border-box}body{margin:0;font:16px/1.5 system-ui,sans-serif;background:var(--clair);color:var(--ardoise)}
.top{background:var(--ardoise);color:#fff;padding:20px 24px}.top h1{margin:0;font-size:22px}.tabs{display:flex;gap:8px;margin-top:14px}.tabs button{background:transparent;border:1px solid #fff5;color:#fff;border-radius:99px;padding:6px 14px;cursor:pointer;font:inherit}.tabs button[aria-selected=true]{background:var(--peche);color:var(--ardoise);border-color:var(--peche)}
main{max-width:1100px;margin:0 auto;padding:20px}.site{background:#fff;border-radius:14px;padding:18px;margin:0 0 26px;box-shadow:0 1px 3px #0001}.site>header{display:flex;flex-wrap:wrap;gap:12px;align-items:baseline;border-bottom:2px solid var(--peche);margin-bottom:12px}.site h2{margin:0}.site h2 small{font-weight:400;color:#667}
.pb{border:1px solid #e6e1d8;border-radius:10px;padding:12px;margin:12px 0}.pb.refuse,.pb.impossible{opacity:.8;border-style:dashed}.tags{display:flex;flex-wrap:wrap;gap:6px;font-size:13px}.tags span{background:#f0ece5;border-radius:99px;padding:2px 10px}.g.bloquant{background:var(--rouge)!important;color:#fff}.g.important{background:var(--ambre)!important;color:#fff}.d{background:var(--ardoise)!important;color:#fff}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:8px}.cols img{width:100%;border-radius:8px;border:1px solid #ddd}h4{margin:8px 0 2px;font-size:13px;text-transform:uppercase;letter-spacing:.04em;color:#667}p{margin:0 0 6px}.lien{font-weight:600;color:var(--ardoise)}
.enc{background:#fff6ef;border-left:4px solid var(--peche);padding:8px 14px;border-radius:6px;margin-top:10px}.enc.gris{background:#f4f4f4;border-color:#bbb}@media(max-width:760px){.cols{grid-template-columns:1fr}}
footer.kyw{text-align:center;color:#667;font-size:14px;padding:24px}</style></head><body>
<div class="top"><h1>${esc(titre)}</h1><p>${sites.length} site(s) · ${nb} problème(s) corrigé(s) · ${nbParcours} trouvé(s) par le parcours visiteur</p><div class="tabs"><button data-t="pb" aria-selected="true">Problèmes par site</button>${annexe ? '<button data-t="am" aria-selected="false">Améliorations de l’agent</button>' : ''}</div></div>
<main><div id="pb">${blocs.join('\n')}</div>${annexe ? `<div id="am" hidden>${fs.readFileSync(annexe, 'utf8')}</div>` : ''}</main>
<footer class="kyw">Maquette KYW, certaines données sont illustratives.</footer>
<script>document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));['pb','am'].forEach(id=>{const e=document.getElementById(id);if(e)e.hidden=id!==b.dataset.t});scrollTo(0,0)});</script></body></html>`;
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log(`${path.join(out, 'index.html')} : ${sites.length} site(s), ${nb} corrigé(s)`);
