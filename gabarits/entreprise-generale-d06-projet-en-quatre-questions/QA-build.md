# QA build : entreprise-generale-d06-projet-en-quatre-questions

Serveur local : `dist/` sur http://127.0.0.1:4510 (arrêté ensuite). Build : `scripts/build-site.mjs`, 7 pages construites, exit 0. Journal : `.logs/entreprise-generale-d06-projet-en-quatre-questions-build-build.log`.

Captures : `.shots-entreprise-generale-d06-projet-en-quatre-questions-build/<page>/` (d-* bureau, m-* mobile, h-* survol, k-* clavier, r-* réduction de mouvement, report.json par page). Planches : `.../home/planche.png`, `.../gabarits-item/planche.png`, `.../404/planche.png`.

Note : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches (1920 x 5280, 19 images) sont produites sans ces réglages.

Note : le shoot n'a retenu que 3 pages (home, services, 404 de sonde) ; l'audit a crawlé 6 pages (dont `realisations/`, non capturée).

## Page 1 : accueil (`/gabarits/.../`)
- Captures : `.shots-...-build/home/`, planche `.shots-...-build/home/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (0 sérieuse), 8 contrastes à vérifier.
- LCP bureau : 272 ms (h2.question__titre). LCP mobile : 1056 ms (h2.question__titre).
- CLS bureau : 0. CLS mobile : 0,001.
- Débordement horizontal : non (bureau et mobile).
- Éléments cachés : texte réduit 0.
- Petites cibles : 0.
- Clavier : 1 focus sans indicateur visible ; pas de lien d'évitement en premier.
- Survol : 1 cible sans changement visible.
- Couleur seule : 3.
- FPS : bureau 60, mobile 59. Mouvement réduit : pas de mouvement.

## Page 2 : services (`/gabarits/.../services/`, type gabarits-item)
- Captures : `.shots-...-build/gabarits-item/`, planche `.shots-...-build/gabarits-item/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 6 contrastes à vérifier.
- LCP bureau : 128 ms (img). LCP mobile : 3604 ms (img).
- CLS bureau : 0. CLS mobile : 0.
- Débordement horizontal : non.
- Éléments cachés : texte réduit 0. Petites cibles : 0.
- Clavier : 0 focus sans indicateur visible.
- Survol : 0 cible sans changement.
- Couleur seule : 3.
- FPS : bureau 60, mobile 60.

## Page 3 : 404 (sonde `/__shoot-missing-page-*`)
- Captures : `.shots-...-build/404/`, planche `.shots-...-build/404/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1).
- LCP bureau : 52 ms (p). LCP mobile : 228 ms (p).
- CLS bureau : 0. CLS mobile : 0.
- Débordement horizontal : non.
- Petites cibles : 1 (« la page d'accueil », 128 x 20).
- Survol : 2 cibles sans changement.
- Clavier : pas de focus invisible ; le focus quitte la page après « Réalisé par ».

## Audit (`.logs/entreprise-generale-d06-projet-en-quatre-questions-build-audit.log`)
- Pages crawlées : 6 (depuis la racine du gabarit).
- FAIL : 0.
- WARN : 3
  - site : pas de robots.txt
  - site : pas de sitemap
  - `/gabarits/entreprise-generale-d06-projet-en-quatre-questions/realisations/` : poids de page ~3343 Ko (cible < 3 Mo) ; images 3209 Ko.
- Résumé : « 0 FAIL, 3 WARN ».

Aucune source modifiée.
