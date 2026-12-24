# QA jury 2 : installation-electrique-d09

Build : `scripts/q.sh installation-electrique-d09-jury2-build node scripts/build-site.mjs gabarits/installation-electrique-d09` : exit 0, 15 pages, journal `.logs/installation-electrique-d09-jury2-build.log`.
Serveur local : `dist` sur port 4516, PID 17820, arrêté après les captures.
Captures : `.shots-installation-electrique-d09-jury2/` (`summary.json` à la racine).
Audit : `scripts/q.sh installation-electrique-d09-jury2-audit` : 0 FAIL, 4 WARN, 14 pages explorées.

## Pages

### Accueil (`home`)
- URL : `http://127.0.0.1:4516/gabarits/installation-electrique-d09/`
- Captures : `.shots-installation-electrique-d09-jury2/home/` (d-00 à d-07, d-90 transitions, d-91, d-92, h-01 à h-07 repos/survol, k-01 à k-04 focus clavier, m-01 à m-06 mobile, r-01/r-02)
- Planche : `.shots-installation-electrique-d09-jury2/home/planche.png` (19 images)
- report.json :
  - erreurs console : 0 ; requêtes en échec : 0
  - axe : 0 violation (axeSerious 0)
  - CLS desktop 0,001 ; CLS mobile 0,001
  - LCP desktop 272 ms (élément h1) ; LCP mobile 1520 ms (élément img.objet, mobile throttlé)
  - débordement horizontal : aucun (desktop et mobile)
  - éléments cachés : 0 (glHidden 0)
  - cibles tactiles trop petites : 0
  - clavier : noVisibleFocus 0, invisibleFocus 0, skipLinkFirst false
  - survol sans changement : 0
  - fps défilement : desktop 60, mobile 53
  - colorOnly : 3

### Mise en conformité RGIE (`gabarits-item`, `/conformite/`)
- Captures : `.shots-installation-electrique-d09-jury2/gabarits-item/` (même jeu que l'accueil)
- Planche : `.shots-installation-electrique-d09-jury2/gabarits-item/planche.png` (19 images)
- report.json :
  - erreurs console : 0 ; requêtes en échec : 0
  - axe : 0 violation
  - CLS desktop 0,001 ; CLS mobile 0,001
  - LCP desktop 172 ms ; LCP mobile 1108 ms
  - débordement horizontal : aucun
  - éléments cachés : 0
  - cibles tactiles trop petites : 0
  - clavier : noVisibleFocus 0, invisibleFocus 0, skipLinkFirst false
  - survol sans changement : 0
  - fps défilement : desktop 59, mobile 56
  - colorOnly : 3

### Page 404 (`404`, URL de test inexistante)
- URL : `http://127.0.0.1:4516/__shoot-missing-page-1798017093036`
- Captures : `.shots-installation-electrique-d09-jury2/404/` (d-00 à d-07, d-90, d-91, d-92, h-01/h-02 repos/survol, k-01/k-02 focus, m-01 à m-06, r-01/r-02)
- Planche : `.shots-installation-electrique-d09-jury2/404/planche.png` (19 images)
- report.json :
  - erreurs console : 0 ; requêtes en échec : 0
  - axe : 1 violation sérieuse, `color-contrast` x2
  - CLS desktop 0 ; CLS mobile 0
  - LCP desktop 88 ms ; LCP mobile 252 ms
  - débordement horizontal : aucun
  - éléments cachés : 0
  - cibles tactiles trop petites : 1
  - clavier : noVisibleFocus 0, invisibleFocus 0, skipLinkFirst false
  - survol sans changement : 2
  - fps défilement : desktop 60, mobile 60
  - colorOnly : 0

## Audit (`audit.mjs`)

Lignes FAIL : aucune (0 FAIL).

Lignes WARN (4) :
- `/gabarits/installation-electrique-d09/` : phrase répétée 2x « À partir de 55 € HTVA »
- `/gabarits/installation-electrique-d09/lots/tableau/` : phrase répétée 2x « À partir de 55 € HTVA »
- site : pas de robots.txt
- site : pas de sitemap

Pages explorées : 14. Page la plus lourde : `/gabarits/installation-electrique-d09/realisations/`, environ 2798 Ko (images 2722 Ko).

## Notes de méthode

- `shoot.mjs --crawl --nav` a annoncé 3 pages capturées (home, gabarits-item, 404) ; l'audit en a exploré 14. Les autres pages ne sont pas capturées.
- La planche a été produite sans les options `--colonnes 4 --largeur 480` : `scripts/planche.py` les a lues comme des fichiers (« ignoré 4 », « ignoré 480 ») et a utilisé ses valeurs par défaut, soit 1920 x 5280 px et 19 images par planche.
- Aucune source modifiée.
