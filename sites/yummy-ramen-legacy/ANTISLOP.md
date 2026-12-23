# Anti-slop : yummy-ramen legacy (23/12/2026)

## Mesures (Impeccable 4.13.20, dist/yummy-ramen/legacy/)
- Avant : 1 signalement (slop 1, 1 défaut distinct : `side-tab` sur la ligne du jour des horaires). Après : 0.

## Changements
- Texte (7) : chapô du héros, chapô « À propos », « Le bol en pierre », note sous les horaires, crédits photos, texte et bouton de la 404.
- UI : filet latéral du jour courant remplacé par un fond `--color-paper-3` ; numéros 01/02/03 des légendes photos retirés.
- Faux contenu : gyoza, tempura et yakitori étiquetés illustratifs (rendu de banque d'images selon `dossier.md`).
- Qualité : 404, bouton étiré sur la hauteur (grille sans `align-content: start`) corrigé ; « Œuf », « bœuf », « Mochi glacé » (orthographe).

## Gardé
- Capitales des titres, onglets et boutons (Sofia condensée, DA), prix géant « dès 9,80 € » (signature), grain, « À bientôt. ».
- Reveal unique de la photo du héros (sans boucle, coupé en mouvement réduit). Note du pied KYW sous 13 px : `packages/`, hors périmètre.

## Contrôles
- Captures 1440 et 390 (accueil, 404) : DA reconnaissable, aucun débordement horizontal.

## À vérifier avec le client
- Horaires : site 12:00-15:30 / 18:00-22:30 (`donnees.json`) ; carte imprimée et Rankeat 12-15 h / 18-22 h (`dossier.md`).
- Commande : le site pointe `yummyramen.be/bestellen/`, `donnees.json` cite `yummyramennamur.be` (« à confirmer »).
