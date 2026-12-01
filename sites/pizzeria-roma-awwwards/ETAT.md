# ETAT : Pizzeria Roma, awwwards, construction-1 (phase 1 sur 3)

## Fait
- Concept « La tournée » (cadran de livraison depuis le n° 23), DESIGN.md (brief, 3 concepts notés, Concept Card, système, checklist 1 à 18 prouvée).
- Scaffold Astro 5, engine copié depuis sites/bayti-awwwards (identique à engine.md), tokens.css, site.css, Base, Header, Footer, Cadran, Photo, setup.ts minimal (rideau de transition).
- Polices Big Shoulders 800 + Host Grotesk 400/600 (public/fonts), favicon SVG/PNG, OG (capture du hero), robots.
- Contenu : site.ts (coordonnées, horaires, 16 quartiers, repères d'histoire), carte.json (94 références générées depuis donnees.json, `œ` et ’ normalisés, coquilles du client conservées).
- Pages : /, /carte/, /histoire/, /reservation/, 404 ; build OK (`dist/pizzeria-roma/awwwards/`, 5 pages), noindex et pied KYW présents. Mesures hero 1440, 1280, 1024, 390 : pas de chevauchement ni de débordement.

## Reste (phases 2 et 3)
- Phase 2 : animations (camionnette en orbite au repos, tracé des anneaux au scroll, compteurs 12 et 4, reveals, aperçu curseur sur les lignes de carte, rôles de hover), état ouvert/fermé facultatif, QA navigateur (captures, axe, clavier, reduced motion), LCP.
- Phase 3 : jury, corrections, points 42 à 63 de la checklist, RAPPORT.md, `pnpm index`, commit final.

## Décisions et pièges
- Aucun contenu fictif : pas d'équipe, d'avis, d'e-mail ni de mailto (e-mail inconnu) ; réservation par tel: + formulaire de contact du client (lien externe) ; plan en lien Google Maps.
- Pas de loader ni de GL (voir Concept Card). Pas de menu mobile : la nav (Carte, Histoire, appel) tient en 390 px.
- Coquilles de la carte du client non corrigées (à signaler dans RAPPORT.md) : « chaire de saucisse », « copaux », « brocolis », « Pates », « Hawai », « Viennese », « Alcapone », « Mamma mia/San daniele » casse.
- Données douteuses : nombre de quartiers 12 + 4 = 16 d'après la page Livraison du site actuel ; schéma du cadran non géographique (mentionné sur la page). Notes Google/TripAdvisor non affichées (non confirmées).
- Le « 94 références » inclut le supplément fromage en ravier (ligne des pains).
- Photos : pizza.jpg est en 768 px de large, utilisée en cercle de ~280 px, suffisant ; photo salle-mosaique est une mosaïque (non recadrée).
