# QA revue 1 : brasserie-126-raw-skills

Faits extraits des report.json (captures, audit). Aucune analyse de design.

## Build

- `scripts/build-site.mjs sites/brasserie-126-raw-skills` : exit 0, 5 pages construites, sortie dans `dist/brasserie-126/raw-skills/`.
- Journal : `.logs/brasserie-126-raw-skills-revue1-build.log`

## Serveur

- `serve.mjs dist --port 4504`, racine `http://127.0.0.1:4504/brasserie-126/raw-skills/` (HTTP 200). Arrêté après les mesures.

## Captures

- Dossier racine : `/home/user/KYW-test-restaurant/.shots-brasserie-126-raw-skills-revue1/` (résumé : `summary.json`)
- Pages shootées : 3 (home, brasserie-126-item, 404). Le crawl de l'audit en compte 4.

| Page | Dossier de captures | Planche |
|---|---|---|
| home | `.shots-brasserie-126-raw-skills-revue1/home/` (40 fichiers) | `.shots-brasserie-126-raw-skills-revue1/home/planche.png` |
| brasserie-126-item (/maison/) | `.shots-brasserie-126-raw-skills-revue1/brasserie-126-item/` (40 fichiers) | `.shots-brasserie-126-raw-skills-revue1/brasserie-126-item/planche.png` |
| 404 | `.shots-brasserie-126-raw-skills-revue1/404/` (28 fichiers) | `.shots-brasserie-126-raw-skills-revue1/404/planche.png` |

Les planches font 1920 × 5280 px et contiennent 19 images chacune. Les options `--colonnes 4 --largeur 480` ne sont pas reconnues par `scripts/planche.py` : elles sont prises pour des fichiers (« ignoré ») et n'ont pas d'effet.

## Mesures par page

| Mesure | home | brasserie-126-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : contraste à revoir | 30 | 21 | 0 |
| LCP mobile (ms) | 856 | 712 | 232 |
| LCP desktop (ms) | 80 | 64 | 40 |
| CLS mobile | 0 | 0 | 0 |
| CLS desktop | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil », 128 × 20) |
| Focus clavier : skip link en premier | non | non | non |
| Focus clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier bloqué | non | non | non |
| Survol sans changement | 0 | 0 | 0 |
| FPS scroll desktop / mobile (headless) | 61 / 61 | 60 / 61 | 60 / 60 |
| Mouvement en réduit | non | non | non |
| Mouvement au repos | non | non | non |

Notes des rapports : les FPS desktop sont ceux d'un GPU logiciel headless (plancher, pas une mesure matérielle). Les mesures mobiles se font avec ralentissement CPU ×4 et slow 4G.

## Audit (audit.mjs)

Sortie : 0 FAIL, 3 WARN. 4 pages crawlées. Poids de la page la plus lourde : ~83 KB (HTML 4, JS 1 gz, CSS 7 gz, fonts 22, images 49).

WARN :
- `/brasserie-126/raw-skills/infos/` : 11 tirets em/en dans le texte visible.
- site : pas de `robots.txt`.
- site : pas de `sitemap`.

Journal : `.logs/brasserie-126-raw-skills-revue1-audit.log`

## Lignes FAIL

Aucune.
