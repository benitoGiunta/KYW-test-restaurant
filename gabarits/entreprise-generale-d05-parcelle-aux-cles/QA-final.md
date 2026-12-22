# QA final : entreprise-generale-d05-parcelle-aux-cles

Build : `scripts/q.sh entreprise-generale-d05-parcelle-aux-cles-final-build` exit 0 (7 pages, `dist/gabarits/entreprise-generale-d05-parcelle-aux-cles/`). Serveur local 127.0.0.1:4508, arrêté après les captures.

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-final/`

## Pages

### home (`/gabarits/entreprise-generale-d05-parcelle-aux-cles/`)
- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-final/home/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-final/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation, 0 serious ; 3 contrastNeedsReview
- CLS : desktop 0 ; mobile 0
- LCP : desktop 180 ms (h1) ; mobile 1284 ms (img)
- Débordement horizontal : aucun (desktop et mobile)
- Éléments cachés : 0 texte masqué (reduced motion) ; 0 cible tactile petite
- Clavier : pas de focus visible manquant, pas de focus invisible, pas bloqué, pas de lien d'évitement en premier (skipLinkFirst false ; le premier arrêt est « Aller au contenu »)
- Survol : 7 cibles, 0 sans changement ; 0 colorOnly
- FPS : desktop 60 ; mobile 59 (scroll)

### gabarits-item (`/gabarits/entreprise-generale-d05-parcelle-aux-cles/les-etapes/`)
- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-final/gabarits-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-final/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation, 0 serious ; 6 contrastNeedsReview
- CLS : desktop 0 ; mobile 0
- LCP : desktop 180 ms (img) ; mobile 1368 ms (img)
- Débordement horizontal : aucun (desktop et mobile)
- Éléments cachés : 0 texte masqué ; 0 cible tactile petite
- Clavier : aucun focus visible manquant ni invisible ; pas bloqué
- Survol : 7 cibles, 0 sans changement ; 0 colorOnly
- FPS : desktop 60 ; mobile 60 (scroll)

### 404 (`/__shoot-missing-page-*`, page 404 servie par le serveur)
- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-final/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-final/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast` x2 : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4.36:1 (seuil 4.5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 44 ms (p) ; mobile 256 ms (p)
- Débordement horizontal : aucun
- Éléments cachés : 0 texte masqué ; 1 cible tactile petite (« la page d'accueil », 128x20)
- Clavier : aucun focus visible manquant ni invisible ; focus sort de la page après « Réalisé par »
- Survol : 2 cibles sans changement (« la page d'accueil », « Réalisé par »)

## Audit (`audit.mjs`, journal `.logs/entreprise-generale-d05-parcelle-aux-cles-final-audit.log`)
- Résultat : 0 FAIL, 3 WARN
- Lignes FAIL : aucune
- WARN :
  - `/gabarits/entreprise-generale-d05-parcelle-aux-cles/realisations/` : phrase répétée 2x « Type de travaux : Construction neuve »
  - site : pas de robots.txt
  - site : pas de sitemap

## Remarques d'exécution
- Crawl : 6 pages découvertes ; 3 dossiers de captures écrits (home, gabarits-item, 404). Page la plus lourde : `/realisations/`, ~2773 KB.
- Planches : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les 3 planches ont été produites avec 19 images chacune, sans ces options.
