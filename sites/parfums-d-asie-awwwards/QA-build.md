# QA build : parfums-d-asie / awwwards (faits, sans analyse)

Build : `scripts/build-site.mjs` exit 0, 5 pages construites en 1,72 s. Sortie : `dist/parfums-d-asie/awwwards/`.
Serveur de test : `dist` sur 127.0.0.1:4502, arrêté après les captures.
Captures : `.shots-parfums-d-asie-awwwards-build/<page>/` (report.json, PNG). Planches : `.shots-parfums-d-asie-awwwards-build/<page>/planche.png`.
Remarque : le crawl a produit 3 dossiers de captures (home, parfums-d-asie-item, 404) ; l'audit en a crawlé 4.

## Page home (`/parfums-d-asie/awwwards/`)
- Dossier : `.shots-parfums-d-asie-awwwards-build/home/` ; planche : `.shots-parfums-d-asie-awwwards-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 0 violation (serious 0) ; 11 contrastNeedsReview
- Bureau : LCP 156 ms (élément span), CLS 0, débordement horizontal non, FPS défilement 60 (pire trame 17 ms)
- Mobile (throttle) : LCP 2340 ms (élément img), CLS 0,005, débordement non, petite cible 1 (« PARFUMS D’ASIE 119x22 »)
- Clavier : 12 arrêts de tabulation, 0 focus non visible, 0 focus invisible, pas bloqué
- Survol : 1 cible sans changement (aucun changement de survol)
- Mouvement réduit : pas de mouvement, 0 texte caché
- Petite cible bureau : « Voir le plan » 93x23

## Page carte (`/parfums-d-asie/awwwards/carte/`, `parfums-d-asie-item`)
- Dossier : `.shots-parfums-d-asie-awwwards-build/parfums-d-asie-item/` ; planche : `.shots-parfums-d-asie-awwwards-build/parfums-d-asie-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 0 violation (serious 0) ; 18 contrastNeedsReview
- Bureau : LCP 152 ms (élément div.split-line), CLS 0, débordement non, FPS 60 (pire trame 17 ms)
- Mobile (throttle) : LCP 1016 ms (élément p.formule__txt), CLS 0, débordement non, petite cible 1
- Clavier : 12 arrêts, 0 focus non visible, 0 focus invisible
- Survol : 2 cibles sans changement
- Mouvement réduit : pas de mouvement, 0 texte caché

## Page 404 (`/__shoot-missing-page-…`)
- Dossier : `.shots-parfums-d-asie-awwwards-build/404/` ; planche : `.shots-parfums-d-asie-awwwards-build/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 1 violation serious, `color-contrast` (2 nœuds : `.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1)
- Bureau : LCP 40 ms, CLS 0, débordement non, FPS 60
- Mobile (throttle) : LCP 232 ms, CLS 0, débordement non
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par ») puis sortie du document ; 0 focus non visible
- Survol : 2 cibles sans changement

## Audit (`audit.mjs`, racine, 4 pages crawlées)
- Lignes FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap »)
- Poids de la page la plus lourde (`/parfums-d-asie/awwwards/`) : ~341 KB ; 4 pages HTML, 61 JS (gz), 6 CSS (gz), 105 fonts, 165 images
