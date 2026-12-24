# État · installation-electrique-d15 « Vantaux ouverts »

## Phase 1 (structure et contenu) : faite le 23/12/2026
- `DESIGN.md` écrit (concept, système, routes et photos, wireframes, test de généricité).
- Socle copié, paquet `gabarit-installation-electrique-d15`, polices Panchang 700/800 et Supreme 400/500 dans `public/fonts`.
- 23 pages : accueil, neuf-extension, eclairage-domotique, realisations (+ 12 fiches), autoconstruction, projet, contact, faq, certifications, conformite, 404.
- Contenu dans `src/data/site.ts` (export `maquette` en fin de fichier : textes KYW, photo et titre des vantaux par route, listes).
- Signature statique : `src/components/Vantaux.astro` sur toutes les routes, état CSS par défaut = porte ouverte (30/40/30, ou 24/52/24 en paysage ; empilé sous 900 px).
- Build : `scripts/q.sh d15-build node scripts/build-site.mjs gabarits/installation-electrique-d15` passe. Contrôles par grep sur dist : noindex, mention KYW et vantaux sur les 23 pages, aucune photo manquante, aucun tiret cadratin. Aucune capture navigateur.

## Phase 2 (signature, mouvement) : faite le 23/12/2026
- Ouverture : keyframes CSS `ecarter` sur `html.ouvre .vantail::after` (battant de la couleur du vantail qui le prolonge jusqu'à la jonction, replié en 1,2 s ; mobile < 900 px : vertical, demi-hauteur de la pièce calculée en CSS `--demi`). Classe posée dans le script inline du `<head>` (Base.astro) si mouvement autorisé et première page de la session (`sessionStorage d15-porte`). Sans JS, mouvement réduit, rechargement, navigation : aucun battant. Hero jamais caché par JS ; titre et identité visibles dès la première image.
- Transition de page : `src/motion/setup.ts` (setTransition) + deux panneaux `.curtain__panel--g/--d` dans Base.astro ; fermeture 0,6 s expo.inOut, ouverture 1 s expo.out ; mouvement réduit = fondu du socle.
- Survols et focus (base.css) : `.btn` aplat depuis le centre (`::before`, `isolation`), nav filet depuis le centre (background-size), vignettes et lignes sous `@media (hover: hover)`, dépliage `::details-content` + `interpolate-size`. Entrées au défilement en CSS (`animation-timeline: view()`, sous `@supports` et `no-preference`). Mouvement au repos : aucun (décision DESIGN).
- Titres des vantaux : `src/lib/chasse.ts` (chasse Panchang 800 mesurée) remplace l'estimation `× 0,98` ; mesuré sur les 23 routes à 1440, 1280, 1024, 820, 390, 360 : aucun débordement, 5 lignes au plus, accueil en 3 lignes (63 px à 1440, 61 px à 390).
- Vérifié par captures ciblées (port 4528) : ouverture aux temps 0 / 150 / 400 / 1500 ms en 1440 et 390, rideau à mi-course, mouvement réduit, rechargement sans rejeu, 0 erreur console, 0 débordement (scrollWidth et éléments de main) en 1440 et 390. Planche avec l'étalon havenconstructions : la composition tient (un cadre, deux aplats, titre massif) ; rien retiré de plus.
- Build : `scripts/q.sh d15-build node scripts/build-site.mjs gabarits/installation-electrique-d15` passe (23 pages).

## Phase 3 : à faire
- Titres des vantaux déjà mesurés en phase 2 (voir plus haut) : contrôler seulement la 404 par capture et un titre de fiche de 5 lignes en 1024 × 600.
- Vérifier le rideau de navigation sur une fiche et le retour arrière (pas de rideau, pas d'ouverture).
- En-tête : nav repliée sous 1100 px, numéro remplacé par « Appeler » sous 600 px : vérifier à 360 et 1100.
- Constellation : vérifier les rangées à 1440 et 390 ; `apercu.png`, `FICHE.md`, `RAPPORT.md`.

## Pièges et données
- `led-chapelle` : variantes ré-encodées depuis le JPEG client (640 : 72 Ko, 960 : 78 Ko, pleine 1012×1800) ; les autres WebP viennent du gabarit d01. Droits photos : accord client avant mise en ligne hors maquette.
- Marqués illustratifs : certifications (« à confirmer »), répartition « Avec les architectes » (la ligne « Appartement » n'est pas publiée par Dyvelec), texte de la section chapelle (description de la pose non prouvée, à valider).
- `public/og.jpg` = chapelle recadrée 1200×630 (seul recadrage, hors page).
- `pnpm-lock.yaml` modifié par l'ajout du paquet (non commité).

## Phase 3 : faite le 23/12/2026
QA et corrections terminées, `FICHE.md`, `RAPPORT.md`, `apercu.png` écrits. Détail dans `RAPPORT.md`. Non commité.

## Révision 1 : faite le 23/12/2026
Les 11 corrections de `JURY-1.md` traitées (10 faites, 1 déjà en place) ; détail et preuves dans `REVISION-1.md`.
- `Vantaux.astro` : prop `variante` (accueil, page, fiche, index) ; `court={false}` = accueil, défaut = page. CSS des variantes dans base.css (bloc « Variantes (révision 1) »).
- Données KYW ajoutées dans `maquette` : `fiches`, `besoins`, `urgence`, `conformiteVisite`, `conformiteRoles`, `devisDelai`, `devisVisite` (illustratifs, marqués à l'affichage).
- Piège : `.btn { display: inline-flex }` écrase l'attribut `hidden` ; règle `.form [hidden] { display: none }` ajoutée.
- Piège : pas de génériques TypeScript (`reduce<…>`) dans une expression du gabarit Astro, l'analyseur échoue ; calculer dans le frontmatter.
- Non commité.
