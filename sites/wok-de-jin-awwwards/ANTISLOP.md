# Anti-slop : wok-de-jin, awwwards (23/12/2026)

## Mesure (impeccable 4.13.20 detect)
| | total | slop | quality | distincts |
|---|---|---|---|---|
| avant | 45 | 10 | 35 | 11 |
| après | 15 | 5 | 10 | 4 |

## Changements
- UI : 8 sur-titres retirés (date du réveillon et « Erreur 404 » reprises dans le texte) ; libellés du pied et des cases en casse de phrase.
- Mouvement : vapeur du service en cours figée après 4,5 s d'affichage, relancée au pointeur (DESIGN.md à jour).
- Texte : environ 14 passages réécrits (triades, chutes à deux-points, redite d'adresse, « il y a de la place à table »).
- Qualité : cibles d'en-tête à 44 px ; retrait intérieur sur les lignes du menu mobile.
- Mobile 390 : position du titre et de la photo du héros inchangée (78 et 319 px), pas de débordement.

## Signalements gardés
- `low-contrast` 1,7 et 1,5 (6) : remplissage de survol en `::before` masqué au repos ; au survol le texte est noir sur or (vérifié au navigateur). Faux positif.
- `low-contrast` 4,2 (4) : or sur cinabre réservé aux grands textes et aux états (palette protégée, seuil 3:1) ; aucun petit texte or sur cinabre au repos.
- `repeating-stripes-gradient` (5) : hachures du mardi fermé, signature déclarée et état réel.
- Capitales des boutons et de la navigation, « Vous composez, ils cuisent », « Case fermée », « Mardi, on éteint » : identité.

## Faits
Aucun fait corrigé (prix, horaires, formules conformes à `data/restaurants/wok-de-jin/donnees.json`).
