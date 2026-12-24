# Anti-slop, La Cittadella portfolio (23/12/2026)

## Mesure (Impeccable 4.13.20)
Avant : 74 signalements (47 slop, 27 quality), 32 distincts. Après : 39 (20 slop, 19 quality), 21 distincts.

## Changements
- Texte : « véritables », « goût unique », « pizzaïolo passionné… comme là-bas » retirés ; « Dix ans en Italie, puis Namur » ; « Lire l'histoire ».
- UI : 6 surtitres retirés, libellés et boutons en casse de phrase, rebonds remplacés par des sorties douces, ombres dures retirées, `--t-xs` à 13 px.
- Boucles : bandeau d'état fixe (adresse et réservation masquées sous 768 px), flottement des objets joué une fois, pastille liée au défilement.
- Faux contenu : formulaire annoncé comme ne transmettant aucun champ.
- Jours fériés belges : le bandeau n'affirme plus « ouvert / fermé » ; ligne « Jours fériés » sur les cartes d'horaires.

## Signalements gardés
- `cream-palette` : palette lin protégée. `italic-serif-display` : italique Zodiak des titres (DA).
- `low-contrast` survols 1,0:1 : remplissage corail en `::before`, vérifié au navigateur. 2,7:1 : aucun élément au repos ne porte ce couple.
- `low-contrast` 1,5:1 : mot géant « Livré », décoratif (`aria-hidden`), signature.
- `cramped-padding` footer et sections : contenu inséré par `.wrap`, mot géant rogné. `tight-leading` : titre display.
- Capitales conservées : noms des plats à la carte, texte circulaire de la pastille.
- « Toute la saveur des pizzas » : slogan du restaurant.

## Faits corrigés
- Namuroise : « 12 € » devient « dès 12 € » (`src/data/carte.json`, menu du site actuel « à partir de »).
- Quartiers : 5 ajoutés (site-actuel/pages/livraison-de-nourriture-a-emporter.html).

## Ouvert
- Horaires : 3 sources divergentes (donnees.json) ; aucun horaire de jour férié au dossier.
