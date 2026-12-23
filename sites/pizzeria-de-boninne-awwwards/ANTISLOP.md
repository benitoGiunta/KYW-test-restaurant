# Anti-slop : pizzeria-de-boninne, awwwards (23/12/2026)

## Mesure Impeccable 4.13.20
| | total | slop | distincts |
|---|---|---|---|
| Avant | 16 | 14 | 12 |
| Après | 15 | 13 | 11 |

## Changements
- Texte (13 réécritures) : triade et formules retirées, chutes à deux-points supprimées, « simplement » et « tout est à deux clics » remplacés, note de travail « (selon le site actuel) » retirée.
- UI : surtitre espacé du héros supprimé ; flèches « → » de l'index retirées ; libellés du pied et de la réservation en casse de phrase.
- Qualité : `--t-xs` passé de 12 à 13 px.
- Vérifié à 1440 et 390 (accueil, carte, histoire, réservation) : aucun débordement, aucune erreur JS.

## Signalements gardés
- `italic-serif-display` (7) : italique braise, signature du DESIGN.md.
- `radial-halo` (5 pages, un seul CSS) : lueur du four (`.hero__heat`), pilotée par le module « chaleur » du concept.
- `cream-palette` : thème « farine » de la carte, palette protégée.
- `tight-leading` : `.statement__text`, titrage display (jusqu'à 5,4 rem).
- `undersized-ui-text` « La » : faux positif (em sous clamp), rien sous 13 px mesuré hors pied KYW.
- Braise palpitante en boucle (`motion/four.ts`) : signature déclarée, coupée en mouvement réduit.
- Point final accent de « À table. » : signature du pied.
- Pied KYW à 12 px : `packages/`, hors périmètre.

## Faits
Aucune correction.
