# QA revue 2 : le-darville, variante legacy (faits, sans analyse de design)

Build : `sites/le-darville-legacy` → `dist/le-darville/legacy/` (9 pages, exit 0, journal `.logs/le-darville-legacy-revue2-build.log`).
Serveur de test : `dist` sur http://127.0.0.1:4503/ (arrêté après les mesures).

## Captures et planches

Dossier de captures : `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue2/`

Le crawl a trouvé 8 pages, mais `shoot.mjs --crawl --nav` n'a capturé que 3 dossiers (3 pages shot). Les pages `cheque-cadeau`, `menus-et-carte`, `photos`, `reservation`, `seminaires`, `traiteur-noel` et `chambres-barabas` n'ont pas de dossier de captures dans cette passe.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-darville/legacy/`) | `.shots-le-darville-legacy-revue2/home/` | `.shots-le-darville-legacy-revue2/home/planche.png` |
| Menus et carte (`/le-darville/legacy/menus-et-carte/`) | `.shots-le-darville-legacy-revue2/le-darville-item/` | `.shots-le-darville-legacy-revue2/le-darville-item/planche.png` |
| 404 | `.shots-le-darville-legacy-revue2/404/` | `.shots-le-darville-legacy-revue2/404/planche.png` |

Chaque planche fait 1920 x 5280 px et réunit 19 images. `scripts/planche.py` ignore les options `--colonnes` et `--largeur` (il les lit comme des noms de fichiers) : les planches sont sorties avec les réglages par défaut.

## Mesures (report.json)

| Mesure | Accueil | Menus et carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 : `color-contrast` x2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| LCP desktop (ms) | 456 | 348 | 28 |
| CLS desktop | 0,001 | 0,003 | 0 |
| LCP mobile (ms) | 1080 | 692 | 204 |
| CLS mobile | 0,001 | 0,016 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites (desktop) | 8 | 8 | 1 |
| Cibles tactiles petites (mobile) | 0 | 0 | 1 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus visible absent / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| FPS de défilement desktop / mobile | 61 / 60 | voir report.json | 60 / 60 |

Remarques :
- Accueil, cibles petites desktop : 081 46 23 65 (281 x 22), info@ledarville.be (281 x 22), Menus et carte (97 x 22), Noël Nouvel An (100 x 22), Photos (46 x 22), Séminaires (72 x 22), Nos chambres (92 x 22), Chèque cadeau (102 x 22).
- Le rapport indique `skipLinkFirst: false` alors que la liste des arrêts commence par « Aller au contenu » sur les trois pages.
- Le rapport indique `glOn: false` (pas de WebGL) et `idleMotion: false` sur l'accueil.
- Le rapport précise que les FPS desktop sont mesurés en rendu logiciel headless : une borne basse, pas une mesure matérielle.

## Audit (`audit.mjs`, journal `.logs/le-darville-legacy-revue2-audit.log`)

- Résumé : 8 pages crawlées, **0 FAIL, 83 WARN**.
- WARN par page : accueil 10, menus-et-carte 10, cheque-cadeau 10, reservation 10, seminaires 10, traiteur-noel 10, chambres-barabas 10, photos 11, plus 2 WARN au niveau du site.
- WARN récurrents relevés : polices `ttf/otf` livrées (à convertir en woff2) sur `/reservation/` ; police de 376 KB (sous-ensemble, variable) sur plusieurs pages.
- Page la plus lourde : `/le-darville/legacy/photos/`, environ 3170 KB (images 2786 KB).

## Journaux

- `.logs/le-darville-legacy-revue2-build.log`
- `.logs/le-darville-legacy-revue2-shoot.log`
- `.logs/le-darville-legacy-revue2-audit.log`
- `.logs/serve-legacy.log`
