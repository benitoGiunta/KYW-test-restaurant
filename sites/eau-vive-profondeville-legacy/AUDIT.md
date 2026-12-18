# Audit Hallmark · L’Eau Vive · 2026-12-18

Source : https://www.eau-vive.be (HTML sauvegardé `.hallmark/site-actuel/index.html`, captures `data/restaurants/eau-vive-profondeville/site-actuel/`). Genre inféré : atmospheric (restaurant deux étoiles, fond anthracite, vidéo plein écran). Rendu `--before` : `.hallmark/before.txt`, `before.json`.

## Lecture en quatre lignes
- Pour quoi : réserver une table (ou une chambre) à L’Eau Vive ; action unique : Réserver.
- Ce qui reste : la photographie (aérienne du moulin, salles, plats), l’ambiance sombre, le rouge brique de la marque, le logo « l’eau-vive » aux deux fleurs.
- Ce qui se lit généré : 48 (couleurs hors jetons, 65), 7a, 33, 24b (44), 44c (hero sur 8 543 px), 59, 77, 78, 29 (verre dépoli).
- Ce qui est cassé : images sans source (76, 2), bandeau cookies envahissant, restaurant noyé dans un site de maison d’hôtes, carte en PDF, coquille « persoonnes ».

## Structure d’origine
Accueil en vidéo plein écran, menu hamburger, Réserver en fenêtre ; rubriques Se restaurer (L’Eau Vive, Le Comptoir, La Table du Tribeca), Dormir, Offrir, Galerie, Vidéo, Tourisme, Contacts ; fr, en, de, nl. Mobile 375 : hamburger et logo seuls, vidéo plein écran. Texte rendu en JavaScript.

## Findings par tier (before.txt)
Floor : 124 FAIL (48 x65, 7a x24, 33 x19, 44d x3, 76 x2, 34 x2). Reflex : 51 (24b x44, 26b, 39b, 44c, 49b, 59, 77, 78). Finish : F1 (apostrophes droites), F3, F6, F22, F26. Jugées : 29 (verre), 40 (contraste 3,14:1 sur dégradé), 58 (737 mots).

## Axes d’amélioration
Peu coûteux : apostrophes, tabular-nums, tokens. Moyens : hero d’un écran, espacement, mobile. Seul le full règle : tout le système (jetons, composition, carte en HTML au lieu du PDF).
