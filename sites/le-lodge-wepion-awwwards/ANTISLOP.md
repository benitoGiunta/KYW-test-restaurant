# Anti-slop : Le Lodge Wépion, awwwards (23/12/2026)

## Mesure Impeccable 4.13.20
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 21 | 16 | 5 | 14 |
| après | 15 | 13 | 2 | 10 |

## Changements
- Sur-titres retirés (carte, histoire, réservation, 404) ; libellés en casse de phrase à 14 px, sans interlettrage ; « · » des mentions d'accueil remplacés par une phrase.
- Texte : phrase-manifeste de l'accueil (triade et « pas X mais Y ») réécrite, titre « Une table, trois façons » remplacé par les trois moyens, doublon de la carte retiré, 404 et sa méta.
- Interlignage 1,3 sur `.passage__val`, `.repere__nom`, `.plat__nom`.

## Signalements gardés
- `italic-serif-display` (13) : l'italique Gambetta d'accent est déclarée au DESIGN.md.
- `tight-leading` 1,02 (2) : phrase en corps display (`.statement p`, `--t-xl`).
- Hors détecteur : onde de la berge en boucle (signature déclarée, immobile en mouvement réduit, sans bouton pause) ; titres « côté berge / côté relais / Deux rives » (concept).

## Faits corrigés
- Le tea-room était décrit au présent alors que Wépion est fermé (donnees.json, `statut.actif_a_wepion: false`) : passé à l'imparfait.

## À signaler
- `tokens.css` : chemins de polices codés en dur (`/le-lodge-wepion/awwwards/fonts/`).
