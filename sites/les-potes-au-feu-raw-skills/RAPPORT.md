# RAPPORT · Les Potes au Feu · variante raw-skills

## Livré
4 pages (accueil, carte, Les Potes, infos) et 404, dans `dist/les-potes-au-feu/raw-skills/`. Direction « les assiettes de couleur ».

## QA
- Build OK ; `verifier-livraison.mjs` OK (R19, R21 ; polices 52,3 Ko).
- QA-build : 0 erreur console, 0 requête en échec, CLS 0 ; LCP mobile accueil 2,06 s (4G lente, CPU x4). La violation de contraste relevée sur la « 404 » vient de la page d'erreur servie par le serveur de test.
- Les 28 et 21 contrastes « à revoir » d'axe (texte sur matière) n'ont pas été mesurés un à un.
- R1 à R22 : voir CONTROLE.md (R3 et R5 tenus avec réserve).
- Avertissements d'audit non corrigés : tirets demi-cadratin des horaires, robots.txt et sitemap (faux positifs sous chemin de base).

## Éléments illustratifs ou manquants
- Rangée de l'accueil : trois services sur quatre sont des assiettes à initiale (L, B, S), faute de photo du plat.
- Plan d'accès : dessin abstrait, avec liens OpenStreetMap et Google Maps.
- Aucun e-mail public : réservation en ligne ou par téléphone.
- Photos des plats en 550 px : affichées en petit format.
- Mention « Maquette KYW, certaines données sont illustratives » sur chaque page.
