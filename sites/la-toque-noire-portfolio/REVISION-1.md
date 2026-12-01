# Révision 1 · portfolio · La Toque Noire (ciblée : F1 et F2)
Build final : `scripts/q.sh revision-build5 pnpm build:site` OK (7 pages). Mesures : Playwright + axe-core 7 pages x 390 et 1440, serveur port 4752 (arrêté).

| id | décision | changé (fichier) | preuve |
|---|---|---|---|
| F1-1 | corrige | `src/pages/index.astro` : le paragraphe du manifeste (liens) n'est plus fractionné (`data-split` remplacé par `data-reveal="up"`) | axe : 0 `aria-hidden-focus`, accueil 390 et 1440 |
| F1-2 | corrige | idem (plus de SplitText, donc plus d'`aria-label` sur le `<p>`) | axe : 0 `aria-prohibited-attr` |
| F2-1 | corrige | `src/components/Footer.astro` : `<footer class="fin">` devenu `<section aria-label="Contact et horaires">` | 1 seul `contentinfo` par page (7 pages), 0 violation `region` ni `landmark-no-duplicate-contentinfo` |
| F2-2 | corrige (partiel, hypothèse) | Dossier client : aucune photo de plat ; la banque ne contient que 8 photos. Hero : grappe de raisins noirs (vin, thème « noire ») à la place des jonquilles ; section « Les produits » renommée « Autour de la table » (photos d'illustration), fraises/framboises supprimées (reste légumes, café). `src/data/site.ts`, `index.astro` | captures `m-home.png`, `d-home.png` : hero raisins. Une vraie photo de cuisine reste à fournir par le client |
| F2-3 | corrige | `index.astro` + `Base.astro` : `srcset` 960w/1600w, `sizes=100vw`, préchargement avec `imagesrcset` | `currentSrc` à 1440 = `raisins.webp` (1600) |
| F2-4 | corrige | `base.css` : `.fiche__desc` ≥ 15 px, `.prose` ≥ 17 px (colonne 1/9 sur « La maison »), libellé du badge mobile 11 px | mesure : min 15/17/11 px sur ces éléments |
| F2-5 | corrige | `Header.astro` + `base.css` : bouton « Menu » (aria-expanded, Échap, fermeture au clic) sous 768 px ; `--hdr` 7 rem ramené à 4 rem | en-tête 112 px -> 64 px à 390 ; menu ouvert OK à 360, `scrollWidth` 360 |
| F2-6 | corrige | 5 eyebrows de titre de page supprimés ; tous les compteurs `cat__num` supprimés (accueil, carte, pâtes, maison, emporter). Garde : eyebrow de coin du hero, libellés de service, ligne de réputation (informatifs) | `.page-hero .eyebrow` = 0 sur 7 pages |
| F2-7 | corrige | `src/motion/setup.ts` : heure de Namur via `Intl.DateTimeFormat` `Europe/Brussels` (calcul en secondes depuis le lundi 00:00 de Namur) | navigateur en fuseau Los Angeles : mardi 21:20 UTC -> « Prochain service mer. 12:00 » ; 18:30 UTC -> « C'est ouvert jusqu'à 22:00 » |
| F2-8 | corrige | `site.ts`, `carte.astro`, `histoire.astro` : « bouteilles toutes italiennes » au lieu de « vins/cave entièrement italiens » | grep : plus de « vins uniquement italiens » ni « cave toute italienne » |
| F3-1 | corrige au passage | `index.astro` : `nPates - 1` (10) ; la page Pâtes garde « onze » dans `intro` (non touché, F3) | — |
| F3-2/3/4 | non traités (hors périmètre F0-F2) | — | — |

Notes : une violation axe `color-contrast` vue une fois sur `/reservation/` à 390 et 1440 pendant l'animation d'entrée n'apparaît plus après 6 s d'attente (nouvelle mesure : 0) ; transitoire. Pas de modification de `DESIGN.md` (concept, palette, motion inchangés ; menu mobile = ajout de navigation).
Estimation : publiable à la revue suivante, sous réserve des photos d'illustration non culinaires (limite des données).
