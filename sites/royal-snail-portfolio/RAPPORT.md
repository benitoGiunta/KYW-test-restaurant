# RAPPORT — royal-snail · portfolio (gabarit velours)

## QA (phase 3, 30/11/2026)
- QA-build.md absent (l'agent « captures » n'avait rien produit) : captures légères faites ici (`capture-page.mjs`, 6 pages, 4 vues desktop + 4 mobile, planches lues) ; pas de shoot/audit complet.
- Build : 7 pages, OK. Toutes les pages : `noindex, nofollow`, mention « Maquette KYW… » et pied de page KYW présents (accueil vérifié visuellement, grep noindex OK).
- Mobile 390 : pas de défilement horizontal (scrollWidth 390), menu ouvert lisible.

## Corrections
1. Accueil, section « L'hôtel » : le dégradé de lisibilité passait sous les photos (z-index) et gardait une teinte verte du gabarit ; texte illisible sur fenêtre claire. Photos en z-index -2, dégradé aubergine gauche-droite + vertical. Vérifié par capture 1440.
2. Scrim du hero : teinte verte remplacée par l'aubergine (cohérent avec le ground). Vérifié par capture.

## Placeholders / manques
- Aucun `placeholder: true`. Étiquette « texte illustratif » sur les textes wellness et séminaire (hôtel).
- Manques : photos de plats, histoire de la maison, avis ; dimanche « fermé (à confirmer) ».

## Points ouverts
- Non mesurés : audit axe, LCP, reduced motion, survols (pas de shoot complet).
- `gabarits/UTILISATION.md` (royal-snail → velours) non mis à jour (gabarits/ interdit).
