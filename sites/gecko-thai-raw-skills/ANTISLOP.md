# Anti-slop · gecko-thai raw-skills

## Mesure Impeccable 4.13.20 (`--no-config`, dist/gecko-thai/raw-skills/)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 23 | 14 | 9 | 10 |
| Après | 17 | 10 | 7 | 5 |

## Changements
- UI : 5 surtitres en capitales retirés (accueil x2, esprit, adresses, 404) ; la place du blason mobile est tenue par un padding du h1. Interligne des boutons 1,2 → 1,3.
- Texte : valeur « fait maison » resserrée ; 404 sans « La carte, elle » ; « au cœur de » retiré (x2) ; traiteur rédigé en phrase ; double deux-points du Gecko's Mix supprimé ; espace insécable avant « : » dans les descriptions ; question au-dessus du champ de numéro remplacée par un libellé.
- Qualité : tableau de prix de Grez vertical sous 640 px (tous les prix visibles à 390 et 360) ; « Grez-Doiceau » insécable dans le h1.
- Faux contenu : aucun trouvé. Aucun fait ni prix modifié.

## Signalements gardés
- `cream-palette` (x5) : fond riz de la palette déclarée.
- `repeating-stripes-gradient` (x5) : la natte, matière déclarée.
- `hard-offset-shadow` (x6) : ombre d'encre du carré « collé / tamponné », signature déclarée.
- `tight-leading` 0,95 (x1) : titre d'affiche, hors règle.

## Gardé à dessein
- « Pas de précuit, pas de réchauffé » et « ingrédients frais et de qualité » : formules du client.
- « Home made by Geckos » au pied : signature du client.

## Hors périmètre (restes de REVUE-2, comportement)
- F2 n° 2 : la recherche par numéro répond au prix de Grez volet Namur ouvert. F2 n° 3 : l'index des familles ramène à Grez.
- Le texte traiteur est désormais écrit dans `pages/infos.astro` (source : champ `traiteur` de donnees.json).

## Contrôles
Build OK. Captures à 1440 et 390 : site reconnaissable. Débordement horizontal nul sur les 5 pages à 360 (après animation d'entrée), 390, 800 et 1440.
