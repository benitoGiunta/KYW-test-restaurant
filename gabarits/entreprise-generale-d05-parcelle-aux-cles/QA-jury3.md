# QA jury 3 : entreprise-generale-d05-parcelle-aux-cles

Build : `build_ok` true (`scripts/build-site.mjs`, 7 pages, journal `.logs/entreprise-generale-d05-parcelle-aux-cles-jury3-build.log`).
Serveur : `dist` sur 127.0.0.1:4508 (arrêté après les captures). Captures : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury3/`.
Audit : `.logs/entreprise-generale-d05-parcelle-aux-cles-jury3-audit.log`, 6 pages explorées, **0 FAIL, 3 WARN**.
Journal de la planche : `.logs/planche-entreprise-generale-d05-parcelle-aux-cles-<page>.log`.

Note : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré ») ; les planches ont été produites en 1920 px de large, 19 images chacune.

## Page `home` (/gabarits/entreprise-generale-d05-parcelle-aux-cles/)

- Captures : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury3/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury3/home/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 serious ; 6 contrastNeedsReview.
- CLS : desktop 0, mobile 0.
- LCP : desktop 76 ms (img), mobile 2000 ms (img, throttled).
- Débordement horizontal : non (desktop et mobile). Éléments cachés : 0 texte réduit.
- Cibles tactiles trop petites : 0 (desktop et mobile).
- Clavier : 12 arrêts de focus relevés, focus visible partout, 0 focus invisible, pas de blocage ; lien d'évitement en premier : non.
- Survol : 0 cible sans changement.
- FPS scroll : desktop 60, mobile 57. Mouvement réduit : pas de mouvement, pas de texte masqué. Animation au repos : non.

## Page `gabarits-item` (/gabarits/entreprise-generale-d05-parcelle-aux-cles/les-etapes/)

- Captures : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury3/gabarits-item/`
- Planche : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury3/gabarits-item/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 serious ; 6 contrastNeedsReview.
- CLS : desktop 0, mobile 0.
- LCP : desktop 128 ms (img), mobile 1320 ms (img, throttled).
- Débordement horizontal : non. Éléments cachés : 0.
- Cibles tactiles trop petites : 0.
- Clavier : 12 arrêts de focus, focus visible partout, 0 focus invisible, pas de blocage ; lien d'évitement en premier : non.
- Survol : cibles réagissant (transform, couleurs) ; une cible (« Visite ») sans changement visible (`react: pixels`, `changed: []`).
- FPS scroll : desktop 60, mobile 59.

## Page `404` (page absente, `/__shoot-missing-page-…`)

- Captures : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury3/404/`
- Planche : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury3/404/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation serious, `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
- CLS : desktop 0, mobile 0.
- LCP : desktop 108 ms (img), mobile 264 ms.
- Débordement horizontal : non. Cibles tactiles trop petites : 1 (desktop et mobile).
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par »), puis sortie du document ; focus visible ; pas de blocage.
- Survol : 2 cibles sans changement (« la page d'accueil », « Réalisé par »).
- FPS scroll : desktop 60, mobile 60.

## Audit (`audit.mjs`, 6 pages explorées sur `/gabarits/entreprise-generale-d05-parcelle-aux-cles/`)

- FAIL : 0.
- WARN : 3.
  - `/realisations/` : phrase répétée 2 fois, « Type de travaux : Construction neuve ».
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.
- Page la plus lourde : `/realisations/`, environ 2772 KB (images 2637 KB, polices 119 KB).

## Sources

Aucune source modifiée.
