# QA jury 2 : entreprise-generale-d02-questions-franches

Build : `scripts/q.sh entreprise-generale-d02-questions-franches-jury2-build` exit 0 (6 pages, `dist/gabarits/entreprise-generale-d02-questions-franches/`). Serveur local 127.0.0.1:4502, arrêté après les mesures.

Journaux : `.logs/entreprise-generale-d02-questions-franches-jury2-{build,shoot,audit}.log`, `.logs/planche-entreprise-generale-d02-questions-franches.log`.

## Pages captures (shoot --crawl --nav, 3 dossiers)

Les captures portent sur 3 pages ; l'audit a parcouru 5 pages (voir plus bas).

### home (`/gabarits/entreprise-generale-d02-questions-franches/`)
- Captures : `.shots-entreprise-generale-d02-questions-franches-jury2/home/` (13 `d-*.png`, 6 `m-*.png`, `h-*.png`, `k-*.png`, `r-*.png`)
- Planche : `.shots-entreprise-generale-d02-questions-franches-jury2/home/planche.png` (1920 x 5280, 19 images)
- report.json : `.shots-entreprise-generale-d02-questions-franches-jury2/home/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : desktop 0,004 ; mobile 0
- LCP : desktop 132 ms (élément `em`) ; mobile 1160 ms (élément `h1`)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : 0 ; cibles tactiles petites : desktop 1 (`0479 25 26 16 95x22`), mobile 0
- Clavier : 0 focus invisible, 0 focus absent, lien d'évitement absent en premier (`skipLinkFirst` false)
- Survol : 0 absence de changement
- FPS défilement : desktop 53 (pire trame 100 ms), mobile 60

### gabarits-item (`/gabarits/entreprise-generale-d02-questions-franches/questions/`)
- Captures : `.shots-entreprise-generale-d02-questions-franches-jury2/gabarits-item/` (13 `d-*.png`, 6 `m-*.png`, `h-*.png`, `k-*.png`, `r-*.png`)
- Planche : `.shots-entreprise-generale-d02-questions-franches-jury2/gabarits-item/planche.png` (1920 x 5280, 19 images)
- report.json : `.shots-entreprise-generale-d02-questions-franches-jury2/gabarits-item/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : desktop 0,003 ; mobile 0
- LCP : desktop 104 ms (élément `em`) ; mobile 1100 ms (élément `em`)
- Débordement horizontal : non
- Éléments cachés : 0 ; cibles tactiles petites : 0
- Clavier : 0 focus invisible, 0 focus absent, lien d'évitement absent en premier
- Survol : 0 absence de changement
- FPS défilement : desktop 60 (pire trame 17 ms), mobile 61

### 404 (URL inexistante, `/__shoot-missing-page-*`)
- Captures : `.shots-entreprise-generale-d02-questions-franches-jury2/404/` (13 `d-*.png`, 6 `m-*.png`, `h-*.png`, `k-*.png`)
- Planche : `.shots-entreprise-generale-d02-questions-franches-jury2/404/planche.png` (1920 x 5280, 19 images)
- report.json : `.shots-entreprise-generale-d02-questions-franches-jury2/404/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` x2
- CLS : desktop 0 ; mobile 0
- LCP : desktop 44 ms (élément `p`) ; mobile 256 ms (élément `p`)
- Débordement horizontal : non
- Éléments cachés : 0 ; cibles tactiles petites : 1 (`la page d'accueil 128x20`, desktop et mobile)
- Clavier : 0 focus invisible, 0 focus absent, lien d'évitement absent en premier
- Survol : 2 éléments sans changement au survol
- FPS défilement : desktop 60, mobile 61

## Audit (audit.mjs, 5 pages parcourues)

Résultat : 0 FAIL, 8 WARN.
- WARN `/` : phrase répétée 3 fois « Réponse d’exemple, à valider par l’entreprise »
- WARN `/questions/` : phrase répétée 2 fois « L’entreprise s’engage à la transparence, du devis à la fin du chantier »
- WARN `/questions/` : phrase répétée 7 fois « Ce qui dépend de la visite »
- WARN `/questions/` : phrase répétée 3 fois « Réponse d’exemple, à valider par l’entreprise »
- WARN `/questions/` : phrase répétée 2 fois « Le patron est présent chaque jour sur le chantier. »
- WARN `/realisations/` : phrase répétée 7 fois « Un projet du même genre ? »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap

Page la plus lourde : `/realisations/`, environ 2913 Ko (images 2778 Ko, polices 121 Ko).
Les pages `/devis/` et `/services/` sont dans l'audit (5 pages crawlées) mais n'ont pas de dossier de captures.

## Notes de procédure
- `scripts/planche.py` a ignoré les options `--colonnes 4` et `--largeur 480` (messages « ignoré 4 », « ignoré 480 ») : planches produites avec les réglages par défaut (1920 px de large).
- Le shoot a produit 3 dossiers de pages (home, gabarits-item, 404) ; les pages `/devis/`, `/services/`, `/realisations/` ne sont pas capturées.
- Aucune source modifiée.
