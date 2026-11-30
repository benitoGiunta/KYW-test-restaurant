# ETAT : Les Coulisses awwwards, fin de la phase 1

## Fait
- Brief, 3 concepts, Concept Card, système (DESIGN.md).
- Scaffold Astro, engine copié sans GL, tokens, polices, 5 pages (accueil, carte, histoire, réservation, 404), `site.ts`, favicon, og.png (capture de l'accueil).
- Build passe. Mesure Playwright à 1440, 1280, 1024, 390 : pas de débordement horizontal, h1 et CTA au-dessus de la flottaison.

## Reste (phases 2 et 3)
- Phase 2 : voyant (veille vers go, respiration), transition de rideau (`#curtain`), reveals (`data-split`/`data-reveal` ; `data-intro` toujours avec l'un des deux), hover des index, accès mobile à la nav (masquée sous 52 rem ; le bouton Réserver reste), curseur facultatif. `setup.ts` est vide.
- Phase 3 : QA navigateur, axe, audit, jury, RAPPORT.md, points 42 à 63.

## Décisions
- Pas de loader, pas de GL (photos trop petites). Photos jamais agrandies au-delà de leur taille native.
- Aucune équipe, aucun avis, aucun plat fictif. Menu de Noël non affiché (dates incertaines). Lunch et Menu des Artistes : renvoi à Facebook, sans prix.
- E-mail issu de restaurants.json (absent du site actuel) : à confirmer. Réservation : tel:, Resto.be, mailto.
- À noter dans RAPPORT.md : Floreffe contre slug Namur ; photos probablement de l'ancien local ; « depuis 2010 » vient du visuel de Noël.
