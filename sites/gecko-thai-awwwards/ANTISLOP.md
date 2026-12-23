# Anti-slop · gecko-thai awwwards (23/12/2026)

Impeccable 4.13.20 : avant 9 signalements (0 slop, 9 quality, 8 distincts) ; après 9 (0 slop, 8 distincts).
DA inchangée : orange #ef5c0f, noir #17110c, riz #f3e4c8 ; Tanker + General Sans ; horloge de retrait, palettes à bascule, numéros de la carte.

## Changements
- Texte (~20 réécritures) : slogans « X, un même Y » et triades remplacés, chutes à deux-points et question rhétorique retirées, « au cœur de » retiré, méta et 404.
- UI : libellés (retrait, pied, titres de prix, « piquant », horloge, rideau) en casse de phrase sans interlettrage ; --t-xs 13 px.
- Mouvement : dérive de repos du tableau bornée à 4,5 s ; deux-points clignotants limités à 5 s.

## Faits corrigés
- N° 79 Kai Jiow : 10 € (Grez) / 9 € (Namur), et non les prix par accompagnement (site-actuel/pages/cat/plats-principaux{,1}.html).
- Équipes : « Accueil de Gecko … » et non « qui cuisinent » (donnees.json `equipe`).
- Namur : « Fermé les jours fériés » ajouté (dossier.md, ligne 22).

## Signalements gardés (faux positifs)
- low-contrast :hover 1,0:1 : remplissage du bouton par background-image, lisible au navigateur (capture).
- low-contrast 404 crème sur orange : en-tête transparent posé sur la section noire ; le détecteur lit le fond du body.
- cramped-padding : filet annulé en style inline (.traiteur) et filets de section avec padding-block (.cat).

## Gardés (DA)
- Titres, boutons et navigation en capitales ; « 1. Choisir, 2. Commander, 3. Retirer » (étapes réelles) ; « Home made by Geckos » ; secondes de l'horloge (donnée vivante).

## À traiter
- motion/retrait.ts ignore les jours fériés : peut annoncer Namur ouvert le 25/12 ou le 01/01.
