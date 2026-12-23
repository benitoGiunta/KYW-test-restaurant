# QA build : gabarits/avocats-d01

Source : `gabarits/avocats-d01/` (aucune source modifiée).
Build : `scripts/q.sh avocats-d01-build-build` → exit 0, 66 pages, journal `.logs/avocats-d01-build-build.log`. Sortie `gabarits/avocats-d01/dist/`, copiée dans `dist/gabarits/avocats-d01/`.
Serveur : `serve.mjs dist --port 4500`, PID 15814, arrêté après les captures (port fermé vérifié).
Captures : `.shots-avocats-d01-build/` (`summary.json` à la racine). Journal shoot : `.logs/avocats-d01-build-shoot.log`.
Audit : `.logs/avocats-d01-build-audit.log`, sur 40 pages crawlées depuis `http://127.0.0.1:4500/gabarits/avocats-d01/`.

## Pages

### Accueil : `/gabarits/avocats-d01/`
- Captures : `.shots-avocats-d01-build/home/` (report.json ; d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-avocats-d01-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 0 violation (serious 0) ; 81 contrastes à vérifier manuellement (`contrastNeedsReview`)
- CLS : desktop 0, mobile 0
- LCP : desktop 256 ms (h1) ; mobile 944 ms (`span.dossier__onglet`)
- FPS scroll : desktop 60 (pire frame 33 ms) ; mobile 60 (pire frame 33 ms)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : `reduced.hiddenText` 0 ; `glHidden` vide
- Cibles tactiles petites (desktop) : 8 liens « BV 13 à BV 20 », 170 à 186 × 14 à 15 px
- Clavier : 0 focus invisible, 0 focus sans indicateur, pas bloqué, pas de lien d'évitement en premier (`skipLinkFirst` false)
- Survol : 7 cibles ; `noHoverChange` : 1 (h-07, « Heger Association ») ; `colorOnly` : 0
- Hauteur : desktop 5744 px, mobile 9461 px

### Matières : `/gabarits/avocats-d01/matieres/`
- Captures : `.shots-avocats-d01-build/gabarits-item/` (report.json ; d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-avocats-d01-build/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 0 violation ; `contrastNeedsReview` 0
- CLS : desktop 0, mobile 0
- LCP : desktop 216 ms (h1) ; mobile 1036 ms (h1)
- FPS scroll : desktop 59 (pire frame 67 ms) ; mobile 60 (pire frame 17 ms)
- Débordement horizontal : non
- Éléments cachés : `reduced.hiddenText` 0 ; `glHidden` vide ; cibles petites : aucune
- Clavier : 0 focus invisible, 0 focus sans indicateur, pas bloqué, `skipLinkFirst` false (premier arrêt « Aller au contenu »)
- Survol : 7 cibles ; `noHoverChange` : 2 (h-02 « Heger Association », h-03 « Matières ») ; `colorOnly` : 1 (h-04, « +32 81 23 08 13 », changement de couleur de bordure seule) ; curseur suiveur : oui
- Hauteur : desktop 2577 px, mobile 3913 px

### Page 404 : `/__shoot-missing-page-*` (sonde de capture)
- Captures : `.shots-avocats-d01-build/404/` (report.json ; d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-avocats-d01-build/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 2 violations `color-contrast` (serious 1) sur `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis
- CLS : desktop 0, mobile 0
- LCP : desktop 84 ms (p) ; mobile 276 ms (p)
- FPS scroll : desktop 60 ; mobile 60
- Débordement horizontal : non
- Éléments cachés : `reduced.hiddenText` 0 ; cibles petites : 1 (« la page d'accueil », 128 × 20 px)
- Clavier : 0 focus invisible, 0 focus sans indicateur, pas bloqué, `skipLinkFirst` false
- Survol : 2 cibles, `noHoverChange` : 2 (h-01, h-02) ; `colorOnly` : 0

## Audit (`audit.mjs`)
- Résultat : 0 FAIL, 103 WARN (`.logs/avocats-d01-build-audit.log`)
- WARN visibles dans le journal : titres de pages trop longs (plus de 70 caractères), par exemple les mémos `co-…` (jusqu'à 149 caractères), `bv-…`, `fa-…`
- WARN site : « no robots.txt », « no sitemap »
- Poids de la page la plus lourde (`/gabarits/avocats-d01/`) : environ 190 Ko ; HTML 16, JS 6 (gz), CSS 6 (gz), polices 79, images 83

## Remarques
- `scripts/planche.py` ignore les options `--colonnes 4 --largeur 480` (journal : « ignoré 4 », « ignoré 480 ») ; les planches ont été générées à 1920 px de large, 19 images chacune.
- Le journal d'audit contient 103 lignes WARN ; le détail par catégorie n'a pas été compté ligne à ligne au-delà des exemples ci-dessus.
