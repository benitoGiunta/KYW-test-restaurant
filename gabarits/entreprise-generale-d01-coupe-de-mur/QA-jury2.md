# QA jury2 : entreprise-generale-d01-coupe-de-mur

Build : `gabarits/entreprise-generale-d01-coupe-de-mur/` (13 pages, OK). Serveur local `dist` sur le port 4500, arrêté après la capture. Captures dans `.shots-entreprise-generale-d01-coupe-de-mur-jury2/`, résumé dans `.shots-entreprise-generale-d01-coupe-de-mur-jury2/summary.json`.

Note : la capture a visité une URL absente (`/__shoot-missing-page-1797976604956`), d'où le dossier `404`. Les planches ont été générées avec les images seules : `planche.py` a ignoré `--colonnes 4 --largeur 480` (traités comme fichiers), la planche fait 1920 px de large, 19 images.

## Pages

### home (`/gabarits/entreprise-generale-d01-coupe-de-mur/`)
- Captures : `.shots-entreprise-generale-d01-coupe-de-mur-jury2/home/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-entreprise-generale-d01-coupe-de-mur-jury2/home/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (sérieuses : 0).
- CLS : desktop 0, mobile 0.
- LCP : desktop 252 ms (h1), mobile 1160 ms (p.lead).
- Débordement horizontal : non (desktop et mobile).
- Éléments cachés : glHidden vide.
- Cibles tactiles trop petites : 0.
- Clavier : focus visible 0 manquant, focus invisible 0, lien d'évitement en premier : non.
- Hover sans changement : 2. Information par couleur seule : 2.
- Mouvement : idleMotion non, movingReduced non. Hauteur desktop 11511 px.
- FPS défilement : desktop 36, mobile 48.

### gabarits-item (`/gabarits/entreprise-generale-d01-coupe-de-mur/services/`)
- Captures : `.shots-entreprise-generale-d01-coupe-de-mur-jury2/gabarits-item/`
- Planche : `.shots-entreprise-generale-d01-coupe-de-mur-jury2/gabarits-item/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation.
- CLS : desktop 0, mobile 0.
- LCP : desktop 108 ms (h2), mobile 1052 ms (h2).
- Débordement horizontal : non.
- Éléments cachés : glHidden vide. Cibles tactiles trop petites : 0.
- Clavier : focus visible 0 manquant, focus invisible 0, lien d'évitement en premier : non.
- Hover sans changement : 1. Information par couleur seule : 3.
- FPS défilement : desktop 45, mobile 58.

### 404 (`/__shoot-missing-page-1797976604956`, page introuvable)
- Captures : `.shots-entreprise-generale-d01-coupe-de-mur-jury2/404/`
- Planche : `.shots-entreprise-generale-d01-coupe-de-mur-jury2/404/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast` x2.
- CLS : 0 desktop et mobile.
- LCP : desktop 64 ms (p), mobile 360 ms (p).
- Débordement horizontal : non.
- Cibles tactiles trop petites : 1 (« la page d'accueil », 128x20).
- Clavier : focus visible 0 manquant, focus invisible 0.
- Hover sans changement : 2. Information par couleur seule : 0.
- FPS défilement : desktop 61, mobile 60.

## Audit (`scripts/audit.mjs`, 12 pages explorées)
- Résultat : 0 FAIL, 5 WARN.
- WARN :
  - `/realisations/` : phrase répétée 2x « 1 2 5 7 Extension texte à confirmer »
  - `/realisations/` : phrase répétée 2x « 1 2 Construction neuve texte à confirmer »
  - `/realisations/` : phrase répétée 2x « 2 6 Rénovation texte à confirmer »
  - site : pas de robots.txt
  - site : pas de sitemap
- Page la plus lourde : `/realisations/maison-brique-baie-cintree/`, environ 960 KB (images 871 KB).

## Fichiers
- Journaux : `.logs/entreprise-generale-d01-coupe-de-mur-jury2-{build,shoot,audit}.log`, `.logs/planche-entreprise-generale-d01-coupe-de-mur-{home,gabarits-item,404}.log`
- Serveur : `.logs/serve-entreprise-generale-d01-coupe-de-mur.log` (PID 27893, arrêté)
