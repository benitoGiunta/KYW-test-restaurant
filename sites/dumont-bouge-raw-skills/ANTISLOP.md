# Passe anti-slop · dumont-bouge (raw-skills), 30/12/2026

## Mesures Impeccable 4.13.20 (`dist/dumont-bouge/raw-skills/`)
| | total | slop | quality | défauts distincts |
|---|---|---|---|---|
| Avant | 13 | 7 | 6 | 7 |
| Après | 10 | 5 | 5 | 4 |

## Changements
- UI : surtitres en capitales espacées retirés (accueil, maison) avec leur style ; « Chaussée de Louvain » passe dans le chapô.
- UI : numéros 01/02/03 de « Ce qui se fait chaque jour » remplacés par un court coup de pinceau (liste `ul`). Retire aussi le contraste 3,7:1 des numéros.
- Texte, titres : « Au comptoir et à table », « Réservez une table ou commandez un gâteau », « Les gâteaux entiers sont à la commande », « Passez au comptoir à Bouge », « Dumont Bouge en ligne », « Page introuvable ».
- Texte, corps : phrase sur les bocaux de tiramisu réécrite sans chute à deux-points ; « Depuis 1958 » répété sous le grand « 1958 » retiré.
- Faux contenu : aucun trouvé. Faits : aucun modifié. Les « Prix à confirmer » restent.

## Signalements gardés
- `cream-palette` (5) : crème #fbf6f1 du DESIGN.md, palette protégée.
- `low-contrast` 4,0:1 sur `a.lien-trait` (3) : faux positif, le « gradient » rose est le soulignement de 2 px, le texte n'est pas posé dessus.
- `cramped-padding` `<svg>` : plan d'accès à fond perdu, tracés voulus jusqu'au bord.
- `cramped-padding` `.ouverture-maison` : photo à fond perdu à droite, mise en page voulue.
- Signatures gardées : coup de pinceau derrière un mot des titres, étiquettes inclinées, diagonales, « 1958 » géant, `404`.

## Contrôles
- Build et `verifier-livraison.mjs` OK ; noindex, mention et pied KYW inchangés.
- 1440 et 390 sur les 5 pages : aucun débordement (aller-retour 390, 800, 390 compris), aucun texte sous 13 px.
- Planche lue : accueil et maison à 1440 et 390, 404 à 390. Ensuite, `.geste` aligné en haut (les trois traits au même niveau), rebuild sans nouvelle capture.
