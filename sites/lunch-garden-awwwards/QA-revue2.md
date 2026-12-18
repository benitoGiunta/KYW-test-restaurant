# QA revue 2 : lunch-garden / awwwards

Faits seulement (build, captures, audit). Serveur local `dist/` sur le port 4502, chemin `/lunch-garden/awwwards/`.

## Étapes

- Build : `sites/lunch-garden-awwwards`, exit 0, journal `.logs/lunch-garden-awwwards-revue2-build.log`. 5 pages construites.
- Captures (`shoot.mjs --crawl --nav`) : 3 dossiers produits (404, home, lunch-garden-item). Les pages `histoire/` et `reservation/` (relevées par l'audit) n'ont pas de dossier de captures.
- Audit (`audit.mjs`) : 4 pages explorées, 0 FAIL, 6 WARN.

## Pages

### home (`/lunch-garden/awwwards/`)

- Captures : `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-revue2/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-revue2/home/planche.png`
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation. 38 contrastes à vérifier manuellement (`contrastNeedsReview`).
- CLS : desktop 0,001 ; mobile 0,001.
- LCP : desktop 60 ms (élément `img`) ; mobile 852 ms (élément `p.hero__phrase`).
- FPS au défilement : desktop 60 ; mobile 60 (pire trame 17 ms).
- Débordement horizontal : aucun (desktop et mobile).
- Hauteur : desktop 8081 px ; mobile 6777 px.
- Éléments cachés : 0 texte masqué. Cibles tactiles petites : 0 (desktop et mobile).
- Clavier : 12 arrêts de tabulation. Hover : captures de survol `h-01` à `h-07` présentes (nombre de cibles non extrait du rapport).
- Mouvement réduit : pas de texte masqué, animation arrêtée.

### 404 (`/__shoot-missing-page-…`)

- Captures : `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-revue2/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-revue2/404/planche.png`
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 1 violation, `color-contrast` (sérieuse), 2 nœuds : `.kyw-footer__note` et un `span`, couleur `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (exigé 4,5:1).
- CLS : desktop 0 ; mobile 0.
- LCP : desktop 36 ms ; mobile 216 ms (élément `p`).
- FPS : desktop 60 ; mobile 61.
- Débordement horizontal : aucun.
- Cibles tactiles petites : 1 (desktop), 1 (mobile). Détail non extrait.
- Clavier : 3 arrêts de tabulation.
- Hover : 2 cibles, aucun changement au survol.

### lunch-garden-item (`/lunch-garden/awwwards/carte/`)

- Captures : `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-revue2/lunch-garden-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-lunch-garden-awwwards-revue2/lunch-garden-item/planche.png`
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation. 36 contrastes à vérifier manuellement.
- CLS : desktop 0,263 ; mobile 0,095.
- LCP : desktop 456 ms (élément `p.entree__texte`) ; mobile 2236 ms (élément `p.entree__texte`).
- FPS au défilement : desktop 60 ; mobile 60.
- Débordement horizontal : aucun.
- Hauteur : desktop 6970 px ; mobile 7409 px.
- Cibles tactiles petites : 0.
- Clavier : 12 arrêts de tabulation.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 6
  - Phrase répétée 2 fois : « 8 h 30 21 h 30 » sur `/`, `/carte/`, `/histoire/`, `/reservation/` (4 WARN).
  - Pas de `robots.txt` (site).
  - Pas de `sitemap` (site). Le build a pourtant écrit `sitemap-index.xml` dans `dist/` (journal de build).
- Poids de la page la plus lourde : `/lunch-garden/awwwards/`, environ 391 Ko (HTML 5, JS 61 gz, CSS 6 gz, polices 37, images 282).

## Fichiers et journaux

- Journaux : `.logs/lunch-garden-awwwards-revue2-*.log`
- Journal du serveur : `.logs/serve-awwwards.log`
- Captures : `.shots-lunch-garden-awwwards-revue2/`

## Remarques d'outillage

- `scripts/planche.py` a produit les planches (largeur 1920 px = 4 colonnes de 480 px), mais émet deux avertissements `ignoré 4` et `ignoré 480` : les valeurs de `--colonnes` et `--largeur` sont traitées comme des fichiers images. Sans effet sur le résultat.
- Le serveur lancé en arrière-plan dans un appel Bash s'arrêtait à la fin de l'appel. Il a été relancé avec `setsid nohup` et reste actif pendant les captures.
