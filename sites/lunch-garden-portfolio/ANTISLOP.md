# Anti-slop : lunch-garden portfolio (23/12/2026)

## Mesure Impeccable 4.13.20 (dist/lunch-garden/portfolio/)
- Avant : 98 signalements (65 slop, 33 quality), 32 défauts distincts.
- Après : 45 signalements (24 slop, 21 quality), 23 défauts distincts.

## Changements
- Texte : accroches, introductions de carte, méta, 404 et messages d'état réécrits (deux-points, triades, « à prix doux ») ; heures au format 8h30.
- UI : surtitres retirés (accueil, venir, 404) ; boutons, plats, bandeau et pied en casse de phrase.
- Boucles : bandeau d'état fixe (état et parking seuls à 390 px), pastille « attrapez-moi » fixe, flottement des objets joué une fois.
- Rebond : gardé sur le héros et les boutons (DESIGN.md), retiré de la nav, des tirages et de la table.
- Qualité : --c-corail-ink foncé (#c9432d → #b23a26, 4,0:1 avant sur lin).

## Faits corrigés
- Student Deal : « moins de 28 ans » → « 28 ans et moins » (donnees.json > menus : « jeunes ≤28 ans »).

## Signalements gardés
- italic-serif-display : italiques Zodiak, signature de la direction artistique.
- cream-palette : lin #efe8da, palette protégée.
- bounce-easing (1) : rebond des boutons déclaré dans DESIGN.md.
- cramped-padding (pied, sections) : bandes pleine largeur, mot final volontairement rogné.
- low-contrast au survol : faux positifs (remplissage en ::before), vérifiés au navigateur.
