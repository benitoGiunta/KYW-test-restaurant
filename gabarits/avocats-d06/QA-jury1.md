# QA jury 1 — gabarits/avocats-d06

Faits seulement. Aucune source modifiée.

## Build

- Commande : `scripts/q.sh avocats-d06-jury1-build node scripts/build-site.mjs gabarits/avocats-d06`
- Résultat : exit 0, 23 pages construites, sortie dans `dist/gabarits/avocats-d06/`
- Journal : `.logs/avocats-d06-jury1-build.log`

## Captures et planches

Le tournage (`shoot.mjs --crawl --nav`) a produit 3 dossiers de page. L'audit a crawlé 22 pages.

| Dossier | URL | Planche | Captures |
|---|---|---|---|
| home | `/gabarits/avocats-d06/` | `.shots-avocats-d06-jury1/home/planche.png` | `.shots-avocats-d06-jury1/home/` |
| gabarits-item | `/gabarits/avocats-d06/matieres/` | `.shots-avocats-d06-jury1/gabarits-item/planche.png` | `.shots-avocats-d06-jury1/gabarits-item/` |
| 404 | `/__shoot-missing-page-…` | `.shots-avocats-d06-jury1/404/planche.png` | `.shots-avocats-d06-jury1/404/` |

Chaque planche fait 1920 × 5280 px, 19 images. `scripts/planche.py` a ignoré `--colonnes 4` et `--largeur 480` (message « ignoré 4 », « ignoré 480 »), donc ces options n'ont pas été appliquées.

Rapports détaillés : `.shots-avocats-d06-jury1/<dossier>/report.json`.

## Chiffres par page (report.json)

### home (`/gabarits/avocats-d06/`)

- Erreurs console : 0. Requêtes en échec : 0.
- axe : 0 violation. `contrastNeedsReview` : 244.
- CLS : desktop 0.001, mobile 0.
- LCP : desktop 204 ms (h1), mobile 1692 ms (p).
- Débordement horizontal : non (desktop et mobile).
- Éléments cachés : `glHidden` vide, `hiddenText` 0, `smallTargets` vide.
- Clavier : `stuck` false, `skipLinkFirst` false, `noVisibleFocus` vide, `invisibleFocus` vide.
- Survol : sans changement pour h-07 « Dossier HEGER ». Changement de couleur seul pour h-05 « Grégory de Fauconval… ». Suiveur de curseur : oui.
- Défilement mobile : 43 FPS, pire trame 100 ms.
- Chargement (load) : desktop 259 ms, mobile 2380 ms.

### gabarits-item (`/gabarits/avocats-d06/matieres/`)

- Erreurs console : 0. Requêtes en échec : 0.
- axe : 0 violation. `contrastNeedsReview` : 87.
- CLS : desktop 0, mobile 0.
- LCP : desktop 212 ms (h1), mobile 1196 ms (span.ligne__detail).
- Débordement horizontal : non (desktop et mobile).
- Éléments cachés : `glHidden` vide, `hiddenText` 0, `smallTargets` vide.
- Clavier : `stuck` false, `skipLinkFirst` false, `noVisibleFocus` vide, `invisibleFocus` vide.
- Survol : sans changement pour h-03 « Dossier HEGER » et h-04 « Matières ». Changement de couleur seul : aucun. Suiveur de curseur : oui.
- Défilement mobile : 36 FPS, pire trame 100 ms.
- Chargement (load) : desktop 234 ms, mobile 2424 ms.

### 404 (`/__shoot-missing-page-…`)

- Erreurs console : 0. Requêtes en échec : 0.
- axe : 1 violation sérieuse, `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, ratio 4,36:1 (4,5:1 requis).
- CLS : desktop 0, mobile 0.
- LCP : desktop 188 ms (p), mobile 304 ms (p).
- Débordement horizontal : non (desktop et mobile).
- Éléments cachés : `glHidden` vide, `hiddenText` 0. Cible petite : « la page d'accueil » 128 × 20 (desktop et mobile).
- Clavier : `stuck` false, `skipLinkFirst` false, `noVisibleFocus` vide, `invisibleFocus` vide. Parcours : « la page d'accueil », « Réalisé par », puis le focus quitte la page.
- Survol : sans changement pour h-01 « la page d'accueil » et h-02 « Réalisé par ».
- Chargement (load) : desktop 129 ms, mobile 476 ms.

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 57 WARN. Journal : `.logs/avocats-d06-jury1-audit.log`.
- 55 WARN « sentence repeated 2x » (phrase répétée deux fois dans une même page) :
  - `/gabarits/avocats-d06/` : 11
  - `matieres/penal/` : 6
  - `matieres/bail-voisinage/` : 6
  - `matieres/famille/` : 5
  - `matieres/assurances/` : 5
  - `memos/` : 4
  - `matieres/responsabilite-medicale/` : 4
  - `matieres/construction/` : 4
  - `matieres/circulation/` : 4
  - `matieres/entreprises/` : 3
  - `matieres/dommage-corporel/` : 3
- 2 WARN au niveau du site : « no robots.txt », « no sitemap ». Le fichier `robots.txt` et `sitemap-index.xml` existent dans `dist/gabarits/avocats-d06/`. L'audit a testé la racine du serveur local, pas le préfixe `/gabarits/avocats-d06/`.

## Serveur

- Démarré sur le port 4510 (`node .claude/skills/awwwards/scripts/serve.mjs dist --port 4510`), PID 13479, journal `.logs/serve-avocats-d06.log`.
- Arrêté : le processus n'existe plus.
- Les appels à `curl` ont été rejetés par un hook qui impose `scripts/q.sh`, qui ne sert qu'à l'attente initiale (réponse 200 obtenue).

## Non vérifié

- Le tournage n'a couvert que 3 pages sur 22 crawlées. Les 19 autres pages n'ont ni captures ni `report.json`.
- Les FPS desktop sont mesurés en headless sur GPU logiciel ; seuls les chiffres mobiles comptent d'après les notes de l'outil.
