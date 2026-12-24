# QA jury 1 : gabarits/installation-electrique-d02

Build : `scripts/build-site.mjs gabarits/installation-electrique-d02` exit 0, 24 pages (dist/gabarits/installation-electrique-d02/).
Serveur : http://127.0.0.1:4502/gabarits/installation-electrique-d02/ (arrêté après les mesures).
Crawl : 23 pages explorées ; captures écrites pour 3 dossiers seulement (voir ci-dessous).

## Pages capturées

### Accueil (`/gabarits/installation-electrique-d02/`)
- Captures : `.shots-installation-electrique-d02-jury1/home/` (d-*, m-*, h-*, k-*, r-*), rapport `.shots-installation-electrique-d02-jury1/home/report.json`
- Planche : `.shots-installation-electrique-d02-jury1/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (sérieuse : 0)
- LCP desktop 192 ms (élément `h1.ouverture__phrase`) ; LCP mobile 1656 ms (même élément, throttlé)
- CLS desktop 0 ; CLS mobile 0.022
- Débordement horizontal : non (desktop et mobile)
- Cibles tactiles trop petites : 0
- Éléments cachés (WebGL) : 0 ; hiddenTextReduced 0
- Clavier : focus invisible 0, focus absent 0
- Survol sans changement visuel : 1 ; contraste reposant sur la couleur seule : 1
- FPS défilement : desktop 60, mobile 49
- Mouvement réduit : non applicable (movingReduced false) ; mouvement au repos : non

### Réalisations (`/gabarits/installation-electrique-d02/realisations/`)
- Captures : `.shots-installation-electrique-d02-jury1/gabarits-item/` , rapport `.shots-installation-electrique-d02-jury1/gabarits-item/report.json`
- Planche : `.shots-installation-electrique-d02-jury1/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- LCP desktop 248 ms (élément `img`) ; LCP mobile 1076 ms (élément `h2`)
- CLS desktop 0 ; CLS mobile 0.001
- Débordement horizontal : non
- Cibles tactiles trop petites : 0 ; éléments cachés : 0
- Clavier : focus invisible 0, focus absent 0
- Survol sans changement visuel : 1 ; contraste reposant sur la couleur seule : 0
- FPS défilement : desktop 60, mobile 58

### Page 404 (sonde du script, `/__shoot-missing-page-…`)
- Captures : `.shots-installation-electrique-d02-jury1/404/`, rapport `.shots-installation-electrique-d02-jury1/404/report.json`
- Planche : `.shots-installation-electrique-d02-jury1/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse (`color-contrast` x2)
- LCP desktop 80 ms ; LCP mobile 252 ms (élément `p`)
- CLS desktop 0 ; mobile 0
- Cibles tactiles trop petites : 1 (« la page d'accueil », 128x20)
- Survol sans changement visuel : 2
- Clavier : focus invisible 0, focus absent 0

## Audit (`scripts/audit.mjs`)
- 0 FAIL, 6 WARN
- WARN « sentence repeated 2x » : « à partir de 55 € HTVA » (accueil, tarifs)
- WARN « sentence repeated 2x » : « Éclairage de la cour du château d'Annevoie » (realisations, situations/eclairage)
- WARN site : pas de robots.txt
- WARN site : pas de sitemap (le sitemap-index.xml est pourtant généré par le build)
- Poids de la page la plus lourde : accueil, ~1202 KB (images 1092 KB, polices 88 KB)

## Remarques factuelles
- Le script de planche a ignoré `--colonnes` et `--largeur` (traités comme fichiers) ; planches produites avec les valeurs par défaut (3 colonnes, 640 px), 19 images, 1920x5280.
- Le script de capture a annoncé « 3 pages shot » alors que l'exploration en a trouvé 23 ; seuls 3 dossiers existent (accueil, realisations, 404).
