# Anti-slop · lunch-garden-raw-skills (02/01/2027)

## Mesures Impeccable 4.13.20
| | total | slop | quality | distincts |
|---|---|---|---|---|
| Avant | 18 | 8 | 10 | 6 |
| Après | 15 | 5 | 10 | 3 |

## Changements
- UI : 4 surtitres au-dessus des h1 retirés (carte, maison, infos, 404) et règle `.surtitre` supprimée ; titres du pied en casse de phrase.
- Texte (14 réécritures) : chute à deux-points de l'accueil, « la carte, elle » (404), « vous attendent », deux titres en question, répétitions « à emporter » et « groupes ».
- Promesse sans système : « On vous garde une place à la grande table » (aucune réservation pour les familles) remplacé par « Le parking du restaurant est gratuit » (donnees.json > equipements).
- Exactitude : « Servi comme tous nos plats avec… » généralisait à toute la carte la mention des plats du lunch et dîner (donnees.json > carte) : « comme tous nos plats » retiré.
- Faits déplacés : les horaires du surtitre de la carte passent dans la note des prix ; « Erreur 404 » passe dans le chapô.
- Qualité : « Resto GB » et ses guillemets ne se coupent plus.

## Gardé
- `cream-palette` (5) : fond faïence déclaré dans DESIGN.md.
- `cramped-padding` (10) : sections à fond perdu avec conteneur intérieur, et Marli vide (cercle sans texte) ; faux positifs.
- Étiquettes de marli au-dessus de certains h2 (heure, jour, année) : signature déclarée.
- 4 cartes « Menus et deals » : grille des tarifs retenue dans DESIGN.md (O6), gardée pour ne pas changer la mise en page.
- « La journée commence toujours par un « Bonjour » » et « Belge, local et accessible » : voix du client.

## Contrôle
Build et liste R19 OK. Captures 1440 et 390 des 5 pages relues ; aucun débordement (390 → 800 → 390), mouvement réduit.
