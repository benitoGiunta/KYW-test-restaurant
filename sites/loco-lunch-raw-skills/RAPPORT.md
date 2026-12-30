# Rapport · loco-lunch raw-skills (30/12/2026)

4 pages (accueil, carte, Loco, infos) et une 404. Build OK, R19 OK. Détail du contrôle : CONTROLE.md.

## Corrections de la phase 3
- Carte : ligne « Patati Patata » recomposée ; h1 à 88 px sur colonne élargie (tient dans les 500 px).
- Loco : héros moins haut au bureau.
- Prix des formules à la taille des noms de recettes.
- Espaces insécables dans les heures ; ligne d'horaires du pied sans tiret demi-cadratin.
- En-tête : nom accessible conforme au texte visible.
- Meta description de la page infos raccourcie ; cible du lien « Toutes les compositions » agrandie.

## Restent, hors du site ou faux positifs
- audit.mjs : FAIL « h3 dupliqué (T’chin T’chin) » : c'est le nom réel du plat (faux positif) ; WARN robots/sitemap liés à la base.
- Pied KYW : note en #6b787d à 4,36:1 (axe) ; paquet commun `packages/kyw-footer`, non surchargé.
- LCP, FPS et axe : valeurs de QA-build.md (avant ces corrections), non remesurées.

## Éléments non affichés (formules client)
- Suggestions de saison : « Prix affichés sur place ».
- Plan d'accès : schéma stylisé avec lien vers OpenStreetMap.

## Placeholders
Aucun. Faits tirés de data/restaurants/loco-lunch/donnees.json ; mention « Maquette KYW » sur chaque page.
