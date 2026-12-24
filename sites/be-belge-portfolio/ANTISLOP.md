# Anti-slop : Be Belge portfolio (23/12/2026)

Impeccable 4.13.20 : avant 22 (slop 7, quality 15, 15 distincts) ; après 13 (slop 0, quality 13, 7 distincts).

## Changements
- Texte : chutes à deux-points, triade et question rhétorique réécrites (accueil, maison, menu, réservation, privatisation, 404) ; « Découvrir la maison ↓ » devient « Voir les menus ».
- UI : sur-titres au-dessus des h1 retirés (7), numéros 01/02/03 de la carte retirés, libellés hors titres en casse de phrase, pastilles « valeurs » en liste typographique.
- Qualité : interlignage 1,3 des sous-titres ; bug corrigé : le voile de la section Privatisation passait sous les photos (z-index), voile un peu renforcé.

## Signalements gardés
- low-contrast #f1e9dc sur #c9964a, #150f1a sur aubergine : faux positifs (fond de bouton en ::before ; mesuré au navigateur sur « Réserver » actif).
- low-contrast #443039 : chiffre en filigrane (décoratif, aria-hidden, signature).
- buried-raster : photos d'onglets inactives (opacité 0 voulue). cramped-padding : sections à fond plein, contenu dans .wrap.
- Petites capitales conservées sur titres de chapitre, navigation, boutons, onglets (identité Velours) ; H1 « Rideau » (404) ; lueur sombre sous le nom du héros (lisibilité).

## Faits
Aucune correction. Aucun fait sourcé retiré (l'adresse reste dans l'accroche, la clôture et le pied de page).
