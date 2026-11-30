# QA revue 2 : parfums-d-asie-awwwards (faits, sans analyse de design)

Build : `scripts/q.sh parfums-d-asie-awwwards-revue2-build` exit 0 (5 pages, `dist/parfums-d-asie/awwwards/`).
Serveur : `serve.mjs dist --port 4502` (PID 4029, arrêté après captures).
Captures : `.shots-parfums-d-asie-awwwards-revue2/<page>/` (report.json + d-*/m-*/h-*.png).
Planches : `.shots-parfums-d-asie-awwwards-revue2/<page>/planche.png` (home, parfums-d-asie-item, 404).
Journal shoot : `.logs/parfums-d-asie-awwwards-revue2-shoot.log` ; audit : `.logs/parfums-d-asie-awwwards-revue2-audit.log`.

Note planche : `--colonnes 4 --largeur 480` ont été lus comme des fichiers par `planche.py` (3 lignes « ignoré » dans le journal) ; les planches ont été produites avec 19 images chacune (1920 x 5280 px).

## Page home : `/parfums-d-asie/awwwards/`
Dossier : `.shots-parfums-d-asie-awwwards-revue2/home/` ; planche : `.shots-parfums-d-asie-awwwards-revue2/home/planche.png`
- Console : 0 erreur. Requêtes en échec : 0.
- axe : 0 violation, serious 0, contrastNeedsReview 9.
- Desktop : LCP 152 ms (span), CLS 0, débordement horizontal non, éléments hors écran 0, petites cibles 0, FPS scroll 60.
- Mobile (throttled) : LCP 2324 ms (img), CLS 0.005, débordement non, éléments hors écran 0, petites cibles 0, FPS scroll 60.
- Clavier : 12 arrêts de tabulation, focus visible manquant 0, focus invisible 0, bloqué non, skipLinkFirst false.
- Survol : colorOnly 0, covered 0, noHoverChange 0, curseur suiveur non.
- Réduction de mouvement : hiddenText 0, moving false.

## Page carte : `/parfums-d-asie/awwwards/carte/`
Dossier : `.shots-parfums-d-asie-awwwards-revue2/parfums-d-asie-item/` ; planche : `.shots-parfums-d-asie-awwwards-revue2/parfums-d-asie-item/planche.png`
- Console : 0 erreur. Requêtes en échec : 0.
- axe : 0 violation, serious 0, contrastNeedsReview 18.
- Desktop : LCP 188 ms (div.split-line), CLS 0, débordement non, éléments hors écran 0, petites cibles 0.
- Mobile (throttled) : LCP 984 ms (p.formule__txt), CLS 0, débordement non, éléments hors écran 0, petites cibles 0.
- Clavier : 12 arrêts, focus visible manquant 0, focus invisible 0, bloqué non, skipLinkFirst false.
- Survol : colorOnly 0, covered 0, noHoverChange 1, curseur suiveur non.
- Réduction de mouvement : hiddenText 0, moving false.

## Page 404 : `/__shoot-missing-page-...` (page d'erreur)
Dossier : `.shots-parfums-d-asie-awwwards-revue2/404/` ; planche : `.shots-parfums-d-asie-awwwards-revue2/404/planche.png`
- Console : 0 erreur. Requêtes en échec : 0.
- axe : 1 violation serious `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4.36:1, minimum 4.5:1) ; contrastNeedsReview 0.
- Desktop : LCP 36 ms (p), CLS 0, débordement non, petites cibles 1 (« la page d'accueil » 128x20).
- Mobile : LCP 232 ms (p), CLS 0, débordement non, petites cibles 1 (même lien, 128x20).
- Clavier : 3 arrêts (« la page d'accueil », « Réalisé par », fin de page), focus visible manquant 0, bloqué non.
- Survol : noHoverChange 2 (liens « la page d'accueil » et « Réalisé par », aucun changement au survol).
- Réduction de mouvement : hiddenText 0, moving false.

## Audit (`audit.mjs`, site complet)
- 4 pages explorées ; poids de la plus lourde : /parfums-d-asie/awwwards/ ~341 KB.
- FAIL : 0.
- WARN : 2 (`no robots.txt`, `no sitemap`). À noter : le journal de build indique `sitemap-index.xml` créé dans `sites/parfums-d-asie-awwwards/dist` ; l'audit ne trouve pas de sitemap à la racine servie.
