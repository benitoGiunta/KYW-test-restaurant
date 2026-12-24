# Anti-slop (2026-12-23)

## Mesures Impeccable 4.13.20
Avant : 113 signalements, 6 « slop », 31 distincts. Après : 79 signalements, 5 « slop », 9 distincts (64 = ombre dure du gabarit).

## Changements
- Texte : formules et chutes à deux-points retirées (accueil, carte, malatang, venir, 404) ; « À table ? » devient « Commander ».
- Dimanche : « non communiqué » remplacé par un renvoi au téléphone (cartes, pied, pastille, infos pratiques).
- UI : libellés en casse de phrase sans interlettrage ; flèches et numéros de galerie retirés (cœur du disque : 麻辣).
- Mouvement : rebonds retirés ; bandeau et disque suivent le défilement ; lévitation limitée à 3,6 s.
- Qualité : orange foncé (#bf3f00) sous le petit texte « Commander » et au survol du nom ; interlignage 1,3 ; caractères chinois ≥ 13 px ;
  disque lisible à 390 px ; double numérotation de la définition corrigée ; pied KYW à 13 px.

## Signalements gardés
- `hard-offset-shadow` : filet et ombre dure, signature du gabarit « Affiche ».
- `cream-palette` : palette protégée (DESIGN.md).
- `low-contrast :hover` 1,0:1 : faux positif (fond en `::before`), vérifié au navigateur.
- `low-contrast` 3,5:1 crème sur orange : orange du logo ; textes relevés au navigateur en grand corps.
- `undersized` « / 100 g » : faux positif (62 px mesurés en 1440).
- `cramped-padding` : bandeau pleine largeur et plan SVG, volontaires.

## Faits
Aucune correction (horaires, prix, adresse conformes à data/restaurants/yang-guo-fu/donnees.json).
À signaler : donnees.json relève des horaires tiers contradictoires (Namur CentreVille) ; ceux du site du client sont gardés.
