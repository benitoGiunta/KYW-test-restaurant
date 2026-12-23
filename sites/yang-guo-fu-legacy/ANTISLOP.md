# Anti-slop : yang-guo-fu legacy (23/12/2026)

## Mesure (impeccable 4.13.20)
Avant : 5 signalements (0 slop, 5 quality, 3 distincts). Après : 5 (0 slop, 3 distincts).

## Texte (7 passages)
- Héros : chute à deux-points « composez votre bol, payez au poids » réécrite.
- Composer : « Quatre gestes, puis la pesée. » remplacé par la consigne concrète.
- « Commande minimum à partir de 400 g » (redondant, 2 fois) : « Commande à partir de 400 g ».
- Malatang : « Il s’agit d’une sorte de » raccourci ; formule « goût intense… grande variété » remplacée.
- Légende de la bande : deux-points retiré.

## Signalements gardés
- `cramped-padding` `.banner` : faux positif (bandeau de 45 px, texte centré, lien de 44 px).
- `low-contrast` 4,0:1 orange sur `.band` : faux positif (chiffres de 36 à 60 px, seuil grand texte 3:1 ; mesuré au navigateur).
- `hard-offset-shadow` : DA (ombre dure déclarée dans DESIGN.md, ticket de pesée et estimateur).
- Copie du client (« Qu’est-ce que le malatang ? », « Recommandations du chef ») : voix gardée.
- Étapes numérotées (vraie séquence), pastille « Vegan » (information réelle).
- Dimanche : « Nous contacter au 081 60 08 89 » (horaire absent de donnees.json), formulation neutre.

## Faits corrigés
Aucun. Captures 1440 et 390 (accueil, contact) : mise en page inchangée, aucun débordement.
