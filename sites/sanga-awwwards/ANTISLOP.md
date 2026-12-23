# Sanga · awwwards · anti-slop (23/12/2026)

Impeccable 4.13.20 sur `dist/sanga/awwwards/` : avant 8 (5 slop, 3 quality, 2 distincts) ; après 5 (5 slop, 0 quality, 1 distinct).
DA inchangée : palette, Shippori Mincho et Hanken Grotesk, strates à crêtes, 山河, fil de l'eau.

## Changements
- Texte (16) : fausse amplitude « du ramen à l'udon, du soba aux donburi », chutes à deux-points, triade « on vient, on appelle… »,
  question « Une table ? », note interne « (blog, source du dossier) » visible sur La maison, méta-descriptions, 404.
- UI : libellés `.bloc h3` et `.pied__titre` en casse de phrase (plus de capitales espacées), 14 px.
- Qualité : interligne des avis 1,15 → 1,3 ; courant du fleuve et flottement du sceau arrêtés 5 s après la dernière
  action (repris au défilement ou au pointeur) : la mention « Repos » de DESIGN.md s'entend désormais ainsi.
- Colophon : « Construit avec Astro, GSAP et Lenis » retiré.

## Gardé
- `repeating-stripes-gradient` (5, une par page) : tirets de `.fleuve__eau`, signature « le fil de l'eau ».
- « À table. », « Rien sur cette rive. », kanji géant, gouttes des bouillons : concept déclaré.

## Faits corrigés (source : data/restaurants/sanga/donnees.json, carte)
- Donburi : soupe miso pour le chashu, le karaage, le katsudon et le teriyaki (le site disait chashu seul) ;
  l'accueil annonçait « une soupe miso » pour les six (unagidon et yakiniku : « de la soupe »).
- Accueil : les donburi ne sont plus rangés parmi les nouilles. Venir : le lien du plan n'ouvre pas de nouvel onglet.

## Vérifié
Build ; captures 1440 et 390 (accueil, La maison, carte) : pas de débordement ni d'erreur JS ; courant immobile au repos.
