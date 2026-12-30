# ETAT : toque-chez-vous · raw-skills · phase 2 sur 3 (30/12/2026)

## Fait (phase 1)
- Direction (`DIRECTION.md`) : **le liseré rose de la veste du chef** (`photos/02-chef-fleur.jpg`) ; `DESIGN.md` (palette, 2 voix, composants Liseré, Col, Pression, Broderie, table photos, R1 à R22, outils O2, O3, O7, O10, O12) ; `PLAN-SECTIONS.md`.
- Pages : accueil, menus, cadeaux, chef, devis (numéro en très grand, seule fois du site), 404 de marque. Données lues depuis `data/restaurants/toque-chez-vous/donnees.json` (`src/data.js`).

## Fait (phase 2)
- **R10 mouvement** (Emil Kowalski : emil-design-eng, choreograph ; courbes `--ease-out` / `--ease-io`, détail dans DESIGN.md § Mouvement) :
  - entrée : photo qui se pose, liseré qui se coud (descend puis tourne), texte en écarts décroissants ; même couture sur l'ouverture des pages intérieures ;
  - défilement (`src/scripts/mouvement.js`, IntersectionObserver une fois, `[data-coud]` → `.cousu`) : liseré tracé le long de chaque Col, frise du chef cousue et pressions fermées une à une, portant des cadeaux tendu et étiquettes accrochées, liseré du pied ;
  - signature : index collant des menus qui suit la lecture, pression de la famille lue enclenchée (`aria-current="location"`) ; pression qui se ferme au survol des liens qui en portent une ;
  - transition de page native `@view-transition`, h1 partagé (`view-transition-name: titre`), 160 + 440 ms, en-tête fixe ; `html.vt` (posé sur `pagereveal`) coupe l'entrée pendant la transition ;
  - reduced motion : `@view-transition { navigation: none }` et animations/transitions coupées ; sans JS, rien de caché (états cachés seulement sous `html.motion`). Aucune boucle infinie.
- **Survols** : 121 liens mesurés sur 6 pages, 0 sous 2 propriétés (logo, nav, boutons, liens soulignés + flèche, numéro, pied du restaurant). Pied KYW intact.
- **R16** : bouton d'en-tête passé en contour (le bouton plein rose reste seul par écran) ; en-tête sticky avec logo réel = CTA collant en mobile ; index des menus calé sous l'en-tête (76 px bureau, 104 px mobile).
- **R17** (390×844, mesuré) : accueil h1 483-583, CTA bas à 749, image et logo au premier écran ; mobile du héros composé à part (object-position 34 % 40 %, dégradé vertical, liseré sous les actions). Aucun h1 coupé au pli sur les 6 pages.
- **R18** : h1 des pages intérieures à 199-252 px du haut (chef : 495 px, sous la limite de 500).
- **R22** : 390, 768, 1280 puis 390 → 800 → 390 : 0 débordement sur les 6 pages.
- Finitions : broderie du héros passée en rose clair (le rose foncé était illisible sur la photo sombre) ; survol du numéro sans `letter-spacing` (pas de décalage de mise en page).
- **R19** : build OK, `verifier-livraison.mjs` OK (og 1200×630, favicon, apple-touch-icon, canonical, JSON-LD, 404, polices 49,2 Ko, WebP/AVIF, aucun glyphe R21).

## Reste (phase 3)
- `CONTROLE.md` (tableau R1 à R22 avec preuves) et relecture R20 composant par composant sur les captures de l'agent « captures ».
- Vérifier sur captures : planche mobile de chaque page, état reduced motion de l'accueil, étiquettes du portant après défilement.
- `pnpm index` non lancé (fichier partagé `dist/index.html`) : session de correction ou session mère.

## Décisions et hypothèses
- Pas de prix sur les menus : « sur devis » une seule fois ; pas d'horaires (le pied le dit).
- R14 : menu des fêtes affiché seulement si la date de build ≤ 31/12/2026 ; atelier Future Maman : seule la session de fin janvier.
- Transition de page sans `ClientRouter` d'Astro (aucun JS de routeur) : navigateurs sans `@view-transition` naviguent sans effet.
- Restaurant de service à domicile (traiteur) : le CTA collant mobile est le bouton « Devis » de l'en-tête sticky, pas une barre basse en plus.
- Photo 11 écartée ; 06, 07, 10 déjà placées selon la table DESIGN.md.

## Phase 3 (30/12/2026) : terminée
QA faite (CONTROLE.md, RAPPORT.md), corrections rebuildées. Reste : `pnpm index` et publication (session mère). Les sections « Reste (phase 3) » ci-dessus sont closes.
