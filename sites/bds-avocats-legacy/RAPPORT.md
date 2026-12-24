# BDS - Avocats · variante legacy · 2026-12-24

## Approche conservée vs site d'origine
| Élément | Origine | Legacy |
|---|---|---|
| Type | multi-pages | multi-pages, routes /avocat/ et /matiere/ conservées |
| Nav | rail latéral noir | rail conservé ; menu popover sur téléphone |
| Hero | peinture du cabinet | conservé (Poster) |
| Matières | carrousel | rangées (dérogation gate 18) |
| Animations | carrousel, effets | un seul reveal (filet de section), mouvement réduit respecté |
| Pages intérieures | titre puis contenu | ouverture plein écran (titre et image du cabinet), puis contenu (44c/44d) |

## Axes traités
Détail dans AUDIT.md et DESIGN.md : lisibilité, mobile 320 à 1920, contraste, formulaire avec mise en garde, mentions légales, déontologie.

## QA (phase 3)
- Corrigé : lien tel vide sur /contact/ (compilateur Astro et liens dans un `<template>`) ; logo en bloc noir sur le rail (mix-blend) ; six pages intérieures dont le premier écran débordait ou était vide (composant Ouverture) ; portraits d'équipe recadrés ; coupure « Protection des personnes » ; graisses 700.
- Le 404 signalé par les captures (contraste, petite cible) était la page de secours du serveur de test, non revérifiée au-delà du rendu de 404.html.
- Formulaire testé : erreurs sur 4 champs vides, puis message « Rien n'a été envoyé ».

## sloplint
- Before : 41 FAIL, 14 REFLEX. After : 0 FAIL, 0 REFLEX (9 routes, render tourné), 17 WAIVED (77, 78, 79, 44c, raisons en tête de page.css).
- WARN écartés : F2 (spread JavaScript, faux positif) ; 28a (vignette hors premier écran) ; F15 (écarts de colonnes volontaires) ; F19 (graisses 400/500/700/800, le 700 vient du gras par défaut) ; kept (le before porte sur le HTML sauvegardé, non rejoué : « nothing recorded »).
- Dropped et reworded : en tête de src/styles/page.css. Captures : .hallmark/shots/. Build : 28 pages, OK.

## Reviews
Finish review par sous-agent : non faite (aucun outil de sous-agent dans cette session). Contrôle visuel par l'agent de QA seulement. Jury : non lancé.

## Faits manquants et sections retirées
Aucun placeholder. Non publiés, donc absents : horaires, aide juridique, langues, barreau de J.-L. David et V. Thirion.
Contrôle déontologique (grep § 9) : seules occurrences « N% » (valeurs CSS/SVG, pas du texte commercial). Non couvert par le grep, à valider par le cabinet : la page Honoraires reprend la « commission supplémentaire » en cas de gain et la méthode au pourcentage « tenant compte du résultat obtenu », publiées par le cabinet (complément admis, le pacte exclusif étant interdit).

## Demande de matériel
Photo la plus utile : la façade réelle du cabinet, chaussée de Dinant, 1600 x 2000 px. Ensuite une photo d'équipe en format portrait ou 4:3 plus large.
À confirmer : avocats par matière ; guillemet fermant de la citation dans l'article.

## Leçons structurelles
Voir data/usage/avocats-1/lecons-proposees/bds-avocats.md.

## À signaler au cabinet (révision 1)
L'article « Dommage aux biens » reprend des fautes du site actuel, corrigées dans la maquette : « confirmer » (confirmé), « de Anvers » (d'Anvers), « au juge de fond » (au juge du fond), « A cet égard » et « A l'inverse » (À).
Le barreau de Me D'HARVENG n'est plus affiché : sa fiche ne précise pas son inscription actuelle.
