# État : avocat-buy awwwards, fin de phase 1 sur 3

## Fait
Brief, concept « La ligne lue », DESIGN.md, engine copié d'engine.md (sans GL), site.ts, 7 pages (accueil, matières, cabinet, honoraires, rendez-vous, mentions, 404), favicon, og.jpg, build, contrôle des rectangles et débordements à 4 largeurs.

## Reste
Phase 2 : règle de lecture (signature) et son repos, révélations (data-split, data-reveal), transitions de page. Phase 3 : QA complète, audit, jury, points 42 à 63.
Points à regarder : sur les grands écrans, héro aligné en bas (vide au-dessus du nom) ; pages rendez-vous et cabinet à affiner.

## Décisions
Pas de loader ni de GL. Nav toujours visible (pas de menu). Pied = talon jaune commun à toutes les pages. Palette tirée des fardes jaunes du bureau, sans le logo à balance.
Engine : `start()` sans setup global ; ajouter src/motion/ en phase 2.
