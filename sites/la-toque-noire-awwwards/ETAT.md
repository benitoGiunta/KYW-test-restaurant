# ETAT : la-toque-noire awwwards, fin de phase 1 (construction-1)

## Fait
- Brief, 3 concepts, Concept Card « Sous la toque », système (DESIGN.md, checklist points 1 à 18).
- Scaffold, engine copié de bayti-awwwards (sans lignes GL), tokens, site.css, Base (JSON-LD, noindex, KywFooter), Header (menu mobile), Footer, Toque SVG.
- Données : `src/data/site.ts` + `carte.json` (66 lignes réelles, prix en nombres). Pages : accueil, carte, histoire, réservation, 404. Build vert ; mesures 1440, 1280, 1024, 390 : hero tient, aucun débordement horizontal.

## Reste
- Phase 2 : signature (rideau qui se lève, liseré qui se trace via `setupMotion`/`setTransition`), reveals, hovers, repos du liseré, curseur éventuel.
- Phase 3 : og.png composée (référencée par Base mais absente), RAPPORT.md, QA navigateur, audit/axe, points 19 et suivants.

## Décisions et hypothèses
- Aucune photo (aucune récupérable) : composition typographique et toque au trait ; pas de loader, pas de GL.
- Horaires du midi lun-ven pris des agrégateurs (le site de commande dit 18 h 30 à 22 h lun-sam) : mention « à confirmer par téléphone ».
- Pas d'e-mail ni de formulaire ; réservation par tel:, commande via lien eatbu. Aucune note d'avis affichée ; deux extraits Takeaway sourcés.
- Équipe : seul le titulaire BCE (Vincenzo Calcagno), rôle précisé comme inconnu ; aucun placeholder fictif.
- Parking, privatisation : inconnus, dits « à demander ».
