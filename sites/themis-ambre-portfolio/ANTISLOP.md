# Passe anti-slop, themis-ambre portfolio (24/12/2026, avocat-v1)

## Mesures (Impeccable 4.13.20, `detect --no-config dist/themis-ambre/portfolio/`)
| | total | slop | quality | distincts |
| --- | --- | --- | --- | --- |
| Avant | 48 | 48 | 0 | 18 |
| Après | 48 | 48 | 0 | 18 |

## Changements (hors détecteur, passe manuelle)
- Texte : surtitre « Themisambre · avocats à Namur » retiré du hero ; titre « au cœur de Namur » devenu « à Namur » ;
  « mais aussi » retiré ; phrase de remplissage avant le bouton honoraires retirée, bouton « Voir le taux et les frais » ;
  question rhétorique de la page Nous écrire remplacée par une phrase directe.
- UI : flèches « → » et « ← » retirées des liens de texte (« Tous les avocats ») ; référence du rideau en casse de phrase
  (plus de capitales espacées).
- Qualité : `--t-xs` 12,5 px porté à 13 px ; descriptions des matières, libellés du formulaire et phrase sous le bouton
  au corps de 17 px (F2-1 de REVUE-2).
- Faux contenu : aucun trouvé. Faits : inchangés.

## Signalements gardés
- `cream-palette` (16) : papier #F2EEE6, palette protégée.
- `italic-serif-display` (16) : h1 en Boska italique, typographie du gabarit « Le dossier annoté ».
- `repeating-stripes-gradient` (16) : lignes de papier réglé, concept du dossier.

## Gardé hors détecteur
- Annotations au stylo, notes de marge inclinées, folios §, onglets : signatures.
- Flèche des lignes du registre des matières : seul indice visuel de lien au repos.
- Grep déontologie : occurrences sur /honoraires/ seules (conditions générales du cabinet).
- Mention KYW à 12 px : composant `packages/kyw-footer`, hors périmètre.

## Contrôle
Build OK ; accueil, matières, Nous écrire à 1440 et 390 : aucun débordement ni erreur console.
