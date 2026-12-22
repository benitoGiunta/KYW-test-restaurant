# QA final : entreprise-generale-d13-appareil-de-briques

Build : OK (13 pages, `dist/gabarits/entreprise-generale-d13-appareil-de-briques/`). Serveur local : port 4524.
Journaux : `.logs/entreprise-generale-d13-appareil-de-briques-final-{build,shoot,audit}.log`.

## Page : accueil (`/`)
- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d13-appareil-de-briques-final/home/` (41 PNG, dont `d-*` bureau et `m-*` mobile)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d13-appareil-de-briques-final/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 grave) ; 51 contrastes à vérifier
- CLS : bureau 0 ; mobile 0
- LCP : bureau 212 ms (h1) ; mobile 1804 ms (img)
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés : 0 ; cibles tactiles trop petites : 0 (bureau et mobile)
- Clavier : 12 arrêts de focus ; focus sans indicateur visible : 0 ; focus invisible : 0 ; piège : non
- Hover : 8 cibles testées
- Mouvement réduit : 0 texte masqué, pas de mouvement
- Défilement : 60 fps (pire trame 17 ms) bureau ; 60 fps mobile

## Page : réalisations (`/realisations/`)
- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d13-appareil-de-briques-final/gabarits-item/` (39 PNG)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d13-appareil-de-briques-final/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 grave) ; 27 contrastes à vérifier
- CLS : bureau 0 ; mobile 0
- LCP : bureau 104 ms (img) ; mobile 1556 ms (img)
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés : 0 ; cibles tactiles trop petites : 0 (bureau et mobile)
- Clavier : 12 arrêts de focus ; focus sans indicateur visible : 0 ; focus invisible : 0 ; piège : non
- Hover : 7 cibles testées
- Mouvement réduit : 0 texte masqué, pas de mouvement
- Défilement : 60 fps bureau ; mobile 54 fps (pire trame 50 ms)

## Page : 404 (`/__shoot-missing-page-*`, page d'erreur)
- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d13-appareil-de-briques-final/404/` (27 PNG)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d13-appareil-de-briques-final/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation grave, `color-contrast` (2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 32 ms (p) ; mobile 224 ms (p)
- Débordement horizontal : non
- Cibles tactiles trop petites : 1 (lien « la page d'accueil », 128x20) en bureau et mobile
- Clavier : 3 arrêts ; focus sans indicateur visible : 0 ; focus invisible : 0 ; piège : non
- Hover : 2 cibles testées

## Audit (`audit.mjs`, crawl de 12 pages)
- FAIL : 0
- WARN : 10
  - 8 × « heading level skips h1 -> h3 » : `/entreprise/` et 7 pages de réalisations (`maison-brique-baie-cintree`, `abords-pierre-bleue`, `annexe-bois-terrasse`, `annexe-brique-foncee`, `garage-et-piscine`, `batiment-en-pierre`, `salle-de-bain-sous-toiture`)
  - 1 × « no robots.txt »
  - 1 × « no sitemap »
- Poids de la page la plus lourde (`/realisations/`) : ~2635 Ko ; images 2542 Ko

## Remarques de méthode
- Le FPS bureau est mesuré en headless sur GPU logiciel (plancher, pas une mesure matérielle).
- La page 404 est une capture de la page d'erreur servie pour une URL inexistante.
