# RAPPORT QA : pizzeria-de-boninne / portfolio (phase 3, 30/11/2026)

## Résultat
- Build final : `scripts/q.sh qa-build node scripts/build-site.mjs sites/pizzeria-de-boninne-portfolio` OK, 7 pages.
- QA-build (agent captures) : 0 erreur console, 0 requête en échec, 0 débordement, axe 0 sur accueil et carte, audit 0 FAIL / 14 WARN.

## Corrigé
- Mobile (planche d'accueil) : le dock de navigation du bas était coupé (« À emporter » tronqué, 6 liens dans 362 px). Correctif : lien « Contact » masqué dans le dock sous 768 px (le bouton « Réserver » de l'en-tête mène à la même page), gap, padding et corps réduits (0,8125 rem, 0,75 rem sous 380 px). Mesuré : scrollWidth = clientWidth à 360 et 390 ; à 320 reste 9 px défilables (dock scrollable, acceptable). Capture ciblée 390 relue : 5 entrées visibles.

## Non corrigé, faux positifs (leçons communes)
- 404 : violation color-contrast, cible « la page d'accueil » et survol sans changement : texte de la réponse brute de `serve.mjs`, absent de `404.astro`. La vraie 404 n'a pas ces liens.
- `skipLinkFirst: false`, WARN robots/sitemap et phrases d'horaires répétées (donnée voulue).
- Survol couleur seule (2 liens de la fiche carte) : soulignement corail conservé, changement de couleur ; acceptable.

## Placeholders
photo du four et ses 5 recadrages (illustratif), 4 avis d'exemple, page terrasse (points marqués *), e-mail (non affiché), GPS (recherche OSM par adresse), livraison (zone et frais non précisés), « Depuis 12 ans » (constante `anciennete`, à confirmer).

## Points ouverts
- Une seule photo source ; `photos.mjs` non utilisé.
- `gabarits/UTILISATION.md` : ajouter « guinguette | pizzeria-de-boninne » (session mère).
- Scène de la table à 1280x720 non capturée en entier (géométrie mesurée OK en phase 2).
- `pnpm index` et publication par la session de correction.

## Leçons structurelles
- Gabarit guinguette : 6 liens dans le dock mobile débordent à 390 (le gabarit en prévoyait 5) ; voir lecons-proposees.
