# Anti-slop : pizzeria-roma (portfolio), 23/12/2026
## Mesure Impeccable 4.13.20 (total / slop / distincts)
Avant 70 / 44 / 19 ; après 37 / 11 / 14.
## Changements
- Texte : 9 réécritures (accueil, manifeste, histoire, livraison, 404, libellés, état d'ouverture « 22 h »).
- UI : 4 surtitres retirés ; capitales espacées passées en casse de phrase ; texte 13 px.
- Mouvement : bandeau et pastille fixes, flottement des objets joué une fois, rebond limité aux boutons et au hero.
- Bug : la table affichait la scène ET le rail (`.rail` écrasait `.table__rail`) ; un seul désormais.
## Signalements gardés
- cream-palette : lin, palette protégée. italic-serif-display : italique Zodiak d'accent du gabarit.
- bounce-easing (1) : boutons, « rebondit » déclaré dans DESIGN.md.
- low-contrast : remplissage `::before` masqué au repos (survol vérifié) ; #c2410c sur lin en grand corps (≥ 3:1).
- cramped-padding : sections pleine largeur et bandeau, faux positifs.
- Pied de page KYW à 12 px : `packages/`, hors périmètre.
## Faits
Aucun corrigé.
