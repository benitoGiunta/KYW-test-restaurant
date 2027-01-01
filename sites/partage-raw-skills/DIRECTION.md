# Partage · raw-skills · direction (skill website-art-direction)

## Cadre
Site vitrine de Partage, bistro à plats à partager de Charles Jeandrain, rue des Fossés Fleuris 18 à Namur (piétonnier).
Public : Namurois et visiteurs qui veulent réserver une table, lire la carte avec ses prix, savoir quand c'est ouvert.
Décision : direction visuelle pour 4 pages (accueil, carte, maison, infos) + 404. Pas de validation humaine en mode test : choix motivé ci-dessous (hypothèse notée).

## Preuves (visuel seulement)
`data/restaurants/partage/photos/` (19 photos, 2 logos), `site-actuel/` (captures), `dossier.md`. Les faits viennent de `donnees.json`.
Limites : photos de 600 à 1200 px de large (aucune photo utilisable en pleine largeur), aucune vue de la rue.

## Audit
Observations
- Salle : brique peinte crème, sol gris ardoise, chaises en chêne clair, tables à piètement noir (01, 05, 08).
- Sur le mur, un **signe mural** de quatre lames d'ardoise noire ; la 2e a le bas arrondi en demi-lune, la 3e a le haut creusé de la même courbe : les deux pièces s'emboîtent (04, aussi visible en 07 et 08).
- Un **claustra** clair à ajours losangés sépare la salle (05, 07).
- Des suspensions en dentelle colorée et un papier peint rayé taupe dans le couloir (02).
- Logo : capitales géométriques très larges, espacées, gris anthracite, signature « Charles Jeandrain » dessous (20, 21).
- Photos de plats (12, 14, 15, 18) : lumière chaude, fonds bruns, vaisselle grès claire ; verres ambrés (17).
- Site actuel : one-page Divi, héros chef flou, carte en images GIF illisible sur mobile, aucun horaire.
Hypothèses de design
- Le signe mural est l'objet que le client garde en mémoire : il est en face de chaque table et il dit le nom du lieu (deux pièces qui se complètent).
- Le contraste anthracite / crème du logo et du signe suffit comme charpente ; la chaleur vient des photos et d'un seul accent ambré.

## Trois directions
1. **Les lames du signe mural** (photo 04) — les quatre lames d'ardoise deviennent la grille du site : chaque titre de section est posé sur une lame, les photos sont taillées par la demi-lune, les sections s'emboîtent par la même courbe (convexe en bas, concave en haut). Concept : « deux pièces qui s'emboîtent, comme deux convives qui partagent une assiette ».
2. **Le claustra losangé** (photos 05, 07) — trame d'ajours comme masque d'image et comme fond de la carte ; lecture à travers les trous. Risque : la trame est un motif de texture (s13, non retenu), lisibilité de la carte sur trame.
3. **Les suspensions en dentelle** (photo 02) — palette pastel (corail, vert d'eau, moutarde), coupoles comme cadres ronds. Risque : objet présent dans le couloir seulement (une photo, qualité 3), couleurs absentes des plats ; vite « bistro générique ».

Élimination : la direction 3 pourrait servir à n'importe quel café (coupoles pastel) ; écartée.

## Comparaison (critères écrits)
| Critère | 1 Lames | 2 Claustra | 3 Dentelle |
|---|---|---|---|
| Singularité (propre à Partage) | forte : objet unique, fait écho au nom | moyenne | faible |
| Faisabilité avec les photos | 04, 07, 08 le montrent en entier | 05, 07 en partie | 02 seule |
| Lisibilité de la carte | fond crème, lames sombres pour les titres | trame gênante | bonne |
| Aptitude au système (R1) | 4 composants directs | 2 | 1 |

**Choix : direction 1, les lames du signe mural.** Le claustra reste une matière secondaire (filet losangé très discret du pied, pas de trame de fond).

## Objet directeur
Signe mural de quatre lames d'ardoise, fichier `data/restaurants/partage/photos/04-salle-signe-mural.jpg` (visible en entier en 04, en situation en 07 et 08).

## Refero (exécution)
Socle D non téléchargé dans ce run (hypothèse : budget de 40 réponses, phase 1) ; références d'exécution prises dans les règles R1 à R22 et Modern Web Guidance appliquée de mémoire (grid, clamp, `:focus-visible`, `details`). À compléter en phase 2 si besoin.
