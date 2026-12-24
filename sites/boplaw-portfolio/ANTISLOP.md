# ANTISLOP · boplaw portfolio (24/12/2026)

## Mesure Impeccable 4.13.20 (`--no-config`, dist)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 20 | 0 | 20 | 2 |
| Après | 4 | 0 | 4 | 1 |

## Changements
- Texte : résumé Construction sans chute à deux-points (« Les obligations des concepteurs, des maîtres d'œuvre et des maîtres de l'ouvrage. ») ; même correction au chapô de la page Matières.
- Texte : alt « Portrait d'Olivier Lambert » (élision, F3-a de la revue 2).
- UI : surtitre « Matière 06 » retiré au-dessus du h1 des dix pages matière.
- Qualité : interlignage porté à 1,3 (matières voisines, listes d'avocats), défaut `tight-leading` (16) levé.

## Gardé
- `gray-on-color` (#b4c0c9 sur #10233a, 4) : encre atténuée de la palette, teinte bleutée, contraste d'environ 8,5:1.
- Compteur « 01 / 10 » de la pile et numéros de l'index : repérage dans les dix panneaux, concept du gabarit d10.
- Ombres des panneaux et bords qui dépassent : signature de la pile.
- Honoraires, engagements et présentation du cabinet : mots du cabinet.

## Contrôles
- Boucles : aucune (`repeat: -1`, `setInterval`, `infinite`) ; les `gsap.ticker` servent à Lenis et au chargeur, qui se retire. Images identiques à 6 s et 7,5 s (accueil, matière, avocats ; 1440, 1280, 390).
- Aucune question adressée au visiteur. 0 erreur console, 0 débordement. « Les dix matières » mesure 44 px.
- Contrôle métier : aucune ALERTE. Aucun fait ajouté, retiré ou modifié.
