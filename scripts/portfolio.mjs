#!/usr/bin/env node
// Hub des portfolios par corps de métier : dist/portfolio/index.html, dist/portfolio/<slug>/index.html et dist/portfolio/cdm.json.
// Sources : data/portfolio-<slug>/{directions,fiche-metier}.json, gabarits/<slug>-<id>/apercu.png et la galerie restaurant (dist/gabarits/).
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createRequire } from 'node:module';

const racine = resolve(new URL('..', import.meta.url).pathname);
// Collections du portfolio : une entrée par collection (slug distinct), plusieurs collections possibles par catégorie du CDM
// (table « categorie »). À compléter à chaque nouveau portfolio.
const CATEGORIES = { 'entreprise-generale': { categorie_id: 1, categorie: 'Entreprises générales (résidentiel)' },
  'entreprise-generale-v2': { categorie_id: 1, categorie: 'Entreprises générales (v2)' },
  'entreprise-generale-v3': { categorie_id: 1, categorie: 'Entreprises générales (v3)' },
  'consultants-gestion': { categorie_id: 21, categorie: 'Consultants en gestion' },
  avocats: { categorie_id: 67, categorie: 'Avocats : cabinets indépendants et associés' },
  'installation-electrique': { categorie_id: 41, categorie: 'Installation électrique : électriciens résidentiels et petits tertiaires' } };
const RESTAURANTS = { categorie_id: 39, categorie: 'Restaurants', slug: 'restaurants', url: '/gabarits/' };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const publie = (g) => existsSync(join(racine, 'dist/gabarits', g, 'index.html')) && existsSync(join(racine, 'gabarits', g, 'RAPPORT.md'));

const directionsDe = (slug) => join(racine, 'data', `portfolio-${slug}`, 'directions.json');
// Préfixes des gabarits hors restaurants : les collections déclarées comptent même avant d'avoir leurs données.
export const slugsPortfolio = () => [...new Set([...Object.keys(CATEGORIES), ...readdirSync(join(racine, 'data'))
  .filter((d) => d.startsWith('portfolio-') && existsSync(join(racine, 'data', d, 'directions.json')))
  .map((d) => d.slice('portfolio-'.length))])].sort();

const lireJson = (chemin, defaut) => (existsSync(chemin) ? JSON.parse(readFileSync(chemin, 'utf8')) : defaut);
const minuscule = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const typo = (s) => s.replace(/'/g, '’').trim();
// Libellés de repli des parcours : la liste « V · Parcours de conversion » de la taxonomie de l'agent.
function parcoursTaxonomie() {
  const t = join(racine, 'agents/portfolio-creation/taxonomie.md');
  if (!existsSync(t)) return {};
  return Object.fromEntries([...readFileSync(t, 'utf8').matchAll(/`(V\d+)`\s+([^·(\n]+)/g)].map((m) => [m[1], m[2].trim()]));
}
// libelle_court de la fiche métier, sinon dérivé de ses libellés ; jamais de code (V2, G3…) à l'écran.
function libelles(fiche) {
  const taxonomie = parcoursTaxonomie();
  const segment = (id) => {
    const s = (fiche.segments || []).find((x) => x.id === id);
    return typo(s?.libelle_court || s?.nom?.split(' : ')[0].replace(/\s*\([^)]*\)/g, '') || id.replace(/-/g, ' '));
  };
  const parcours = (code) => {
    const p = (fiche.parcours || []).find((x) => x.code === code);
    if (p?.libelle_court) return typo(p.libelle_court);
    // La preuve nomme parfois l'action propre au métier : Formulaire « exposer sa situation », Contrat d'entretien…
    const propre = p?.preuves?.match(/^Formulaire «\s*([^»]+?)\s*»/)?.[1] || p?.preuves?.match(/^Contrat [^(,:;]+/)?.[0];
    const l = propre ? minuscule(propre) : taxonomie[code];
    return l ? typo(l) : null;
  };
  return { segment, parcours };
}

export async function chargerSharp() {
  // sharp est installé avec les gabarits (dépendance d'Astro), pas à la racine.
  try { return createRequire(createRequire(join(racine, 'gabarits/_socle-entreprise-generale/package.json')).resolve('astro/package.json'))('sharp'); } catch { return null; }
}

export const page = (titre, description, corps) => `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>${esc(titre)}</title><meta name="description" content="${esc(description)}"><link rel="icon" href="/kyw/favicon.svg" type="image/svg+xml">
<style>:root{--ardoise:#314044;--clair:#E1E2E3;--peche-texte:#C9693A;--lien:#B35A2E;--fond:#FBFAF8;--ligne:#E6E4E0}*{box-sizing:border-box}html,body{overflow-x:clip}
body{margin:0;background:var(--fond);color:var(--ardoise);font:16px/1.5 "Red Hat Display",system-ui,sans-serif}header,main{max-width:1200px;margin:0 auto;padding:0 1rem}
header{padding-top:3rem}h1{font-size:clamp(1.6rem,3.5vw,2.4rem);line-height:1.15;margin:0 0 .5rem}header p{margin:0 0 2rem;max-width:62ch;color:#55646a}a{color:var(--lien)}a:focus-visible{outline:2px solid var(--peche-texte);outline-offset:3px}
ul{list-style:none;padding:0;margin:0 0 3rem;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:1.2rem}
li a{display:block;height:100%;background:#fff;border:1px solid var(--ligne);border-radius:12px;overflow:hidden;text-decoration:none;color:inherit}li a:hover{border-color:var(--peche-texte)}
li img{display:block;width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;object-position:top;background:var(--clair)}
h2{font-size:1.3rem;margin:0 0 1rem}li h2,li h3{font-size:1.15rem;margin:.9rem 1rem .25rem}li.attente{border:1px dashed var(--ligne);border-radius:12px;color:#66757a}li p{margin:0 1rem .5rem;font-size:.92rem;color:#55646a}li small{display:block;margin:0 1rem 1rem;color:#66757a}
.kyw-footer{text-align:center;padding:1.5rem 1rem 2.5rem;font-size:.8rem;color:#66757a;border-top:1px solid var(--ligne)}.kyw-footer p{margin:0 0 .75rem}
.kyw-footer a{display:inline-flex;flex-direction:column;align-items:center;gap:.4rem;text-decoration:none;color:inherit}.kyw-footer img{height:auto;width:min(180px,60vw)}</style></head>
<body>${corps}
<footer class="kyw-footer" aria-label="Réalisation"><p class="kyw-footer__note">Maquette KYW, certaines données sont illustratives.</p>
<a class="kyw-footer__link" href="https://kyngroup.be" rel="noopener" aria-label="Site réalisé par KYW, Know Your Website"><span>Réalisé par</span><img class="kyw-footer__logo kyw-signature" src="/kyw/kyw-signature-720.webp" width="720" height="144" alt="KYW, Know Your Website" decoding="async"></a></footer>
</body></html>`;

export async function portfolio() {
  const sharp = await chargerSharp();
  const dp = join(racine, 'dist/portfolio');
  mkdirSync(dp, { recursive: true });
  const fichier = join(dp, 'cdm.json');
  // PORTFOLIO_EXCLURE="slug1,slug2" : collections construites mais pas encore publiées, retirées du hub et de cdm.json.
  const exclues = (process.env.PORTFOLIO_EXCLURE || "").split(",").filter(Boolean);
  const ancien = existsSync(fichier) ? JSON.parse(readFileSync(fichier, 'utf8')).cdm : [];
  const jour = new Date().toISOString().slice(0, 10);
  const cdm = ancien.filter((e) => !exclues.includes(e.slug));
  const garder = (e) => {
    const i = cdm.findIndex((c) => c.slug === e.slug);
    const avant = i >= 0 ? cdm[i] : null;
    const entree = { ...e, publie_le: avant?.publie_le || jour };
    if (i >= 0) cdm[i] = entree; else cdm.push(entree);
  };

  for (const slug of slugsPortfolio().filter((s) => !exclues.includes(s))) {
    if (!existsSync(directionsDe(slug))) continue;
    const cat = CATEGORIES[slug];
    if (!cat) { console.warn(`portfolio : catégorie inconnue pour ${slug}, ignoré`); continue; }
    const d = JSON.parse(readFileSync(directionsDe(slug), 'utf8')).directions;
    const faits = d.filter((x) => publie(`${slug}-${x.id}`));
    if (!faits.length) continue; // collection sans gabarit livré : elle n'apparaît pas
    mkdirSync(join(dp, slug), { recursive: true });
    const { segment, parcours } = libelles(lireJson(join(racine, 'data', `portfolio-${slug}`, 'fiche-metier.json'), {}));
    const cartes = [];
    for (const x of faits) {
      const g = `${slug}-${x.id}`;
      const src = join(racine, 'gabarits', g, 'apercu.png');
      const webp = join(dp, slug, `${x.id}.webp`);
      if (sharp && existsSync(src)) await sharp(src).resize({ width: 720 }).webp({ quality: 72 }).toFile(webp);
      const img = existsSync(webp) ? `<img src="/portfolio/${slug}/${x.id}.webp" alt="Aperçu du gabarit ${esc(x.nom)}" loading="lazy" width="720" height="450">` : '';
      const actions = [...new Set([x.parcours_principal, ...(x.parcours_secondaires || [])].map(parcours).filter(Boolean))];
      const profil = [x.profil || []].flat().join(', ');
      const h = faits.some((f) => [f.profil || []].flat().length) ? 'h3' : 'h2';
      cartes.push({ profil, html: `<li><a href="/gabarits/${g}/">${img}<${h}>${esc(x.nom)}</${h}><p>${esc(x.pitch_galerie || x.pitch)}</p><small>Activités : ${esc((x.segments || []).map(segment).join(' · '))}<br>Pour le visiteur : ${esc(actions.join(' · '))}</small></a></li>` });
    }
    const profils = [...new Set(cartes.map((c) => c.profil))].sort((a, b) => !a - !b); // sans profil en dernier
    const liste = (p) => `<ul>\n${cartes.filter((c) => c.profil === p).map((c) => c.html).join('\n')}\n</ul>`;
    const groupes = profils.some(Boolean) ? profils.map((p) => `<h2>${esc(p || 'Autres')}</h2>\n${liste(p)}`).join('\n') : liste('');
    if (existsSync(join(racine, 'dist/404.html'))) writeFileSync(join(dp, slug, '404.html'), readFileSync(join(racine, 'dist/404.html')));
    writeFileSync(join(dp, slug, 'index.html'), page(`KYW · ${cat.categorie}`, `Collection de gabarits de sites : ${cat.categorie}.`,
      `<header><a href="/portfolio/">← Tous les métiers</a><h1>${esc(cat.categorie)}</h1><p>${faits.length} directions artistiques pour les sites de ce métier, construites sur un client de référence et des données en partie illustratives.</p></header>\n<main>${groupes}</main>`));
    garder({ ...cat, slug, url: `/portfolio/${slug}/`, nb_gabarits: faits.length, statut: faits.length === d.length ? 'publie' : 'en_cours', gabarits: faits.map((x) => ({ id: x.id, nom: x.nom, url: `/gabarits/${slug}-${x.id}/` })) });
  }

  // Restaurants : la galerie existante reste à /gabarits/ (rien n'est déplacé).
  const prefixes = slugsPortfolio().map((s) => `${s}-`);
  const dg = join(racine, 'dist/gabarits');
  const resto = readdirSync(dg, { withFileTypes: true }).filter((e) => e.isDirectory() && !prefixes.some((p) => e.name.startsWith(p)) && publie(e.name)).map((e) => e.name).sort();
  let noms = {};
  try { const r = JSON.parse(readFileSync(join(racine, 'data/portfolio/directions.json'), 'utf8')); noms = Object.fromEntries((r.directions || r).map((x) => [x.id, x.nom])); } catch { noms = {}; }
  garder({ ...RESTAURANTS, nb_gabarits: resto.length, statut: 'publie', gabarits: resto.map((id) => ({ id, nom: noms[id] || id, url: `/gabarits/${id}/` })) });

  cdm.sort((a, b) => a.categorie_id - b.categorie_id || a.slug.localeCompare(b.slug));
  writeFileSync(fichier, JSON.stringify({ genere_le: new Date().toISOString().replace(/\.\d+Z$/, 'Z'), cdm }, null, 1) + '\n');
  writeFileSync(join(dp, 'index.html'), page('KYW · Portfolios par métier', 'Les collections de gabarits de sites KYW, par corps de métier.',
    `<header><h1>Portfolios par métier</h1><p>Une collection de gabarits de sites par corps de métier.</p></header>\n<main><ul>${cdm.map((c) => `<li><a href="${c.url}"><h2>${esc(c.categorie)}</h2><p>${c.nb_gabarits} gabarits</p><small>Voir la collection</small></a></li>`).join('')}</ul></main>`));
  console.log(`✓ dist/portfolio : ${cdm.length} collections (${cdm.map((c) => `${c.slug} ${c.nb_gabarits}`).join(', ')})`);
  return cdm;
}
