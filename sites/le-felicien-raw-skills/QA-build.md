# QA build — le-felicien / raw-skills

Faits uniquement (pas d'analyse de design). Site construit par `scripts/build-site.mjs`, servi sur `http://127.0.0.1:4504/le-felicien/raw-skills/` (serveur arrêté ensuite).

## Build

- Statut : exit 0, 5 pages construites (`dist/le-felicien/raw-skills/`). Journal : `.logs/le-felicien-raw-skills-build-build.log`.

## Captures et planches

Dossiers de captures (`report.json` + `d-*` bureau, `m-*` mobile, `h-*` survol, `k-*` focus clavier, `r-*` réduit) et planches de contrôle :

| Page | Dossier | Planche |
|---|---|---|
| Accueil `/le-felicien/raw-skills/` | `.shots-le-felicien-raw-skills-build/home/` | `.shots-le-felicien-raw-skills-build/home/planche.png` |
| Carte `/le-felicien/raw-skills/carte/` | `.shots-le-felicien-raw-skills-build/le-felicien-item/` | `.shots-le-felicien-raw-skills-build/le-felicien-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `.shots-le-felicien-raw-skills-build/404/` | `.shots-le-felicien-raw-skills-build/404/planche.png` |

Journal shoot : `.logs/le-felicien-raw-skills-build-shoot.log` (« 3 pages shot », crawl : 4 pages).
Planches : 1920 × 5280 px, 19 images chacune.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Axe : contrastes à revoir | 49 | 116 | 0 |
| LCP mobile (ms) | 832 (`header.entete`) | 1656 (`img`) | 256 (`p`) |
| LCP bureau (ms) | 128 (`img.scene__photo`) | 128 (`img`) | 40 (`p`) |
| CLS mobile / bureau | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal mobile | non | non | non |
| Débordement horizontal bureau | **oui** (1 élément : `img`) | non | non |
| Éléments hors cadre mobile / bureau | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites mobile / bureau | 0 / 0 | 0 / 0 | 1 / 1 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |

Notes clavier : sur l'accueil, l'ordre de tabulation commence par « Aller au contenu » (lien d'évitement) ; la liste des arrêts figure dans `home/report.json` (`keyboard.stops`). Sur la 404, le dernier arrêt est « la page d'accueil » puis le focus quitte la page (« body: focus left the page »).

## Audit (`scripts/audit`)

- Journal : `.logs/le-felicien-raw-skills-build-audit.log`.
- Résultat : **0 FAIL, 10 WARN** (décompte du journal : 11 lignes contenant « WARN », dont la ligne de synthèse).
- Lignes FAIL : aucune.
- Poids page la plus lourde : `/le-felicien/raw-skills/`, ~441 KB ; HTML 5, JS 1 (gz), CSS 3 (gz), polices 40, images 391.
- 4 pages explorées par le crawl.

## Consignes de l'agent

- Aucun fichier source modifié, aucun commit.
- Planches produites avec `scripts/planche.py` ; le parseur a signalé « ignoré » pour les valeurs `4` et `480` de `--colonnes`/`--largeur` (résultat produit malgré tout, largeur 1920 = 4 × 480).
