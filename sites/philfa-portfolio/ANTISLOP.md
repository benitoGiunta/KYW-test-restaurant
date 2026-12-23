# Anti-slop, PhilFa portfolio (23/12/2026)

## Mesures (Impeccable 4.13.20, dist/philfa/portfolio)
- Avant : 101 signalements, 64 slop, 35 distincts. Après : 40, 20 slop, 21 distincts.

## Changements
- Texte : accroche, méta-description, histoire, manifeste, 404, réservation réécrits sans chutes à deux-points ni remplissage. 7 sur-titres retirés.
- UI : bandeau défilant rendu fixe (mobile : état et jours de service) ; badge et objets animés une seule fois ; rebonds supprimés.
- UI : capitales espacées passées en casse de phrase (libellés et boutons) ; interlignage 1,3 ; libellés 13 px minimum ; contraste de la source Gault&Millau.
- Faux contenu : formulaire étiqueté « ne transmet rien » (il n'envoyait aucun champ à Barestho), champs non obligatoires ; résumé Gault&Millau présenté comme résumé.
- « Ouvert, arrivée jusqu'à » remplacé par « Ouvert jusqu'à » (dernière arrivée non sourcée).

## Signalements gardés
- italic-serif-display (13) : italique Zodiak d'accent, typographie du gabarit.
- cream-palette : palette protégée (DESIGN.md).
- cramped-padding (2) : footer au mot géant rogné et section pleine largeur, faux positifs.
- low-contrast survol (3) : remplissage ::before des boutons, faux positif.
- low-contrast 1,5:1 : mot géant « Avis » décoratif (aria-hidden, signature).
- low-contrast 1,9:1 lin sur ocre : aucun texte de ce type au repos sur accueil et réservation (contrôle navigateur 1440/390).

## À traiter hors périmètre
- Le formulaire du gabarit Guinguette ne transmet rien à l'outil de réservation.
