# QA build : gabarits/avocats-d15

Build : `scripts/build-site.mjs gabarits/avocats-d15` exit 0 (18 pages, journal `.logs/avocats-d15-build-build.log`). Ressources : serveur statique `dist` sur le port 4528, arrêté après les mesures.

Crawl : 17 pages crawlées (shoot `--crawl --nav`), 3 dossiers de captures. Sources des chiffres : `.shots-avocats-d15-build/<page>/report.json`, résumé `.shots-avocats-d15-build/summary.json`.

## Page 1 : accueil (`home`)
- URL : `http://127.0.0.1:4528/gabarits/avocats-d15/`
- Captures : `/home/user/KYW-test-restaurant/.shots-avocats-d15-build/home/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `/home/user/KYW-test-restaurant/.shots-avocats-d15-build/home/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : desktop 0 ; mobile 0,018
- LCP : desktop 148 ms (p.nom__slogan) ; mobile 1412 ms (img)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : 0 texte réduit ; glHidden vide
- Cibles tactiles petites : desktop 0 ; mobile 8 (liens 161x21)
- Clavier : 0 focus invisible, 0 focus absent ; skip link non premier
- Hover : 1 élément sans changement ; colorOnly 4
- FPS scroll : desktop 61 ; mobile 35 (worst frame 100 ms)

## Page 2 : questions (`gabarits-item`)
- URL : `http://127.0.0.1:4528/gabarits/avocats-d15/questions/`
- Captures : `/home/user/KYW-test-restaurant/.shots-avocats-d15-build/gabarits-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-avocats-d15-build/gabarits-item/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : desktop 0 ; mobile 0
- LCP : desktop 164 ms (p.chapeau) ; mobile 1056 ms (p.chapeau)
- Débordement horizontal : non
- Éléments cachés : glHidden vide
- Cibles tactiles petites : desktop 0 ; mobile 8 (liens 161x21)
- Clavier : 0 focus invisible, 0 focus absent
- Hover : 3 éléments sans changement ; colorOnly 3
- FPS scroll : desktop 60 ; mobile 51 (worst frame 50 ms)

## Page 3 : 404 (`404`, URL `__shoot-missing-page-*`)
- Captures : `/home/user/KYW-test-restaurant/.shots-avocats-d15-build/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-avocats-d15-build/404/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` x2
- CLS : desktop 0 ; mobile 0
- LCP : desktop 116 ms (p) ; mobile 288 ms (p)
- Débordement horizontal : non
- Cibles tactiles petites : desktop 1 (« la page d'accueil » 128x20) ; mobile 1
- Clavier : 0 focus invisible, 0 focus absent
- Hover : 2 éléments sans changement
- FPS scroll : desktop 61 ; mobile 61

## Audit (`audit.mjs`)
- FAIL : 0
- WARN : 65 au total, dont sur le site : pas de robots.txt, pas de sitemap
- WARN visibles dans la sortie (sortie tronquée en tête, comptage par page incomplet) :
  - `/matieres/famille/` : phrase répétée 2x
  - `/matieres/penal/` : meta description 201 caractères ; 1 tiret cadratin/demi-cadratin ; 5 phrases répétées 2x
  - `/matieres/entreprises/` : titre 85 caractères ; 1 tiret cadratin/demi-cadratin ; 3 phrases répétées 2x
  - `/mentions/` : 1 tiret cadratin/demi-cadratin

## Notes d'outillage
- `scripts/planche.py` ignore `--colonnes 4 --largeur 480` : les valeurs sont lues comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont sorties en 1920 px de large, 4 colonnes non appliquées (valeurs par défaut du script). Le parseur d'options (`opts=dict(zip(...))`) est en cause.
- Aucune source modifiée.
