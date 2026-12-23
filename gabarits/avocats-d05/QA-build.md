# QA build : gabarits/avocats-d05

Build : `scripts/build-site.mjs gabarits/avocats-d05` exit 0, 17 pages, sortie `dist/gabarits/avocats-d05/`.
Serveur local : `serve.mjs dist --port 4508`, arrêté après les mesures. Journal : `.logs/serve-avocats-d05.log`.
Dossier de captures : `.shots-avocats-d05-build/`. Résumé : `.shots-avocats-d05-build/summary.json`.

Crawl : 16 pages (`shoot.mjs --crawl --nav`). Captures effectuées pour 3 pages seulement (voir ci-dessous).

## Pages

### Accueil `/gabarits/avocats-d05/`
- Captures : `.shots-avocats-d05-build/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-avocats-d05-build/home/planche.png` (1920 x 5280, 19 images, 4 colonnes)
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `label-content-name-mismatch` (12 nœuds, liens de la carte `a[href$="#j-..."]`, dont namur, dinant, huy, wavre). 122 contrastes à vérifier.
- CLS : desktop 0, mobile 0.
- LCP : desktop 208 ms (h1), mobile 1444 ms (p).
- Débordement horizontal : non (desktop et mobile).
- Éléments cachés : 0 (`hiddenText` 0).
- Clavier : 12 arrêts, pas de focus invisible, pas de skip link en premier (`skipLinkFirst` false).
- Survol : 7 cibles. Sans changement : « Tous » (h-01), « Heger Association » (h-07). Changement de couleur seul : h-03, h-04.
- Petites cibles : 0 (desktop). Mouvement au repos : non. Mouvement réduit : non.
- FPS desktop 59 (défilement), mobile 60.

### Matières `/gabarits/avocats-d05/matieres/`
- Captures : `.shots-avocats-d05-build/gabarits-item/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-avocats-d05-build/gabarits-item/planche.png` (1920 x 5280, 19 images, 4 colonnes)
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation.
- CLS : desktop 0, mobile 0.
- LCP : desktop 144 ms (text), mobile 972 ms (p.lead).
- Débordement horizontal : non. Éléments cachés : 0.
- Clavier : 12 arrêts, pas de focus invisible.
- Survol : 7 cibles. Sans changement : « Tous » (h-01), « Heger Association » (h-03). Changement de couleur seul : h-02, h-04, h-05, h-07.
- Petites cibles : 0. Mouvement au repos : non.

### 404 `/__shoot-missing-page-*` (page introuvable)
- Captures : `.shots-avocats-d05-build/404/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-avocats-d05-build/404/planche.png` (1920 x 5280, 19 images, 4 colonnes)
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds : `.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis).
- CLS : desktop 0, mobile 0.
- LCP : desktop 76 ms (p), mobile 252 ms (p).
- Débordement horizontal : non. Éléments cachés : 0.
- Clavier : 2 arrêts, pas de focus invisible.
- Petites cibles : 1 (lien « la page d'accueil », 128 x 20).

## Audit (`audit.mjs`)
- Résumé : 0 FAIL, 64 WARN (16 pages crawlées).
- Lignes FAIL : aucune.
- WARN principaux :
  - `matieres/famille/` : 2 phrases répétées.
  - `matieres/penal/` : 1 tiret cadratin/demi-cadratin dans le texte visible, 6 phrases répétées.
  - `matieres/entreprises/` : titre de 85 caractères (plus de 70), 1 tiret, 3 phrases répétées.
  - `mentions/` : 1 tiret.
  - site : pas de `robots.txt`, pas de `sitemap`.
- Les WARN listés ci-dessus concernent les pages de matières et mentions ; les 64 WARN complets sont dans `.logs/avocats-d05-build-audit.log`.

## Limites
- `shoot.mjs` n'a produit de captures que pour 3 pages sur 16 crawlées. Les 13 autres pages n'ont pas de captures ni de rapport.
- Les planches reprennent tous les d-* et m-* de chaque dossier (19 images chacune, données par `planche.py`). Le script affiche « ignoré 4 » et « ignoré 480 » : ce sont les valeurs de `--colonnes` et `--largeur`, lues comme fichiers, sans effet sur le résultat (4 colonnes de 480 px, soit 1920 px).
- Les FPS desktop sont mesurés sur rendu logiciel headless.
- Aucune source modifiée.
