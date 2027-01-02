# QA revue 3 : la-cittadella, variante raw-skills

Faits mesurés par le pipeline (build, captures, audit). Aucune analyse de design.

## Build

- `scripts/build-site.mjs sites/la-cittadella-raw-skills` : exit 0, 5 pages construites, sitemap-index.xml créé.
- Sortie : `dist/la-cittadella/raw-skills/`.

## Captures et planches

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | http://127.0.0.1:4504/la-cittadella/raw-skills/ | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue3/home/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue3/home/planche.png` |
| Carte (fiche item) | http://127.0.0.1:4504/la-cittadella/raw-skills/carte/ | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue3/la-cittadella-item/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue3/la-cittadella-item/planche.png` |
| 404 | http://127.0.0.1:4504/__shoot-missing-page-… | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue3/404/` (28 fichiers) | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue3/404/planche.png` |

Planches : 19 vignettes chacune, 1920 px de large. Les options `--colonnes` et `--largeur` n'ont pas été lues par `planche.py` (messages « ignoré 4 » et « ignoré 480 » dans les journaux) ; la largeur obtenue reste 4 × 480 px.

Rapports : `<dossier>/report.json` ; résumé : `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue3/summary.json`.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 1 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 règle : color-contrast, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe needs-review (contrastes) | 12 | 36 | 0 |
| LCP desktop (ms) | 160 | 88 | 44 |
| LCP mobile (ms) | 1008 | 968 | 252 |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| Éléments cachés (texte masqué sous reduced-motion) | 0 | 0 | 0 |
| Cibles tactiles petites | 1 (« 081 51 27 04 », 98×20) | 0 | 1 (« la page d'accueil », 128×20) |
| Focus clavier invisible | 0 | 1 (`input` « INPUT ») | 0 |
| Focus sans indicateur visible | 0 | 0 | 0 |
| Piège clavier | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Hover sans changement visible | 1 | 0 | 2 |
| Hover couleur seule | 0 | 3 (« Crée ta pizza 1 », « 081 51 27 04 », « Tous les horaires ») | 0 |
| Animation idle | non | non | non |
| FPS de défilement desktop / mobile | 60 / 61 | 58 / 60 | 61 / 60 |

Erreur console de l'accueil : `pageerror` « Transition was aborted because of invalid state. ViewTransition opt-in disabled » (desktop).

Notes de mesure du rapport : les FPS desktop tournent sur GPU logiciel headless (plancher, pas une mesure matérielle) ; le mobile tourne à 4x de ralentissement CPU, slow 4G.

## Audit (`audit.mjs`)

- Journal : `/home/user/KYW-test-restaurant/.logs/la-cittadella-raw-skills-revue3-audit.log`
- Résultat : **0 FAIL, 2 WARN**
  - WARN site : no robots.txt
  - WARN site : no sitemap
- 4 pages explorées ; page la plus lourde : ~188 KB.

## Lignes FAIL

Aucune.

## Nombre de WARN

2 (audit), tous deux au niveau du site.
