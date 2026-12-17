# ETAT · Sushi World Namur · variante legacy · fin de la phase 1 (17/12/2026)

## Fait
- Audit (`AUDIT.md`, `.hallmark/before.txt`, captures `before/`), approche conservée, deal 3/3, draw 7592da, scaffold Sticker (accent hue 354 lu dans les photos du client), stamp en tête de `src/styles/page.css`, `DESIGN.md`, deux comps (`comp.md`), entrée dans `.hallmark/log.json`.
- Pages statiques : `/` (hero Ledge, plateaux en bento, lieu, carte en Rows, livraison, horaires et adresse), `/carte/` (286 articles, Switcher par catégorie, premier panneau visible sans script), `/restaurant/` (horaires, contact, autres restaurants), `404`.
- Build : `pnpm build:site sites/sushi-world-namur-legacy` passe ; pied KYW, noindex et mention présents sur les 4 routes.
- Sloplint statique sur `src` : 0 FAIL réel (le FAIL 34 est le faux positif de l'@import), 1 WARN F15.

## Reste (phases 2 et 3)
- Phase 2 : menu mobile (la nav masque ses liens sous 60rem), barre de réservation basse sur mobile, jour courant dans le Schedule, un reveal, états hover et active des lignes de carte, unifier les écarts de colonnes (WARN F15), recapturer c1.
- Phase 3 : `sloplint --render` sur le build (jamais lancé en phase 1), captures 1280 x 800, 1920, 375 ; vérifier le contenu du hero à 1280 x 800 (Floor 12), la part des photos (83) et l'orphelin du bento ; `--kept` contre `before.json` ; recapturer les comps ; Sweep dans `DESIGN.md`.

## Décisions et hypothèses
- Genre playful, thème Sticker : le rose de la marque est la matière du site, les autres thèmes dealés (Hum, Halftone) le reléguaient à un accent ou le remplaçaient.
- Routes : one-page gardée ; `/carte/` et `/restaurant/` créées pour porter les 9 catégories et les horaires de la page « nos restaurants » d'origine. Carte cadeau, franchise, commande restent des liens externes vers sushiworld.be (`src/data/site.ts`).
- Écarts au tirage : barre de nav épaisse à la place de la barre « search-led » ; façade en die-cut à la place de la photo plein écran (600 x 800 px, trop petite).
- Copie : « La folie des sushis » (casse de phrase) en h1, « Croquez la vie à plein sushi ! » dans le lead ; emoji de sapin et demi-cadratin retirés des noms de la catégorie Nouveauté (`site.ts`, commentaire Hallmark).
- Données à vérifier : prix de la carte pour Namur, dimanche fermé, rid Zenchef 379530, licence de la photo 03 (nom pexels) et de la façade 01, statut franchise. Fictif : aucun (le dimanche « à confirmer » porte `data-placeholder`). Aucun avis, aucune note, aucun chiffre inventé.
- Photos : les 20 fichiers sont convertis en WebP dans `public/photos/` (1,9 Mo) ; seules 4 sont utilisées en phase 1 (03, 01, 20, 19). Le reste est disponible pour la phase 2 si une section photo s'ajoute.

## Pièges
- `capture.mjs` écrase `screen-home-desktop.png` : un `--out` par comp.
- Ne pas relancer le deal sans le dire (le journal partagé fait tourner les thèmes).
