# Passe anti-slop — incorrect-raw-skills (01/01/2027)

## Mesure Impeccable 4.13.20 (detect, --no-config)
| | total | slop | distincts |
|---|---|---|---|
| Avant | 12 | 7 | 9 |
| Après | 1 | 0 | 1 |

## Changements
- UI : 8 surtitres retirés (accueil 2, maison 2, infos, carte, 404) ; la mention « Le classic de la maison » passe dans la description de la vedette.
- UI : libellés en capitales espacées (boutons, navigation, mentions, étiquettes, dates) passés en casse de phrase. Les titres d'affiche ne changent pas.
- Qualité : lettre retournée ambre sur plaque claire (2,5:1) passée en vert nuit sur ambre, comme sur les sections claires.
- Qualité : au survol, les 4 liens de presse et le numéro de téléphone devenaient ambre sur fond ambre (invisibles) ; ils restent en vert nuit.
- Texte : chute « ça se voit au bord », « pas de nappe ni de cérémonie », question « Une table ce soir ? », texte de la 404, « Le plus simple : … » et la redite sur les saisons (carte) réécrits.
- Texte ajouté : une phrase sous « La setlist d'Alexandre », qui remplace le surtitre « Parcours du chef ».
- Faux contenu : aucun trouvé.

## Gardé
- `tight-leading` 0,95 (accueil) : grande citation en police d'affiche, titre display.
- Lettre retournée, jambe, plaque, marqueur Я, palette, polices, mise en page ; ombre et dégradés sur la photo du héros (lisibilité du h1).
- « Pizzas aussi à emporter » : absent de donnees.json, présent dans dossier.md (matière n° 10). À confirmer avec le restaurant.

## Contrôles
- Build OK ; contraste au repos et au survol des liens de `main` sans écart ; pas de débordement à 390, 800, 1440.
- `verifier-livraison.mjs` : ECHEC R19 « mention de méthode visible » sur les 5 pages, dû à « (à confirmer) » dans les horaires du pied (et « Prix à confirmer »). Texte non touché par cette passe (fait non vérifié, signalé honnêtement) : à arbitrer.
