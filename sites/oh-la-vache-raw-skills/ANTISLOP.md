# Passe anti-slop, oh-la-vache / raw-skills (30/12/2026)

## Mesure Impeccable 4.13.20
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 14 | 5 | 9 | 10 |
| après | 14 | 5 | 9 | 10 |

Signalements gardés (tous faux positifs ou DA) :
- `cream-palette` x5 : fond « lait » #f6f4ef, palette protégée (DESIGN.md, `14-facade.jpg`).
- `cramped-padding` x9 : sections à fond plein dont le contenu est dans `.wrap` ; au navigateur, gouttière mesurée >= 15 px à 390 px et >= 54 px à 1440 px.

## Changements (hors détecteur)
- Texte : titres et chapeaux de l'accueil, maison, carte, infos réécrits (slogans, chutes à deux-points, « Une table pour ce soir ? » et « Une table ? » remplacés par « Réserver une table ») ; « Le détail » devient « Voir les horaires ».
- UI : numérotation décorative 01 à 05 des plats de l'accueil retirée ; ombres dures au survol des boutons remplacées par un changement de fond (rotation gardée).
- Qualité : liens de navigation et du pied à 44 px de haut.
- Faux contenu : aucun bloc à retirer.

## Faits corrigés
- « treize gins » retiré : `donnees.json` liste 14 lignes Gin'To mais sa rubrique `specialites` dit 13 ; aucun nombre affiché.
- « Service à partir de 11 h ; plus tard le vendredi » (ambigu) : heures de fermeture de `donnees.json` (22 h 30 lun.-jeu., 23 h 45 ven.-dim.).
- « croquettes maison » et « ce qu'on vient manger ici » : non prouvés par `donnees.json`, retirés.

## Gardé en cas de doute
Capitales Barlow (plaques, boutons, navigation), plaques inclinées, taches, poteau : signatures du DESIGN.md. « Vachement bon » : texte du client. Flèches déjà en SVG.

## Contrôles
Build, 5 pages x 1440 et 390 : aucun débordement (390, 800, 390), aucun texte < 13 px, cibles 44 px, `verifier-livraison.mjs` passé après le dernier build.
