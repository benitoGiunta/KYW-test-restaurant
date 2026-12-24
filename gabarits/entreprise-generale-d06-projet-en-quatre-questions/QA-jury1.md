# QA jury1 : entreprise-generale-d06-projet-en-quatre-questions

Build : OK (7 pages, `dist/gabarits/entreprise-generale-d06-projet-en-quatre-questions/`).
Serveur local : http://127.0.0.1:4510 (arrêté après contrôle).
Dossier de captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d06-projet-en-quatre-questions-jury1/`
Crawl : 6 pages trouvées, 3 pages capturées (home, gabarits-item = /services/, 404).

## Page home (/gabarits/entreprise-generale-d06-projet-en-quatre-questions/)
- Captures : `.../jury1/home/` (d-00 à d-07, h-01 à h-05 rest/hover, k-01/k-02 focus, m-01 à m-06, r-01/r-02, d-90/91/92)
- Planche : `.../jury1/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious, 8 contrastNeedsReview)
- CLS : desktop 0 ; mobile 0.001
- LCP : desktop 188 ms (h2.question__titre) ; mobile 1336 ms (h2.question__titre)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : glHidden vide ; hiddenText 0
- Clavier : 12 arrêts, pas de piège, pas de focus invisible ni de focus sans trace visible
- Cibles tactiles petites : aucune
- Mouvement réduit : moving false

## Page gabarits-item (/services/)
- Captures : `.../jury1/gabarits-item/` (d-00 à d-07, h-01 à h-07 rest/hover, k-01 à k-04 focus, m-01 à m-06, r-01/r-02, d-90/91/92)
- Planche : `.../jury1/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious, 6 contrastNeedsReview)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 116 ms (img) ; mobile 2272 ms (img)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : glHidden vide ; hiddenText 0
- Clavier : 12 arrêts, pas de piège, pas de focus invisible
- Cibles tactiles petites : aucune
- Mouvement réduit : moving false

## Page 404 (/__shoot-missing-page-...)
- Captures : `.../jury1/404/` (d-00 à d-07, h-01/h-02, k-01/k-02, m-01 à m-06, r-01/r-02, d-90/91/92)
- Planche : `.../jury1/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious, color-contrast, 2 nœuds : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 60 ms (p) ; mobile 264 ms (p)
- Débordement horizontal : non
- Cibles tactiles petites : « la page d'accueil » 128x20 (desktop et mobile)
- Clavier : 2 arrêts ; focus quitte la page sur le body
- Mouvement réduit : moving false

## Audit (audit.mjs)
- Résultat : 0 FAIL, 2 WARN
- WARN site : no robots.txt
- WARN site : no sitemap
- Note : heaviest page /gabarits/entreprise-generale-d06-projet-en-quatre-questions/realisations/ ~2086 KB (images 1952 KB)

## Remarques d'exécution
- `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites avec 1920 px de large et 19 images chacune, sans les options demandées.
- Le crawl annonce 6 pages ; seules 3 (home, /services/, 404) ont été capturées par shoot.mjs.
- Aucune source modifiée.
