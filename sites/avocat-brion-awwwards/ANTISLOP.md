# Anti-slop : avocat-brion awwwards (24/12/2026)

## Mesures Impeccable 4.13.20 (`dist/avocat-brion/awwwards`)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 7 | 0 | 7 | 2 |
| après | 7 | 0 | 7 | 2 |

## Protégé (DESIGN.md)
Palette #e8ebe9 / #0e2422 / #445854 / #a9b6b1 / #1d37c4 ; Bricolage Grotesque et Atkinson Hyperlegible Next ; signature du paraphe (cases et fil), rideau, mise en page.

## Changements (texte seul, 8 passages)
- Chutes à deux-points réécrites : chapeau des matières, chapeau du rendez-vous, territoire, loyauté et secret professionnel (2 phrases).
- Question rhétorique (« Votre question touche une de ces matières ? ») remplacée par une phrase directe.
- CTA vague « Préparer votre prise de contact » remplacé par « Contacter le cabinet ».
- Aucun fait ajouté, retiré ni corrigé. UI et CSS inchangés ; aucun faux contenu trouvé.

## Signalements gardés
- `low-contrast` :hover 1,9:1 (6) : faux positif. Le détecteur ignore le remplissage en dégradé ; au navigateur, le bouton du menu affiche l'encre #0e2422 sur fond #e8ebe9 et celui du héros #e8ebe9 sur #0e2422.
- `tight-leading` 0,95 (1) : interlignage des titres display (`.display`), échelle typographique protégée.
- Flèches « → » de l'index des matières : gardées (seul repère de lien de ces grandes lignes, survol décrit au DESIGN.md).
- « Parlons de votre dossier » (pied) : gardé, lié à la case finale du concept.
- Tournures reprises du client (devise, « taille humaine », « en conseil comme au contentieux ») : voix conservée.

## Contrôle
Build OK ; grep déontologie : seules occurrences « 3% » et « 63% » dans des URL de la page rendez-vous. Captures 1440 et 390 (accueil, matières, rendez-vous), mouvement réduit : site reconnaissable, aucun débordement horizontal sur accueil, matières, cabinet et rendez-vous.
