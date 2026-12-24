# QA jury 3 : entreprise-generale-d01-coupe-de-mur

Source : `gabarits/entreprise-generale-d01-coupe-de-mur/`, build `dist/gabarits/entreprise-generale-d01-coupe-de-mur/`, servi sur `http://127.0.0.1:4500/gabarits/entreprise-generale-d01-coupe-de-mur/`.

Build : OK (13 pages, journal `.logs/entreprise-generale-d01-coupe-de-mur-jury3-build.log`).
Captures : `.shots-entreprise-generale-d01-coupe-de-mur-jury3/<page>/` (rapport : `report.json` dans chaque dossier).
Audit : `.logs/entreprise-generale-d01-coupe-de-mur-jury3-audit.log`. Résultat : 0 FAIL, 2 WARN.

## Pages

### home (`/gabarits/entreprise-generale-d01-coupe-de-mur/`)

- Captures : `.shots-entreprise-generale-d01-coupe-de-mur-jury3/home/` (d-00 à d-07, d-90 transition a/b/c, d-91, d-92, k-01 à k-04, h-01 à h-08 rest/hover, m-01 à m-06, r-01, r-02)
- Planche : `.shots-entreprise-generale-d01-coupe-de-mur-jury3/home/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (serious 0 ; contrastNeedsReview 10)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 176 ms (h1) ; mobile 1424 ms (p.lead)
- Chargement : load desktop 273 ms, mobile 2408 ms (throttled)
- FPS scroll : desktop 34 (pire frame 83 ms, headless logiciel) ; mobile 39 (pire frame 67 ms)
- Débordement horizontal : aucun (desktop et mobile)
- Éléments cachés (glHidden) : aucun ; texte masqué en reduced motion : 0 ; animation en reduced motion : non
- Éléments cibles trop petits : aucun
- Clavier : 12 arrêts de focus, skip link présent en premier : non ; focus invisible : 0 ; focus bloqué : non
- Survol : 8 cibles testées, 6 changent (transform/boxShadow/couleur), 1 sans changement (h-02 button "1"), 2 couleur seule (h-06, h-07)
- Hauteur page : desktop 11511 px, mobile 9518 px
- Navigation : vers `/services/` OK, titre "Services | Entreprise Depasse"

### gabarits-item (`/gabarits/entreprise-generale-d01-coupe-de-mur/services/`)

- Captures : `.shots-entreprise-generale-d01-coupe-de-mur-jury3/gabarits-item/` (d-00 à d-07, d-90 transition a/b/c, d-91, d-92, k-01 à k-04, h-01 à h-07 rest/hover, m-01 à m-06, r-01, r-02)
- Planche : `.shots-entreprise-generale-d01-coupe-de-mur-jury3/gabarits-item/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (serious 0 ; contrastNeedsReview 3)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 116 ms (h2) ; mobile 1100 ms (h2)
- Chargement : load desktop 119 ms, mobile 2560 ms (throttled)
- FPS scroll : desktop 57 (pire frame 33 ms) ; mobile 59 (pire frame 33 ms)
- Débordement horizontal : aucun
- Éléments cachés : aucun ; texte masqué en reduced motion : 0
- Éléments cibles trop petits : aucun
- Clavier : 9 arrêts de focus, skip link présent en premier : non ; focus invisible : 0 ; focus bloqué : oui (`stuck: true`, trois arrêts successifs sur "Demander un devis pour ce métier")
- Survol : 7 cibles testées, 4 changent, 1 sans changement (h-05 "Services"), 3 couleur seule (h-03, h-04, h-06)
- Hauteur page : desktop 7456 px, mobile 7154 px
- Navigation : vers la home OK, titre "Entreprise Depasse | Entreprise générale à Malonne (Namur)"

### 404 (`/__shoot-missing-page-1797979627615`)

- Captures : `.shots-entreprise-generale-d01-coupe-de-mur-jury3/404/` (d-00 à d-07, d-90 transition a/b/c, d-91, d-92, k-01, k-02, h-01, h-02 rest/hover, m-01 à m-06, r-01, r-02)
- Planche : `.shots-entreprise-generale-d01-coupe-de-mur-jury3/404/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 1 règle sérieuse, `color-contrast`, 2 nœuds : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 52 ms (p) ; mobile 252 ms (p)
- Chargement : load desktop 34 ms, mobile 423 ms (throttled)
- FPS scroll : desktop 60 ; mobile 60
- Débordement horizontal : aucun
- Éléments cibles trop petits : "la page d'accueil" 128x20 (desktop et mobile)
- Clavier : 2 arrêts de focus ("la page d'accueil", "Réalisé par") puis sortie du document ; focus invisible : 0
- Survol : 2 cibles, aucun changement (h-01, h-02)
- Hauteur page : 900 px desktop, 844 px mobile

## Audit (`audit.mjs`, 12 pages crawlées)

- FAIL : 0
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap
- Page la plus lourde : `/gabarits/entreprise-generale-d01-coupe-de-mur/realisations/maison-brique-baie-cintree/`, environ 960 KB (images 871 KB, fonts 71 KB, JS 7 KB gz, CSS 6 KB gz)
- Mesures audit (home) : heroSettledMs 2325, mobileLcpMs 252, mobileCls 0, desktopFps 60, mobileFps 60, axeSerious 1 (color-contrast x2, page 404), skipLinkFirst false, noVisibleFocus 0, invisibleFocus 0, noHoverChange 2, colorOnly 0, idleMotion false

## Notes de méthode

- Planches générées avec `scripts/planche.py` en 4 colonnes. L'option `--largeur 480` n'a pas été reconnue par le script (il l'a traitée comme un fichier, « ignoré 480 ») ; les planches sortent en 1920 px de large, 19 images chacune.
- Les FPS desktop sont mesurés en headless sur GPU logiciel : valeur plancher, non représentative du matériel réel.
- Le serveur local (port 4500, PID 27958) a été arrêté après les captures.
