# QA jury 2 : entreprise-generale-d07-pierre-du-pays

Build : `scripts/build-site.mjs`, exit 0, 13 pages (`dist/gabarits/entreprise-generale-d07-pierre-du-pays/`).
Serveur statique : port 4541 (le port 4512 était déjà occupé par un serveur d'un autre processus, PID 27297, même cwd ; non touché).
Crawl et audit : 12 pages explorées.

## Pages shootées

### home (`/gabarits/entreprise-generale-d07-pierre-du-pays/`)
- Captures : `.shots-entreprise-generale-d07-pierre-du-pays-jury2/home/`
- Planche : `.shots-entreprise-generale-d07-pierre-du-pays-jury2/home/planche.png`
- report.json : `.shots-entreprise-generale-d07-pierre-du-pays-jury2/home/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Bureau : LCP 332 ms, CLS 0, débordement horizontal non, éléments hors écran 0, petites cibles 0
- Mobile (throttled) : LCP 2280 ms, CLS 0, débordement horizontal non, FPS scroll 60
- Axe : 0 violation ; 10 contrastes à vérifier (needs review)
- Clavier : 12 arrêts de focus, focus visible manquant 0, focus invisible 0, piège non, lien d'évitement en premier non
- Texte caché (reduced motion) : 0
- Survol : 1 cible sans changement visuel

### gabarits-item (`/gabarits/entreprise-generale-d07-pierre-du-pays/realisations/`)
- Captures : `.shots-entreprise-generale-d07-pierre-du-pays-jury2/gabarits-item/`
- Planche : `.shots-entreprise-generale-d07-pierre-du-pays-jury2/gabarits-item/planche.png`
- report.json : `.shots-entreprise-generale-d07-pierre-du-pays-jury2/gabarits-item/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Bureau : LCP 112 ms, CLS 0, débordement non, éléments hors écran 0, petites cibles 0
- Mobile (throttled) : LCP 1504 ms, CLS 0, débordement non, FPS scroll 60
- Axe : 0 violation
- Clavier : 12 arrêts de focus, focus visible manquant 0, focus invisible 0, piège non, lien d'évitement en premier non
- Texte caché (reduced motion) : 0
- Survol : 4 cibles sans changement visuel

### 404 (`/__shoot-missing-page-*`, page d'erreur)
- Captures : `.shots-entreprise-generale-d07-pierre-du-pays-jury2/404/`
- Planche : `.shots-entreprise-generale-d07-pierre-du-pays-jury2/404/planche.png`
- report.json : `.shots-entreprise-generale-d07-pierre-du-pays-jury2/404/report.json`
- Titre : « Page introuvable · KYW »
- Erreurs console : 0 ; requêtes en échec : 0
- Bureau : LCP 80 ms, CLS 0, débordement non, petites cibles 1 (« la page d'accueil » 128x20)
- Mobile (throttled) : LCP 300 ms, CLS 0, débordement non, petites cibles 1
- Axe : 2 violations color-contrast (sérieuses) sur `.kyw-footer__note` et un span : #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis
- Clavier : 3 arrêts de focus, focus visible manquant 0, focus invisible 0, piège non
- Survol : 2 cibles sans changement visuel

## Audit (`audit.mjs`)
- 0 FAIL, 3 WARN
- WARN : `/rendez-vous/` : phrase répétée 2 fois « Bureau : lundi au vendredi, 08:00-19:00 »
- WARN : site : pas de robots.txt
- WARN : site : pas de sitemap (le build produit pourtant `sitemap-index.xml` dans `dist/`)
- Poids le plus lourd : `/realisations/` ~1194 Ko (images 1107 Ko)

## Planches
- Les planches ont été produites par `scripts/planche.py` sans `--colonnes` ni `--largeur` : le script ne lit pas ces options (les valeurs ont été traitées comme fichiers et ignorées). Résultat : 1920 x 5280 px, 19 images par planche.

## Journaux
- `.logs/entreprise-generale-d07-pierre-du-pays-jury2-build.log`, `-jury2-shoot.log`, `-jury2-audit.log`, `planche-entreprise-generale-d07-pierre-du-pays-{home,gabarits-item,404}.log`
- Serveur arrêté (PID 2239, port 4541).
