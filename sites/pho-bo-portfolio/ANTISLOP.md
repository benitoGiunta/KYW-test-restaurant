# Anti-slop, Phở Bo (portfolio), 23/12/2026

Impeccable 4.13.20 : avant 132 signalements (7 slop, 125 quality, 17 distincts) ; après 112 (6 slop, 106 quality, 7 distincts).
DA protégée : aplats rouge/jaune/vert/crème/encre, Archivo étiré, affiches dentelées, « Ça s'empile », ombres dures.

## Changements
- UI : libellés (boutons, nav, pastille, badges, jours, descriptions de plats) en casse de phrase ; interlignage ≥ 1,3 ; numéros décoratifs de la galerie retirés ; « → » des horaires remplacé par « – ».
- Motion : bandeau et disque liés au défilement (plus de boucle), lévitation du plat limitée, rebonds retirés ; prix signature entier pendant la scène (il s'affichait « 6,50 € » en cours de défilement) ; état actif de la liste empilée suivi sur la timeline.
- Texte : titres en question remplacés (« Moyens de paiement », « À emporter »), 404 et méta-descriptions sans formules.

## Faits corrigés (source : data/restaurants/pho-bo/donnees.json)
- « de 3,50 à 20 euros » → « de 3 à 20 € » (T10 riz blanc à 3,00 €).
- « végétarien dans presque chaque rubrique / partout » → cinq rubriques sur huit (rouleaux, bobun, pâtes de riz, thaï, extras).

## Signalements gardés
- hard-offset-shadow (97) : ombre dure des affiches, signature du gabarit (DESIGN.md).
- cream-palette (6) : crème de la palette protégée.
- low-contrast au survol (7) : faux positifs, remplissage `::before` masqué au repos (vérifié au navigateur).
- cramped-padding (2) : bandeau qui défile et plan SVG, bord à bord voulu.
- Numéros 01-05 de la pile (ordre réel des couches), flèche du disque (bouton), lignes de la pile atténuées avant activation.

## À signaler
- Aucune mention datée périmée. Horaires des fêtes (24, 25, 31/12, 01/01) non communiqués.
