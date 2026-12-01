# RAPPORT : napoli-jambes / portfolio (phase 3, QA)

## Résultat QA
- Build : OK (5 pages), `dist/napoli-jambes/portfolio/`. Audit : 0 FAIL, 35 WARN (sitemap/robots sous base = faux positifs ; `dist/` contient robots.txt et sitemap-index.xml).
- Console : 0 erreur, 0 requête en échec (accueil, fiche carte). Aucun débordement horizontal, CLS ~0, 60 fps.
- Axe : accueil et carte 0 violation ; « contrast needs review » (41 / 14) = couches de pile « éteintes » et mots géants recouverts, état voulu, non repeint.
- 404 : la violation axe vue par l'agent captures vient de la 404 brute du serveur de capture. `404.html` réel contrôlé en shoot ciblé : 0 violation, h1 et title présents.
- Skip link `skipLinkFirst: false` : faux positif connu (regex anglais).

## Correction faite
- `public/photos/pizzas-four.webp` : 518 Ko, 1800 px, ramené à 280 Ko, 1400 px (dimensions mises à jour dans `src/data/site.ts`). Non re-shooté en page (serveur coupé trop tôt) ; changement d'image seul, build OK.

## Placeholders
- Toutes les photos : logo et image générique Takeaway, 4 recadrages marqués illustratifs ; `pizzas-four.webp` = image générique (alt le dit).
- Hypothèses de phase 1 (nom, horaires, avis, Takeaway) : voir DESIGN.md.
- Mention « Maquette KYW, certaines données sont illustratives » et noindex présents.

## Points ouverts
- Vraies photos du restaurant (`photos.mjs`) non tentées.
- `gabarits/UTILISATION.md` : ajouter `affiche : makimono, napoli-jambes` (non touché, consigne).
- `pnpm index` non lancé (session mère).

## Leçons structurelles
- Voir `data/usage/test-3/lecons-proposees/napoli-jambes.md`.
