# Anti-slop · sabai-sabai-raw-skills (02/01/2027)

## Mesure Impeccable 4.13.20 (dist/sabai-sabai/raw-skills/)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| avant | 20 | 20 | 0 | 12 |
| après | 11 | 11 | 0 | 3 |

## Changements
- UI : 9 surtitres (kickers) retirés sur les 5 pages ; leur information utile est passée dans le texte (accueil : « Cuisine thaïe et dim sum » avec l'adresse ; carte : « aux prix sur place » ; 404 : « Erreur 404 »). Règle CSS `.surtitre` supprimée.
- UI : libellés de la tour, de la citation et de la presse passés en casse de phrase, sans interlettrage, à 17 px (mêmes polices et couleurs).
- Texte : « Quand venir, et comment manger » devient « Horaires, sur place et à emporter » ; « Goûter tout cela rue Bervoets » devient « Au 59 de la rue Bervoets ».
- Typographie : apostrophes courbes dans les titres de presse (`data.js`).
- Faux contenu : aucun trouvé (ni faux avis, ni statistique sans source, ni formulaire factice).

## Signalements gardés
- `repeating-stripes-gradient` (5) : tressage de bambou, matière du concept (DESIGN.md R1, R9).
- `radial-halo` (5) : bouton et fibres du couvercle tressé (`motion.css`), objet directeur et non un halo.
- `side-tab` (1) : bord haut de `.tour__panier`, cerclage des trois paniers.
- Hors détecteur, gardés : capitales Antonio des titres, boutons, navigation et cerclage (voix déclarée), numéros d'étage 01 à 25 de la carte, pinces, vapeur (une seule fois), flèches SVG, titre « La carte, étage par étage » (le seul avec la métaphore).
- « Le Pad Thai préféré des Belges » : citation de la carte (donnees.json), gardée.

## Contrôles
- Build et `verifier-livraison.mjs` passent. Captures 1440 et 390 des 5 pages : DA inchangée ; aucun débordement (390 → 800 → 390), aucune erreur JS.
- Palette, polices, mise en page, photos et faits inchangés ; aucun fait à corriger.
