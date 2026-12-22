# ETAT · d10-deux-etats

## Phase 1 (structure et contenu) : faite
- DESIGN.md (Concept Card, système, wireframes, contrat du composant).
- Pages : accueil (3 actes), réalisations (filtre par type), 7 fiches `/realisations/<slug>/`, services, entreprise, devis (photos d'abord, mailto), 404 (diptyque vide). 13 pages.
- Données : `paires`, `typesTravaux` dans src/data/site.ts. Composants : Diptyque, Acte, FormDevis.
- Photos : `*-s.webp` (960 / 480 px) ; `transformation-0x-cadre.webp` (originaux recadrés, ratio 668/1040).

## Phase 2 (signature, art direction, mouvement) : faite (22/12)
- **Bascule** (src/motion/setup.ts) : desktop ≥ 900 px et mouvement, chaque `.acte` qui porte un diptyque est épinglé sous l'en-tête (110 % de hauteur d'écran), scrub 0,6 de `--a` / `--b` (9/3 vers 3/9, inverse 3/9 vers 9/3, portraits 5/2 et 2/5), repos de 18 % au début et à la fin. Rien n'est écrit tant que `data-actif` vaut 1 ou 2 ; clic sur une légende = tween 0,8 s vers l'état choisi puis variables inline retirées (le CSS reprend) ; second clic = retour à la valeur du scrub. Mobile et mouvement réduit : aucun JS de bascule (CSS empilé / 6/6).
- **CSS** (src/styles/base.css, bloc ≥ 900 px réécrit) : largeurs en `flex-grow: var(--a)` (l'ancien `calc(var(--a) * 1fr)` est invalide). En-tête de hauteur fixe `--h-header: 4rem` ; acte épinglé = `100svh - en-tête`, le diptyque prend la hauteur restante. Portraits épinglés : planche 4/12 (titre `--t-l`, notes en bas) + 8/12 (diptyque pleine hauteur, `aspect-ratio: 0.86`, calé à droite).
- Mesures 1440×900 : accueil, `/realisations/`, fiche `batiment-en-pierre` : notes en bas à 878-880 px, aucun débordement (scrollWidth 1440), 0 erreur console ; clic légende 2 → 3/9, second clic → 9/3 ; 390 px empilé ; mouvement réduit 6/6.
- **Loader** restylé (Loader.astro + base.css) : chaux, petit diptyque 9/3 → 3/9 piloté par la progression (`--p` via `setLoaderFormat`), nom en capitales, compteur seulement pour lecteurs d'écran ; sortie `clip-path` vers la gauche 0,8 s (≈ 1,9 s au total).
- **Transition** : panneau pierre (`--c-curtain`) poussé de droite à gauche (setTransition).
- **Survols / focus** (un geste : pousser par la gauche) : nav (trait 1 px), légendes-états (trait 2 px mousse), liens (trait qui s'épaissit), boutons (aplat qui entre par la gauche, `:active` 0,97), lignes de services (filet ardoise qui se tire), albums (zoom 1,04 dans le cadre). Tout sous `@media (hover: hover)`, même état en `:focus-visible`.
- **Entrées** : `data-reveal="fade"` sur les titres de section (toutes pages) et les bandes de l'accueil ; rien sur les héros ni les h1.
- Mouvement au repos : aucun (décision écrite dans DESIGN.md).
- favicon.svg (diptyque ardoise/pierre sur chaux) et og.jpg (1200×630, neuf-04 / neuf-01 en 9/3) refaits.
- Build vert (13 pages).

## Phase 3 (QA) : faite (22/12)
- Détail dans RAPPORT.md ; FICHE.md et apercu.png écrits. Rien ne reste hors confirmation des paires par le client.

## Révision 1 (jury 1) : faite (22/12)
- Détail et preuves dans REVISION-1.md : 9 corrections sur 9 (F1 loader, 4 F2, 4 F3). Build vert, 13 pages.
- Loader : accueil seulement, une fois par session (sessionStorage `d10-loader`), animation CSS 0,95 s (base.css), `runLoader` n'attend que sa fin.
- Mobile < 900 px : paire 8/4 côte à côte, bascule au défilement sans pin (`bascule(d, true)`) ; services en paires (`pairesServices`).
- Paire de l'accueil en sens inverse (photo nette en grand).

## Révision 2 (jury 2) : faite (22/12)
- Détail et preuves dans REVISION-2.md : 10 corrections sur 10 (5 F2, 5 F3). Build vert, 13 pages.
- Les 7 fiches ont un diptyque (`paireFiche`) ; accueil et fiches paysage en planche affiche (`data-planche`, titre 93 px).
- Loader absent sous 900 px (nœud retiré) ; variantes 640 px `-m` dans les srcset ; préchargement avec `imagesrcset`.
- Filigrane client retiré par recadrage de 7 photos (garage-piscine, sanitaire) ; Entreprise : lignes d'engagement sourcées + diptyque équipe.

## Révision finale (revue de collection) : faite (22/12)
- Détail et preuves dans REVISION-collection.md : 5 corrections sur 5 (2 F1, 3 F2) + défaut commun 2 (engagements). Build vert, 13 pages.
- `transformation-02-cadre-m.webp` créée ; 73 photos citées, 0 absente ; scrollWidth 13/13 à 390 et 360.
- Légendes de l'acte épinglé : deux lignes réservées (cadres au même bas). Entreprise : diptyque en tête. Devis : coordonnées collantes à gauche du formulaire. Fiches : ligne de faits marquée.

## Pièges
- Toute variante citée dans un `srcset` (`moyenne` = `-m`, par défaut quand `petiteLargeur` vaut 960) doit exister dans `public/photos/` : une image cassée affiche son `alt` et fait déborder le diptyque mobile. Contrôle : `scratchpad/rc/photos.py dist/gabarits/<gabarit>`.
- `position` du diptyque : mobile (< 900 px) empilé ; 6/6 sans JS ou en mouvement réduit.
- Le scrub écrit des variables inline : toute règle CSS sur `--a` / `--b` perd contre elles ; c'est voulu, le clic les retire.
- Paires, titres et textes de réalisations à confirmer par le client ; aucune légende « Livré ».
- Captures ciblées de cette phase : script `/tmp/claude-0/s/467410499116/scratchpad/d10p2-cap.mjs` (molette pour Lenis, port 4518), non versionné.
- Préchargement : `Base` prend la paire (`preload={paire}`), jamais un chemin seul (double chargement sur téléphone).
- Loader : ne pas le rendre hors accueil ni le repasser en JS (mesure jury : 4,9 à 6,9 s mobile) ; `html.sans-loader` vient du script inline du `<head>`.
