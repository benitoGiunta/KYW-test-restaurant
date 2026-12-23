# ANTISLOP : Yayami Sushi, portfolio

Impeccable 4.13.20 (`detect --json --no-config dist/yayami/portfolio/`) :

| | total | slop | défauts distincts |
|---|---|---|---|
| avant | 22 | 16 | 5 |
| après | 0 | 0 | 0 |

## Changements
- Texte (11 passages) : chutes à deux-points, redite « à emporter ou livrés », « Du chirashi bowl à la Sakana Box », « Trois façons », 404, statut d'ouverture.
- UI : nom en eyebrow au-dessus du h1 retiré ; libellés en casse de phrase ; numéros 01/02 (carte, menus, « À savoir ») et flèches retirés.
- UI : lueurs des pastilles et pulsation en boucle retirées ; `background-clip:text` sans effet visuel retiré des tubes.
- Qualité : texte mini 13 px, interlignages 1,3 hors titres, en-tête et navigation à 44 px.
- Faux contenu : aucun trouvé.

## Gardés (identité, DESIGN.md)
- Tubes néon en contour rouge en capitales, lueur du titre d'accueil (enseigne qui s'allume), halo au pointeur, loader horloge.
- Palette, Panchang et Supreme, mosaïque, volets du héros.
- « Lumière éteinte » (404) et « Japanese Sushi & take away » (baseline réelle du restaurant).

## Faits corrigés (data/restaurants/yayami/donnees.json, src/data/carte.json)
- « Nouilles udon aux viandes » incluait les scampis : « Nouilles udon garnies ».
- « Dernières arrivées à 22h » : heure de dernière arrivée non sourcée, remplacé par « Ouvert jusqu'à 22h » (horaires).
- « Du chirashi bowl à la Sakana Box » : l'accueil n'affiche que 6 des 9 menus, sans la Sakana Box.
- Retouche de l'orchestrateur : en-tête mobile resserré (padding vertical 0, row-gap 0) pour compenser les cibles 44 px ; la navigation revient à ~8 px de sa position d'origine sur le héros (comparaison avant/après à 390 px).
