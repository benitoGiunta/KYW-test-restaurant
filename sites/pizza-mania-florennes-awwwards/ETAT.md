# ETAT : Pizza Mania awwwards, fin de phase 3
## Fait
QA par captures ciblées (accueil, carte, a-propos, réservation, 404), corrections listées dans DESIGN.md § Phase 3 et RAPPORT.md, build final OK, audit 0 FAIL / 1 WARN justifié, `pnpm index` fait.
## Reste
Score jury indépendant (/jury) ; remplacer les textes de maquette (a-propos) et photos quand le client les fournit.
## Pièges
Les captures complètes durent environ 2 min par page ; QA-build.md n'existait pas (captures initiales en échec sur carte et 404). Le compteur de la carte lit désormais la ligne passée sous 55 % de l'écran (plus de ScrollTrigger par ligne).
