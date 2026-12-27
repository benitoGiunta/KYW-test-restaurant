# Rapport · Don Dino · raw-skills

## QA
- Build réussi, R19 tenu (5 pages, polices 46 Ko), aucun débordement horizontal à 390 et 1440.
- Audit (agent captures) : 0 FAIL, 6 WARN (tirets des plages horaires, ni robots.txt ni sitemap sous le chemin de base). Ses captures couvraient accueil, carte et la 404 brute du serveur : maison, infos et la 404 de marque ont été capturées en phase 3.
- Tableau R1 à R20 : `CONTROLE.md` (`socle_d5`). R5 et R8 partiels.

## Corrections de la phase 3
1. Maison en mobile : la fiche « cinq lignes » était coupée à droite (valeurs non repliables).
2. Carte et accueil : les blocs photo débordaient de leur cadre (`picture` à 100 % de hauteur), ce qui faisait passer les légendes de la sélection sous l'index.
3. Carte : la mention manuscrite « la carte », blanche sur fond crème, était illisible ; passée en vert.
4. Infos à 1440 : vide au-dessus du titre réduit (photo en 3:2).
5. Accueil en mobile : photo de tête floue (recadrage) ; `sizes` augmenté.

## Éléments manquants (formule client)
- Boissons et vins : la carte est disponible sur place.
- Desserts : à découvrir sur place.
- Avis et articles de presse : non affichés.

## Placeholders
Aucun contenu inventé ni illustratif affiché. La mention « Maquette KYW, certaines données sont illustratives » figure sur chaque page.
