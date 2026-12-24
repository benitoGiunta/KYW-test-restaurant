# QA revue 1 — avocat-buy-legacy (faits)

Build : `scripts/q.sh avocat-buy-legacy-revue1-build` : exit 0, 10 pages construites.
Serveur local : `dist/` sur http://127.0.0.1:4503/ (arrêté après les mesures).
Captures : `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue1/`
Audit : `.logs/avocat-buy-legacy-revue1-audit.log`

Couverture : le crawl de l'audit trouve 9 pages ; la capture (shoot `--crawl --nav`) n'en a produit que 3 dossiers. Les 6 autres pages ne sont pas capturées dans cette passe.

## Pages capturées

### home — `/avocat-buy/legacy/`
- Captures : `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue1/home/` (13 desktop `d-*`, 6 mobile `m-*`, `h-*` hover, `k-*` focus, `r-*` reduced)
- Planche : `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue1/home/planche.png`
- Console : 0 erreur ; requêtes en échec : 0
- axe : 0 violation, 0 serious, 1 contrastNeedsReview
- LCP desktop 380 ms (img) ; CLS desktop 0,015
- LCP mobile 664 ms (img) ; CLS mobile 0,022 (throttled)
- Débordement horizontal : non (desktop et mobile)
- Cibles tactiles petites : 0 (desktop et mobile)
- Éléments hors-cadre (offenders) : 0 (desktop et mobile)
- FPS scroll : desktop 60 (pire frame 33 ms) ; mobile 60 (pire frame 17 ms). Desktop en rendu logiciel headless.
- Clavier : 12 arrêts de tabulation ; lien d'évitement en premier : non ; focus invisible : 0 ; focus non visible : 0 ; piège : non
- Survol : 0 cible couverte ; changement de couleur seul : au moins 2 cibles (h-01, h-02, téléphone et « Demander un rendez-vous ») ; sans changement visible : 0. Curseur suiveur : non (`hover.cursorFollower` false)
- Mouvement réduit : 0 texte caché, animation active : non
- WebGL : désactivé (glOn false)

### avocat-buy-item — `/avocat-buy/legacy/a-propos-de-nous/`
- Captures : `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue1/avocat-buy-item/` (13 `d-*`, 6 `m-*`, `h-*`, `k-*`, `r-*`)
- Planche : `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue1/avocat-buy-item/planche.png`
- Console : 0 erreur ; requêtes en échec : 0
- axe : 0 violation, 0 serious, 0 contrastNeedsReview
- LCP desktop 360 ms (img) ; CLS desktop 0,002
- LCP mobile 672 ms (p) ; CLS mobile 0,092 (throttled)
- Débordement horizontal : non ; cibles petites : 0 ; offenders : 0
- FPS scroll : desktop 61 ; mobile 61
- Clavier : 12 arrêts ; lien d'évitement en premier : non ; focus invisible : 0 ; focus non visible : 0 ; piège : non
- Survol : 7 cibles ; changement de couleur seul : 7 cibles sur 7 ; sans changement : 0 ; couvertes : 0
- Mouvement réduit : 0 texte caché, animation active : non

### 404 — `/__shoot-missing-page-*` (page 404 réelle)
- Captures : `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue1/404/` (13 `d-*`, 6 `m-*`, `h-*`, `k-*`, `r-*`)
- Planche : `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-revue1/404/planche.png`
- Console : 0 erreur ; requêtes en échec : 0
- axe : 1 règle en violation, `color-contrast` de gravité serious, 2 nœuds (`.kyw-footer__note` : #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) ; contrastNeedsReview : 0
- LCP desktop 32 ms (p) ; CLS desktop 0 ; LCP mobile 204 ms ; CLS mobile 0
- Débordement horizontal : non
- Cibles petites : 1 en desktop et en mobile (« la page d'accueil » 128×20 px)
- Survol : 2 cibles sans changement visible (« la page d'accueil », « Réalisé par ») ; changement de couleur seul : 0
- Clavier : 3 arrêts ; focus invisible : 0 ; focus non visible : 0

## Audit (`audit.mjs`)
- Pages crawlées : 9
- Poids le plus lourd : `/avocat-buy/legacy/`, environ 2216 Ko (HTML 3, JS 1 gz, CSS 5 gz, polices 1954, images 252)
- Lignes FAIL : 0
- Lignes WARN : 228

## Pièges constatés
- Le premier lancement de `shoot.mjs` a échoué (ERR_CONNECTION_REFUSED) : le serveur n'était pas encore démarré. Relancé après démarrage du serveur.
- La commande `curl -s -o` est refusée par le hook de sobriété (utiliser `scripts/q.sh`).
