# Anti-slop : L'Eau Vive (awwwards), 23/12/2026

## Mesures (Impeccable 4.13.20)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 18 | 13 | 5 | 16 |
| après | 18 | 13 | 5 | 16 |

Le détecteur ne voit pas les tells traités ici (passe manuelle).

## Changements
- Texte (14) : titres-slogans remplacés (« Les produits, simplement. », « Trois longueurs de repas », « Venir à la source », « Rester un peu plus »), « sans esbroufe » et « au cœur de » retirés, lien « Découvrir » explicite, note de réservation sans promesse.
- « À table, quand vous voulez » devient « Réserver votre table » (la maison ferme mardi et mercredi : data/restaurants/eau-vive-profondeville/donnees.json, horaires).
- UI : capitales espacées retirées (boutons, menu, navigation, titres du pied et des infos).
- Mouvement : la ride de repos, en boucle de 6 s sans fin, joue une fois (4,5 s). Les rides au contact, au survol de la carte et la transition sont inchangées.
- DESIGN.md (« Repos », puce 36 : 0,24 % d'animation au repos) ne décrit plus le site sur ce point.

## Gardés
- `italic-serif-display` (13) : italique Zodiak, signature typographique déclarée dans DESIGN.md.
- `low-contrast :hover` (5) : faux positif, le rond `.btn::before` rouge brique remplit le bouton sous le texte nappe (5,6:1).
- « La véritable dame blanche » : nom du plat sur la carte du client.
- 404 « partie au fil de l'eau » : détail du concept.

## Vérification
Build OK ; captures 1440 et 390 (accueil, carte, maison, réservation), mouvement réduit, sans débordement ni erreur JS ; accueil immobile après la ride.
