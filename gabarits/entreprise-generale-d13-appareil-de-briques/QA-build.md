# QA build : entreprise-generale-d13-appareil-de-briques

Build : `scripts/build-site.mjs` réussi, 13 pages construites (dist/gabarits/entreprise-generale-d13-appareil-de-briques/). Serveur local : `serve.mjs dist --port 4524`, HTTP 200 sur la racine du gabarit.
Crawl : 12 pages. Captures : 3 pages (home, gabarits-item, 404).
Audit : 0 FAIL, 3 WARN.

## Pages

### Accueil (`/gabarits/entreprise-generale-d13-appareil-de-briques/`)
- Captures : `.shots-entreprise-generale-d13-appareil-de-briques-build/home/` (d-00 à d-07, d-90 à d-92, k-01 à k-04, h-01 à h-08, m-01 à m-06, r-01, r-02)
- Planche : `.shots-entreprise-generale-d13-appareil-de-briques-build/home/planche.png`
- Rapport : `.shots-entreprise-generale-d13-appareil-de-briques-build/home/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 22 contrastes à vérifier (contrastNeedsReview)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 168 ms (h1) ; mobile 1616 ms (img)
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés : glHidden vide ; éléments trop petits : aucun en bureau
- Clavier : 12 arrêts de focus, pas de focus invisible, pas de blocage
- Survol : 8 cibles, aucune sans changement ; h-01 (« Préparer l’e-mail ») réagit par couleur seule
- Mouvement réduit : pas de mouvement persistant
- FPS défilement : bureau 60 ; mobile 59

### Réalisations (`/gabarits/entreprise-generale-d13-appareil-de-briques/realisations/`)
- Captures : `.shots-entreprise-generale-d13-appareil-de-briques-build/gabarits-item/` (d-00 à d-07, d-90 à d-92, k-01 à k-04, h-01 à h-07, m-01 à m-06, r-01, r-02)
- Planche : `.shots-entreprise-generale-d13-appareil-de-briques-build/gabarits-item/planche.png`
- Rapport : `.shots-entreprise-generale-d13-appareil-de-briques-build/gabarits-item/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 27 contrastes à vérifier
- CLS : bureau 0 ; mobile 0
- LCP : bureau 304 ms (img) ; mobile 1108 ms (img)
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés : glHidden vide ; éléments trop petits : aucun
- Clavier : 12 arrêts de focus, pas de focus invisible, pas de blocage
- Survol : 7 cibles ; sans changement : h-01 (bouton « Tout ») et h-05 (« Réalisations ») ; h-04 réagit par couleur seule ; h-06 (« Devis ») change les pixels sans propriété CSS identifiée
- Mouvement réduit : pas de mouvement persistant
- FPS défilement : bureau 60 ; mobile 42 (pire image 100 ms)

### Page 404 (`/__shoot-missing-page-…`)
- Captures : `.shots-entreprise-generale-d13-appareil-de-briques-build/404/`
- Planche : `.shots-entreprise-generale-d13-appareil-de-briques-build/404/planche.png`
- Rapport : `.shots-entreprise-generale-d13-appareil-de-briques-build/404/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 au lieu de 4,5:1)
- CLS : 0 bureau et mobile
- LCP : bureau 40 ms ; mobile 252 ms (p)
- Débordement horizontal : non
- Éléments trop petits : « la page d'accueil » 128x20 (bureau)
- Clavier : 2 arrêts de focus, pas de focus invisible
- Survol : 2 cibles, aucune sans changement

## Audit (`audit.mjs`, racine du gabarit)
- FAIL : 0
- WARN : 3
  - `/gabarits/entreprise-generale-d13-appareil-de-briques/devis/` : phrase répétée 2 fois, « Bureau : lundi au vendredi, 08:00-19:00 »
  - site : pas de robots.txt
  - site : pas de sitemap (l'audit ne voit pas le sitemap-index.xml produit par le build)
- Poids : page la plus lourde `/realisations/`, environ 2623 Ko (images 2532 Ko, polices 75 Ko, 7 JS et 5 CSS compressés)

## Fichiers
- Planches : 3 fichiers `planche.png` (1920 x 5280 px, 19 images chacun). L'option `--largeur 480` n'a pas été reconnue par `scripts/planche.py` (message « ignoré 480 »), la largeur par défaut a été utilisée.
- Journaux : `.logs/entreprise-generale-d13-appareil-de-briques-build-build.log`, `-shoot.log`, `-audit.log`, `.logs/serve-entreprise-generale-d13-appareil-de-briques.log`
- Serveur arrêté après les captures (PID 13170).
