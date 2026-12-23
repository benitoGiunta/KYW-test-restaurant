# Anti-slop : pizzeria-doria legacy

## Mesures (Impeccable 4.13.20)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 1 | 0 | 1 | 1 |
| après | 1 | 0 | 1 | 1 |

Passe manuelle : ni capitales espacées, ni flèches, ni dégradé de texte, ni halo, ni boucle infinie.

## Changements (texte seulement, 3)
- Accueil : « Une histoire de famille » devient « La maison de Rocco et Luigi ».
- Accueil : « En cuisine : … » réécrit en phrase sans deux-points d'annonce.
- Menu : « Pâtes … Eggusto : 2,50 € de plus » devient « Supplément de 2,50 € pour les pâtes … ».

## Gardé
- `undersized-ui-text` « dès » (2,88 px) : faux positif, mesuré au navigateur à 14,4 px (390) et 33,7 px (1440).
- « De la marinara à la Maradona. » : amplitude réelle de la carte (7,50 € à 18 €), pas une fausse gamme.
- « Venez passer un moment chaleureux et convivial… » : phrase du client (`donnees.json`, `baseline`).
- Tuiles (horaires, avis, contact), carte crème et ombre douce, reveal unique : signatures et mise en page du DESIGN.md.
- Mention KYW à 12 px : composant partagé `packages/kyw-footer`, hors périmètre.

## Faits
Aucun fait corrigé. À confirmer : la phrase « à partir de 50 €, une bouteille… » ne dit pas qu'elle est offerte et
ne figure pas dans `donnees.json` ; laissée telle quelle.
