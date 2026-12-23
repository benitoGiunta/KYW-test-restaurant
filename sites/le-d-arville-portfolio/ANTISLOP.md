# Anti-slop : Le D'Arville, portfolio (23/12/2026)

Impeccable 4.13.20 : avant 33 signalements (8 slop, 18 distincts) ; après 24 (1 slop, 9 distincts).

## Changements
- Texte : 11 passages réécrits (chute à deux-points, triades, « on y… », CTA « Découvrir la maison », titre « Ce qui compte »).
- Eyebrows retirés au-dessus des H1 (7 pages) ; adresse du héros d'accueil passée sous l'accroche.
- Capitales espacées : libellés, boutons, nav et onglets en casse de phrase. Flèche « ↓ » et curseur « Voir » (images non cliquables) retirés.
- Onglets : rotation automatique sans fin retirée ; la barre se remplit une fois au choix.
- Qualité : interlignage 1,3 sur trois chapôs ; fond explicite du bouton Réserver sur la page courante.

## Gardés
- Petites capitales du libellé sous le chiffre monumental (signature du gabarit) ; Boska en capitales (typo déclarée).
- `low-contrast` 2,2:1 et 1,4:1 : remplissage des boutons en `::before`, non vu par le détecteur.
- `low-contrast` 3,3:1 : chiffre filigrane décoratif (aria-hidden, très grand texte : seuil 3:1).
- `cramped-padding` (pied de page, sections pleine largeur) : le `.wrap` intérieur donne la marge.
- `buried-raster` : photos d'onglets inactifs. `flat-type-hierarchy` : h2 masqué (sr-only) à 17 px.
- Citation en interlignage 1,2 (texte display). Titre 404 « Rideau » (concept).

## Faits corrigés
- « Les desserts se terminent à la minute » : seule la dame blanche est tournée à la minute (donnees.json, carte).
