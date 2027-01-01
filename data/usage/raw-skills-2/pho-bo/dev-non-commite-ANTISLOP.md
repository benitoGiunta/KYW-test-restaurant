# ANTISLOP : pho-bo-raw-skills (01/01/2027)

## Mesures (impeccable 4.13.20, dist/pho-bo/raw-skills/)
| | Total | Slop | Défauts distincts |
|---|---|---|---|
| Avant | 24 | 10 | 14 |
| Après | 19 | 5 | 9 |

## Changements
- UI : 5 surtitres (eyebrows) retirés sur l'accueil, la carte, La boîte et infos ; le texte « Le bol qui donne son nom » retiré (étiquette S1·S2 gardée). « 40 références » passe dans le chapô de la carte.
- UI : `.meta` et « Vider » sans capitales espacées (casse de phrase).
- Texte (15 réécritures) : titres-slogans et chutes à deux-points remplacés par le sujet ou l'action, triade de La boîte, 404.
- Faits : « Pas de salle à réserver » devient « pas de table à réserver » (`donnees.json` : aucune réservation de table, présence d'une salle inconnue).
- Faits : « végétarien dans presque chaque rubrique » remplacé par les cinq rubriques concernées (`donnees.json`, carte).
- Qualité : focus blanc sur fond rouge (il était rouge sur rouge) ; cibles de 44 px (nav, bouton d'en-tête, liens d'action, codes de la carte, index).

## Contrôles
Build OK ; 5 pages à 1440 et 390 : aucun débordement, aucune erreur JS ; 390 → 800 → 390 sans débordement.

## Signalements gardés
- `cream-palette` (5) : palette protégée, fond du site actuel.
- `cramped-padding` sections (6 distincts) : faux positifs, le retrait vient de `.wrap`.
- `cramped-padding` `.grille__piste` (2 distincts) : barres horaires positionnées en absolu, voulu.

## Tells gardés (identité)
- Anton en capitales sur la nav, les boutons et les liens d'action : voix d'affiche, non espacée de façon marquée.
- Étiquettes-code inclinées avec petite ombre dure, bord de ticket, trame kraft : signatures du DESIGN.md.
- Flèches SVG des liens et CTA (décision du 30/12/2026) ; étapes 1-2-3 (vraie séquence, R2).
- Ligne « S1 Soupe phở » au-dessus du h1 d'accueil : montre le code au premier écran.
- « Tout part dans la boîte », « Cette boîte est vide » : concept de la boîte.
