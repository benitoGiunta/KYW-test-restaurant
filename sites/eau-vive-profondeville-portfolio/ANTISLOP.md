# Anti-slop : L'Eau Vive, portfolio (23/12/2026)

Impeccable 4.13.20 : avant 31 (slop 7, 17 distincts) ; après 21 (slop 0, 9 distincts).

## Changements
- Texte : formules creuses et chutes à deux-points réécrites (accueil, carte, maison, salon, 404) ; « incarnent l'âme de la maison » retiré.
- Surtitres au-dessus des h1 supprimés (7 pages) ; l'adresse passe sous l'accroche, la source de la citation sous la citation.
- Libellés (nav, boutons, onglets, petites mentions) en casse de phrase ; capitales espacées gardées sur les libellés des chapitres à chiffre.
- Onglets : plus de rotation automatique en boucle, la barre se remplit une fois ; curseur « Voir » retiré des photos non cliquables ; flèche décorative retirée.
- Valeurs en liste typographique ; texte ≥ 13 px, cibles 44 px, interlignage 1,3 sur les sous-titres.

## Faits corrigés
- 404 : « avenue de la Plante » (reste de gabarit) remplacé par « route de Floreffe 37 » (data/restaurants/eau-vive-profondeville/donnees.json, dossier.md).

## Signalements gardés
- low-contrast #efe9e0 sur brique / #121212 sur anthracite : remplissage `::before` masqué au repos (vérifié au navigateur, repos et survol).
- low-contrast #412e2b : chiffre en filigrane décoratif (aria-hidden), signature.
- cramped-padding : sections pleine largeur dont le contenu est dans `.wrap` (faux positif).
- buried-raster : photos d'onglets non actives (opacité 0 voulue).
- Mention KYW à 12 px : packages/kyw-footer, hors périmètre.

