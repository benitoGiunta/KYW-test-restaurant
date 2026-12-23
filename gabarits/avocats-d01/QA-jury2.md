# QA jury 2 : gabarits/avocats-d01

Faits seulement. Build, serveur local (port 4500) et captures réalisés le 2026-12-23.

## Build

- Commande : `scripts/q.sh avocats-d01-jury2-build node scripts/build-site.mjs gabarits/avocats-d01`
- Résultat : exit 0, 65 pages construites en 2,26 s. Journal : `.logs/avocats-d01-jury2-build.log`.
- Sortie : `dist/gabarits/avocats-d01/`.

## Captures et mesures (shoot.mjs --crawl --nav)

Dossier : `.shots-avocats-d01-jury2/` (`summary.json` à la racine, `report.json` par page). Journal : `.logs/avocats-d01-jury2-shoot.log`.

### Page d'accueil `/gabarits/avocats-d01/`

- Captures : `.shots-avocats-d01-jury2/home/` (`d-*.png`, `m-*.png`, `h-*.png`, `k-*.png`, `r-*.png`).
- Planche : `.shots-avocats-d01-jury2/home/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Violations axe : 0 (0 sérieuse).
- CLS : bureau 0 ; mobile 0.
- LCP : bureau 188 ms (h1) ; mobile 988 ms (span.dossier__onglet).
- Débordement horizontal : non (bureau et mobile).
- Éléments cachés (`glHidden`) : 0.
- Cibles tactiles petites : bureau 8 (liens BV 12 à BV 19, 186 à 205 px de large sur 20 à 23 px de haut) ; mobile 0.
- Clavier : lien d'évitement en premier : non. Focus sans indicateur visible : 0. Focus invisible : 0.
- Survol sans changement visuel : 0.
- Défilement : 60 fps bureau, 60 fps mobile. Mouvement à l'arrêt : non.
- Hauteur de page : bureau 3878 px ; mobile 6512 px.

### Page matières `/gabarits/avocats-d01/matieres/`

- Captures : `.shots-avocats-d01-jury2/gabarits-item/` (`d-*.png`, `m-*.png`, `h-*.png`, `k-*.png`, `r-*.png`).
- Planche : `.shots-avocats-d01-jury2/gabarits-item/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Violations axe : 0.
- CLS : bureau 0 ; mobile 0.
- LCP : bureau 80 ms (h1) ; mobile 840 ms (h1).
- Débordement horizontal : non.
- Éléments cachés : 0.
- Cibles tactiles petites : 0.
- Clavier : lien d'évitement en premier : non. Focus sans indicateur : 0. Focus invisible : 0.
- Survol sans changement visuel : 0.
- Défilement : 60 fps bureau, 60 fps mobile.
- Hauteur de page : bureau 2577 px ; mobile 3913 px.

### Page 404 (URL absente, `/__shoot-missing-page-1797998099948`)

- Captures : `.shots-avocats-d01-jury2/404/` (`d-*.png`, `m-*.png`, `h-*.png`, `k-*.png`, `r-*.png`).
- Planche : `.shots-avocats-d01-jury2/404/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Violations axe : 1 entrée sérieuse, `color-contrast` x2.
- CLS : bureau 0 ; mobile 0.
- LCP : bureau 64 ms (p) ; mobile 248 ms (p).
- Débordement horizontal : non.
- Éléments cachés : 0.
- Cibles tactiles petites : bureau 1 (lien « la page d'accueil », 128 x 20 px) ; mobile 1.
- Clavier : lien d'évitement en premier : non. Focus sans indicateur : 0. Focus invisible : 0.
- Survol sans changement visuel : 2.
- Défilement : 60 fps bureau, 61 fps mobile.

## Planches : remarque sur la commande

`scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (messages « ignoré 4 » et « ignoré 480 »). Les planches ont été produites avec 19 images chacune, en 1920 x 5280 px, sans ces deux options.

## Audit (audit.mjs)

- Commande : `scripts/q.sh avocats-d01-jury2-audit node .claude/skills/awwwards/scripts/audit.mjs http://127.0.0.1:4500/gabarits/avocats-d01/`
- Journal : `.logs/avocats-d01-jury2-audit.log`
- Pages explorées : 40.
- Lignes FAIL : 0.
- Lignes WARN : 30.
  - 26 titres de pages de plus de 70 caractères (une ligne par page, par exemple `co-quelles-responsabilites-...` à 113 caractères et `fa-comment-calculer-une-part-contributive-...` à 130 caractères) ;
  - 1 phrase répétée 64 fois sur l'accueil : « site du cabinet ↗ (nouvel onglet) » ;
  - 2 lignes au niveau du site : absence de `robots.txt` et de `sitemap`.
- Poids de la page la plus lourde (`/gabarits/avocats-d01/`) : environ 186 Ko ; HTML 11, JS 6 (gz), CSS 7 (gz), polices 79, images 83.

## Fichiers modifiés

Aucune source modifiée. Seuls ce fichier, `dist/` (sortie du build) et les dossiers de captures et de journaux ont été écrits.
