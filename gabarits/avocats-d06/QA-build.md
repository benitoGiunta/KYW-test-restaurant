# QA build : gabarits/avocats-d06

Build : `scripts/q.sh avocats-d06-build-build node scripts/build-site.mjs gabarits/avocats-d06` : exit 0, 23 pages construites (journal `.logs/avocats-d06-build-build.log`). `build_ok` : true.

Serveur local : `dist` sur le port 4510, PID 9161 (arrêté après les mesures). Journal `.logs/serve-avocats-d06.log`. Réponse HTTP 200 sur `/gabarits/avocats-d06/`.

Crawl : 22 pages découvertes depuis `http://127.0.0.1:4510/gabarits/avocats-d06/`. Captures faites pour 3 pages seulement (`--crawl --nav` : page d'accueil, une page de matière, la 404). Page la plus lourde du crawl : `/gabarits/avocats-d06/avocats/` (~218 Ko).

## Pages

### Accueil : `/gabarits/avocats-d06/`
- Captures : `.shots-avocats-d06-build/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-avocats-d06-build/home/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 0 violation (sérieuse : 0), 244 contrastes à vérifier manuellement
- CLS : bureau 0,001 ; mobile 0,026
- LCP : bureau 240 ms (h1) ; mobile 1536 ms (p)
- Débordement horizontal : non
- Éléments cachés : 0 (glHidden vide) ; cibles tactiles petites : 0
- Clavier : focus visible 0 non visible, 0 focus invisible, premier arrêt « Aller au contenu » ; skipLinkFirst : false ; pas de piège
- Survol sans changement : 1 ; contraste seul pour l'état : 1
- Mouvement réduit : non pris en compte (movingReduced false) ; mouvement à l'arrêt : non

### Matière : `/gabarits/avocats-d06/matieres/`
- Captures : `.shots-avocats-d06-build/gabarits-item/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-avocats-d06-build/gabarits-item/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 0 violation (sérieuse : 0), 87 contrastes à vérifier manuellement
- CLS : bureau 0 ; mobile 0
- LCP : bureau 152 ms (h1) ; mobile 904 ms (span.ligne__detail)
- Débordement horizontal : non
- Éléments cachés : 0 ; cibles tactiles petites : 0
- Clavier : 0 focus non visible, 0 focus invisible, premier arrêt « Aller au contenu » ; skipLinkFirst : false
- Survol sans changement : 2 ; contraste seul pour l'état : 0
- Mouvement réduit : non pris en compte ; mouvement à l'arrêt : non

### 404 : `/__shoot-missing-page-*` (réponse 404, page « Page introuvable »)
- Captures : `.shots-avocats-d06-build/404/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-avocats-d06-build/404/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds) sur `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 60 ms (p) ; mobile 300 ms (p)
- Débordement horizontal : non
- Éléments cachés : 0 ; cibles tactiles petites : 1 (« la page d'accueil », 128 x 20)
- Clavier : 0 focus non visible, 0 focus invisible ; arrêts : « la page d'accueil », « Réalisé par », puis sortie du document
- Survol sans changement : 2 ; contraste seul pour l'état : 0
- Mouvement réduit : non pris en compte ; mouvement à l'arrêt : non

## Audit (`scripts/q.sh avocats-d06-build-audit node .claude/skills/awwwards/scripts/audit.mjs http://127.0.0.1:4510/gabarits/avocats-d06/`)
- Résultat : 0 FAIL, 100 WARN (journal `.logs/avocats-d06-build-audit.log`, ligne 104)
- Détail des WARN non relevé dans ce rapport.

## Remarques d'exécution
- `scripts/planche.py` a ignoré les options `--colonnes 4 --largeur 480` (message « ignoré » dans les journaux `.logs/planche-avocats-d06-*.log`) ; les planches ont été produites avec les réglages par défaut.
- Journaux des étapes : `.logs/avocats-d06-build-*.log`, `.logs/planche-avocats-d06-*.log`, `.logs/serve-avocats-d06.log`.
