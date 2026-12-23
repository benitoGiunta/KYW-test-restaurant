# Passe anti-slop, yummy-ramen awwwards (23/12/2026)

## Mesures (Impeccable 4.13.20)
| | total | slop | distincts |
|---|---|---|---|
| Avant | 59 | 36 | 10 |
| Après | 23 | 0 | 5 |

## Changements
- Texte : page maison, réservation, 404, méta-descriptions, horaires (« communiqués par le restaurant »), colophon réduit au crédit photo.
- UI : halos des lampes et de l'afficheur retirés ; CTA, menu et libellés en casse de phrase ; pastille de la légende du héros retirée.
- Mouvement : plus de boucle au repos (l'afficheur avance au défilement et après un appui ; la lampe d'en-tête ne pulse plus).
- Qualité : titres du pied et de la réservation en `--t-m` (hiérarchie).

## Gardés
- `hard-offset-shadow` (18) : relief des touches et boutons, signature « la touche s'enfonce ».
- `cramped-padding` « afficheur » (5) : faux positif, bande volontairement rognée.
- « Ticket n° 01 / n° 26 », codes R01, capitales des titres, de l'afficheur et des tickets : concept distributeur (DESIGN.md).
- Pied KYW à 12 px : paquet `packages/kyw-footer`, hors périmètre.

## Faits corrigés
- JSON-LD `acceptsReservations` : false → true (donnees.json `reservation.outil` : téléphone).
