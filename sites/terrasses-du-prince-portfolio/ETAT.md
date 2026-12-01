# ETAT : terrasses-du-prince-portfolio (phase 3 sur 3 faite (QA, terminé), 30/11/2026)

## Fait en phase 1
- Gabarit ardoise adapté, DESIGN.md, contenu réel (`site.ts`, `carte.json`), 7 pages, 14 photos WebP, og.jpg, noindex / Maquette KYW / pied KYW.

## Fait en phase 2 (motion, états, mobile, finitions)
- Motion du gabarit (loader, rideau, lignes écrites, spécialité effacée puis réécrite, onglets, prix écrits, mots géants, marquee d'état) conservé et vérifié : aucune erreur console, `is-loaded` atteint sur les 7 pages, en 1440 comme à 320 / 390.
- Aperçu photo des lignes de carte : bug du gabarit corrigé (`overwrite: true` tuait les `quickTo`, l'aperçu restait figé hors écran) ; il se range désormais dans la gouttière à droite de la colonne de prix (jamais sur le plat lu), repli « à côté du pointeur » sous ~1200 px ; focus clavier idem. Mesuré : 1440 → x 1172-1412 ; 1100 → repli pointeur.
- Loader : nom en deux lignes (comme le hero), centré, trait ambre sous le nom (engine.css le plaçait en bas, collé au trait).
- Mobile : en-tête sans débordement (Formules/La salle masqués < 768, La maison < 421, Réserver masqué < 768 car la barre basse l'offre) ; titre du hero calé sur la gouttière sous 480 px (`--t-mega` = (100vw − 2rem) / 5,5, « TERRASSES » ne rogne plus à 320) ; mots géants de la salle 16 vw < 480 ; aucun débordement horizontal 320 / 360 / 390 / 430 / 479 sur les 6 pages ; cibles tactiles ≥ 44 px (`pointer: coarse`) et retour `:active`.
- Reduced motion : 7 pages, zéro élément masqué (opacity / clip), loader absent, marquee statique, aperçu masqué (vignettes inline).
- Horaires : cases vides (samedi midi) affichent « fermé » (accueil et réservation).
- Favicon aux couleurs du site (T ambre sur bleu nuit), `theme-color` #1a1f24.
- Tests faits (Playwright maison, sans shoot complet) : clics réels des 5 liens d'en-tête sur 6 pages (aucun échec), tap mobile des liens, bas de page 1440 et 390 (bande du site, mention Maquette KYW, logo KYW visibles, barre fixe ne les couvre pas), onglets et flèches, aperçu.
- Build : `scripts/q.sh pp2-build node scripts/build-site.mjs sites/terrasses-du-prince-portfolio` OK (7 pages).

## Reste (phase 3 et captures)
- Agent « captures » : shoot complet + audit (axe, LCP) ; je n'ai pas lancé d'audit.
- Contraste de l'accent ambre sur le clair (`.clair`) non mesuré ; pages 404 / formules / histoire / réservation vues seulement par script (pas de planche).
- `RAPPORT.md` à écrire ; `gabarits/UTILISATION.md` (ardoise → terrasses-du-prince) à mettre à jour par la session mère.
- Les anciennes hypothèses de la phase 1 (adresse Gembloux, chefs « à confirmer », aperçus Rigatoni et Cocktail Maison, seul `email.placeholder`) restent valables.

## Pièges
- Le dépôt est partagé avec les agents awwwards et legacy du même restaurant : à ma fin, un rebase / index fusionné (UU sur `data/suivi.html` et `dist/suivi/index.html`) et des `dist/terrasses-du-prince/portfolio/` partiellement indexés par un autre agent. Je n'ai touché ni à `suivi`, ni à `dist/index.html`.
- Leçon proposée : `data/usage/test-3/lecons-proposees/terrasses-du-prince.md`.

## Phase 3 (QA)
- Meta description accueil raccourcie (158 car.), build OK, RAPPORT.md écrit. Rien d'autre à corriger. Reste : UTILISATION.md (session mère).
