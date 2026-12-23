# Anti-slop : pizzeria-de-boninne, portfolio (23/12/2026)
Impeccable 4.13.20 : avant 58 (38 slop, 16 distincts) ; après 33 (20 slop, 9 distincts).

## Changements
- Texte : brouillons retirés (« prix pas encore vérifiés », « pas encore reprises »), question rhétorique, titres et CTA précisés ; terrasse sans affirmation non prouvée.
- UI : 5 surtitres retirés ; boutons, bandeau, pied et « fermé » en casse de phrase ; bandeau fixe (état seul en mobile) ; pastille fixe ; flottement limité à 4,5 s ; rebond gardé sur héros et boutons seulement ; texte à 13 px au moins.
- Faux contenu : formulaire étiqueté (il ne transmet aucun champ) ; « attrapez » masqué en mobile (rail non déplaçable).
- Qualité : rail mobile dupliqué sur desktop (`.rail` écrasait `display:none`) corrigé, scène portée à 68rem pour dégager le titre ; parasol du manifeste masqué en mobile (il couvrait le titre).

## Signalements gardés
- bounce-easing (11) : rebond des boutons, verbe du concept (DESIGN.md).
- cream-palette (7) : fond lin, palette protégée.
- italic-serif-display (2) : italique d'accent du gabarit.
- low-contrast « survol 1:1 » (7) : faux positif, le remplissage `::before` tomate est à l'échelle 1 au survol (encre sur tomate).
- low-contrast 3:1 (2, carte et La maison) : faux positif, `.btn--lin` a un `::before` lin et non tomate.
- cramped-padding (4) : sections pleine largeur à conteneur intérieur `.wrap`.
- Capitales des noms de plats : composition de la carte.

## Faits corrigés
Aucun. « 12 ans » conforme à donnees.json. Terrasse : seule une source tierce (dossier.md, Wanderlog) la mentionne.
