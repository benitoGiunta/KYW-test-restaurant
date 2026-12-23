# QA build — gabarits/avocats-d09

Build : `scripts/q.sh avocats-d09-build-build node scripts/build-site.mjs gabarits/avocats-d09` : exit 0, 18 pages (journal `.logs/avocats-d09-build-build.log`). Sortie `dist/gabarits/avocats-d09/`.
Serveur local : `serve.mjs dist --port 4516`, HTTP 200 sur `/gabarits/avocats-d09/`. Arrêté après les captures.
Captures : `.shots-avocats-d09-build/`. Journal shoot : `.logs/avocats-d09-build-shoot.log`. Journal audit : `.logs/avocats-d09-build-audit.log`.

## Pages

### 1. Accueil — `/gabarits/avocats-d09/`
- Captures : `.shots-avocats-d09-build/home/` (d-*, m-*, k-*, h-*, r-*, report.json)
- Planche : `.shots-avocats-d09-build/home/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe (serious) : 2 violations.
  - `color-contrast` : 2 nœuds, `.sans-photo[aria-hidden]` (#5b6462 sur #12464f, 1,7:1, requis 4,5:1).
  - `label-content-name-mismatch` : 1 nœud, `.marque`.
  - À vérifier (contrastNeedsReview) : 6.
- CLS : 0 (desktop et mobile).
- LCP desktop : 136 ms (`h2.porte__titre`). LCP mobile : 1100 ms (`h2.porte__titre`).
- Débordement horizontal : non (desktop et mobile). Éléments en débordement : 0.
- Éléments cachés (GL) : 0. Texte masqué sous reduced motion : 33 caractères, mouvement : non.
- Petites cibles : desktop 0, mobile 0.
- Clavier : 12 arrêts, aucun focus invisible, aucun focus bloqué. Lien d'évitement en premier : non (le premier arrêt est « Aller au contenu »).
- Défilement : 60 fps desktop, 60 fps mobile (pire trame 17 ms).

### 2. Page gabarit — `/gabarits/avocats-d09/particuliers/`
- Captures : `.shots-avocats-d09-build/gabarits-item/`
- Planche : `.shots-avocats-d09-build/gabarits-item/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe (serious) : 1 violation, `label-content-name-mismatch` sur `.marque` (1 nœud). À vérifier : 1.
- CLS : 0 (desktop et mobile).
- LCP desktop : 92 ms (`h1.t-xl`). LCP mobile : 1120 ms (`h1.t-xl`).
- Débordement horizontal : non. Éléments en débordement : 0.
- Éléments cachés (GL) : 0. Texte masqué sous reduced motion : 0, mouvement : non.
- Petites cibles : desktop 0. Mobile 1 : « L’autre porte : entreprise », 218 x 22 px.
- Clavier : 12 arrêts, aucun focus invisible, aucun focus bloqué.
- Défilement : 60 fps desktop, mobile 55 fps (pire trame 83 ms).

### 3. Page 404 — `/__shoot-missing-page-…` (page introuvable)
- Captures : `.shots-avocats-d09-build/404/`
- Planche : `.shots-avocats-d09-build/404/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe (serious) : 1 violation, `color-contrast` : 2 nœuds, `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, requis 4,5:1). À vérifier : 0.
- CLS : 0 (desktop et mobile).
- LCP desktop : 120 ms (`p`). LCP mobile : 260 ms (`p`).
- Débordement horizontal : non.
- Petites cibles : desktop 1, mobile 1 : « la page d'accueil », 128 x 20 px.
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par »), puis le focus quitte la page (`body`). Pas de focus invisible.
- Défilement : 60 fps desktop et mobile.

## Audit (`scripts/q.sh avocats-d09-build-audit`)
- 17 pages explorées depuis `http://127.0.0.1:4516/gabarits/avocats-d09/`.
- Page la plus lourde : `/gabarits/avocats-d09/`, ~182 Ko. HTML 7, JS 33 (gz), CSS 6 (gz), polices 75, images 61.
- Résultat : **0 FAIL, 65 WARN**.

## Notes d'outillage
- `scripts/planche.py` ignore `--colonnes` et `--largeur` : ces options sont lues comme des chemins d'image (« ignoré 4 », « ignoré 480 »). Les planches sont donc à 1920 px de large, sans réglage de colonnes. Les 3 planches ont été générées avec les mêmes 19 images (d-*, m-*).
- Les FPS desktop sont mesurés en headless sur GPU logiciel : valeur plancher seulement.
