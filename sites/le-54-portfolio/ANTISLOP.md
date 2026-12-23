# ANTISLOP — le-54 portfolio (23/12/2026)
Impeccable 4.13.20 : avant 28 signalements (7 slop, 17 distincts) ; après 19 (0 slop, 9 distincts).
DA inchangée : palette bleu nuit / or / ivoire, Boska + Source Serif 4, gabarit Velours, chiffres monumentaux, rideau, citation allumée.

## Changements
- Texte : triade et chute à deux-points sur le chef, « Véritable » (wagyu), « à deux pas de », titres « Une table ? » et « Du bord de Meuse à votre table », CTA « Découvrir » remplacés, heures « 13 h » / « 20 h ».
- UI : 7 surtitres retirés (prix du menu et « Erreur 404 » passés dans le texte, adresse sous l'accroche) ; petites capitales espacées des libellés en casse de phrase.
- UI : flèche « ↓ » retirée, pastilles de valeurs en liste à filets, curseur « Voir » retiré (photos non cliquables).
- Mouvement : onglets « La maison » sans rotation automatique en boucle (clic ou flèches).
- Qualité : interlignage 1,3 sur les sous-titres en 1,15.
- Faux contenu : aucun trouvé.

## Signalements gardés
- cramped-padding (9) : sections pleine largeur dont le contenu est en retrait par `.wrap` (captures 1440 et 390).
- low-contrast (7) : remplissages `::before` des boutons, masqués au repos ; contrôle au navigateur de 4 pages : seul le bouton « Réserver » actif de l'en-tête sort, son fond or est un `::before`.
- buried-raster (2) : photos des onglets inactifs (opacity 0 voulue).
- Capitales conservées : noms en Boska, titres, navigation, boutons, onglets (identité du gabarit).

## Faits
Aucun corrigé. Le lundi est absent des horaires affichés alors que donnees.json donne des plages « à confirmer » (la-carte.be : fermé) : à vérifier.
