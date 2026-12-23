# QA jury 2 — installation-electrique-d11

Build : `scripts/build-site.mjs gabarits/installation-electrique-d11` exit 0, 24 pages. Journal : `.logs/installation-electrique-d11-jury2-build.log`.
Serveur local : `dist` sur port 4520, PID 19548 (arrêté après les captures).
Captures : `.shots-installation-electrique-d11-jury2/`. Audit : `.logs/installation-electrique-d11-jury2-audit.log`.

## Pages

### home — http://127.0.0.1:4520/gabarits/installation-electrique-d11/
- Captures : `.shots-installation-electrique-d11-jury2/home/` (d-00 à d-07, d-90 à d-92, h-01/h-02 rest+hover, k-01/k-02, m-01 à m-06, r-01/r-02, report.json)
- Planche : `.shots-installation-electrique-d11-jury2/home/planche.png`
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation.
- CLS : bureau 0,004 ; mobile 0.
- LCP : bureau 260 ms ; mobile 2028 ms.
- Débordement horizontal : non. Éléments cachés (texte masqué en mouvement réduit) : 0. Petites cibles : 0.
- Clavier : 12 arrêts de focus, 0 focus invisible, 0 focus sans indicateur visible, pas de piège, pas de lien d'évitement en premier.
- Survol : 0 cible sans changement, 1 cible avec changement de couleur seule.

### gabarits-item — http://127.0.0.1:4520/gabarits/installation-electrique-d11/domotique/
- Captures : `.shots-installation-electrique-d11-jury2/gabarits-item/` (d-00 à d-07, d-90 à d-92, h-01 à h-07 rest+hover, k-01 à k-04, m-01 à m-06, r-01/r-02, report.json)
- Planche : `.shots-installation-electrique-d11-jury2/gabarits-item/planche.png`
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation.
- CLS : bureau 0,004 ; mobile 0.
- LCP : bureau 304 ms ; mobile 1560 ms.
- Débordement horizontal : non. Éléments cachés : 0. Petites cibles : 0.
- Clavier : 12 arrêts de focus, 0 focus invisible, 0 focus sans indicateur visible, pas de piège.
- Survol : 1 cible sans changement, 2 cibles avec changement de couleur seule.

### 404 — http://127.0.0.1:4520/__shoot-missing-page-1798017194830
- Page de sonde volontairement absente (test de la page 404 du serveur), pas une page du site.
- Captures : `.shots-installation-electrique-d11-jury2/404/` (d-00 à d-07, d-90 à d-92, h-01/h-02, k-01/k-02, m-01 à m-06, r-01/r-02, report.json)
- Planche : `.shots-installation-electrique-d11-jury2/404/planche.png`
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 2 violations `color-contrast` (sérieux) : `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) et un `span` de même couleur.
- CLS : bureau 0 ; mobile 0.
- LCP : bureau 164 ms ; mobile 300 ms.
- Débordement horizontal : non. Petites cibles : 1 (lien « la page d'accueil », 128×20 px).
- Clavier : 3 arrêts de focus, 0 focus invisible.
- Survol : 2 cibles sans changement.

## Audit (`scripts/audit.mjs`, racine du site)
- Résultat : 0 FAIL, 3 WARN.
- WARN : `/gabarits/installation-electrique-d11/services/` — phrase répétée 2 fois : « à partir de 55 € HTVA ».
- WARN : site — pas de robots.txt.
- WARN : site — pas de sitemap (l'audit ne trouve pas de sitemap à la racine ; le build a écrit `sitemap-index.xml` dans `gabarits/installation-electrique-d11/dist`).
- Crawl : 23 pages. Page la plus lourde : `/realisations/` ~1869 Ko (images 1801 Ko, polices 51, JS 7 gz, CSS 6 gz).

## Notes d'outil
- `scripts/planche.py` ignore les options `--colonnes` et `--largeur` (elles sont lues comme fichiers : « ignoré 4 », « ignoré 480 »). Les planches ont été produites avec les paramètres par défaut : 1920×5280 px, 19 images chacune.
- Les FPS bureau sont mesurés en headless logiciel (plancher, pas une mesure matérielle). Les chiffres mobiles font foi.
