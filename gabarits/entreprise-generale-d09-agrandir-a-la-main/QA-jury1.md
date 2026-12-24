# QA jury 1 : entreprise-generale-d09-agrandir-a-la-main

Build : `scripts/build-site.mjs`, 6 pages construites, exit 0 (journal `.logs/entreprise-generale-d09-agrandir-a-la-main-jury1-build.log`). `build_ok` : true.
Serveur : `dist` sur 127.0.0.1:4516, arrêté après les captures (PID 20350).

Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d09-agrandir-a-la-main-jury1/`
Audit : `audit.mjs`, 0 FAIL, 9 WARN (journal `.logs/entreprise-generale-d09-agrandir-a-la-main-jury1-audit.log`).
Crawl : 5 pages détectées, 3 dossiers de capture (home, gabarits-item = /agrandissements/, 404).

## Page 1 : accueil (`/gabarits/entreprise-generale-d09-agrandir-a-la-main/`)

- Captures : `.../home/` (d-00 à d-07, d-90 transition a/b/c, d-91, d-92, k-01 à k-04, h-01 à h-07 rest/hover, m-01 à m-06, r-01, r-02)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d09-agrandir-a-la-main-jury1/home/planche.png` (19 images)
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (serious 0)
- CLS : desktop 0, mobile 0
- LCP : desktop 100 ms (h1#titre-plateau), mobile 980 ms (p)
- Chargement : load desktop 189 ms, mobile 2338 ms ; loader desktop 2565 ms, mobile 4727 ms
- Stabilisation du premier écran : desktop 4294 ms, mobile 6818 ms
- Débordement horizontal : aucun (desktop, mobile)
- Éléments cachés : glHidden vide ; hiddenText 0 (reduced motion)
- FPS scroll : desktop 60 (worst 17 ms), mobile 59 (worst 34 ms)
- Mouvement au repos : idleMotion true, idleAt "top"
- Petites cibles : aucune
- Clavier : 12 arrêts, skipLink présent en premier ("Aller au contenu"), aucun focus invisible, aucun focus bloqué
- Survol : 7 cibles, toutes réagissent ; h-03 et h-07 changent seulement la couleur (sur "Entreprise Depasse", soulignement) ; h-04 "Demander un devis pour cette annexe" et h-02 "Préparer l'e-mail" changent couleur et position
- Curseur suiveur : oui

## Page 2 : agrandissements (`/gabarits/entreprise-generale-d09-agrandir-a-la-main/agrandissements/`)

- Captures : `.../gabarits-item/` (d-00 à d-07, d-90 transition a/b/c, d-91, d-92, k-01 à k-04, h-01 à h-07 rest/hover, m-01 à m-06, r-01, r-02)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d09-agrandir-a-la-main-jury1/gabarits-item/planche.png` (19 images)
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (serious 0)
- CLS : desktop 0, mobile 0
- LCP : desktop 92 ms (img), mobile 944 ms (p.lead)
- Chargement : load desktop 131 ms, mobile 2200 ms ; loader desktop 2534 ms, mobile 4597 ms
- Stabilisation du premier écran : desktop 4266 ms, mobile 6668 ms
- Débordement horizontal : aucun (desktop, mobile)
- Éléments cachés : glHidden vide ; hiddenText 0
- FPS scroll : desktop 60 (worst 17 ms), mobile 61 (worst 17 ms)
- Mouvement au repos : idleMotion false
- Petites cibles : aucune
- Clavier : 12 arrêts, skipLink présent, aucun focus invisible, aucun focus bloqué
- Survol : 7 cibles ; h-03 "Entreprise Depasse" change seulement la couleur ; h-04 "0479 25 26 16" et h-06 "0479 25 26 16" ne changent pas (pixels) ; curseur suiveur : oui

## Page 3 : page introuvable (`/__shoot-missing-page-…`, 404)

- Captures : `.../404/` (d-00 à d-07, d-90 transition a/b/c, d-91, d-92, k-01, k-02, h-01 et h-02 rest/hover, m-01 à m-06, r-01, r-02)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d09-agrandir-a-la-main-jury1/404/planche.png` (19 images)
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 1 règle serious (color-contrast, 2 nœuds) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (minimum 4,5:1)
- CLS : desktop 0, mobile 0
- LCP : desktop 60 ms (p), mobile 328 ms (p)
- Débordement horizontal : aucun
- Petites cibles : "la page d'accueil" 128x20
- Clavier : 2 arrêts, aucun focus invisible
- Survol : h-01 et h-02 ne changent pas (noHoverChange)

## Audit (`audit.mjs`)

FAIL : aucun.

WARN : 9
- 7 phrases répétées (jusqu'à 3 fois) :
  - "Une pièce de plus, contre la maison, ouverte sur le jardin." (2x, accueil)
  - "Maçonnerie en blocs, briques, pierre, pierre bleue" (3x, accueil ; 2x, agrandissements)
  - "La voiture à l’abri, accolée au pignon." (2x, accueil)
  - "Un abri ouvert sur poteaux pour la voiture ou les vélos." (2x, accueil)
  - "Dehors, de plain-pied avec la maison." (2x, accueil)
  - "Terrasse en pierre, klinkers ou bois" (2x, accueil)
- site : pas de robots.txt
- site : pas de sitemap (le build a pourtant créé `sitemap-index.xml`)

Poids de la page la plus lourde : `/realisations/`, environ 2588 Ko (images 2520 Ko).

## Notes de méthode

- La planche n'a pas pris `--colonnes 4 --largeur 480` : `scripts/planche.py` a traité ces valeurs comme des fichiers ignorés (message "ignoré"). Les trois planches ont été produites en 1920 px de large, 19 vignettes chacune (1920x5280).
- Le crawl a trouvé 5 pages ; seules 3 ont été capturées par `shoot.mjs --crawl --nav`.
- Aucune source modifiée.
