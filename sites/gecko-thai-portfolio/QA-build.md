# QA build : gecko-thai / portfolio (phase test)

Build : `scripts/build-site.mjs sites/gecko-thai-portfolio`, exit 0, 6 pages, sitemap créé dans `sites/gecko-thai-portfolio/dist`.
Serveur local : `dist/` servi sur `http://127.0.0.1:4501/gecko-thai/portfolio/` (arrêté après les captures).
Captures : `shoot.mjs --crawl --nav`, 3 pages (`home`, `gecko-thai-item` = `/carte/`, `404`). Audit : `audit.mjs`, 5 pages crawlées.

## Pages et planches

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| home | `/gecko-thai/portfolio/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-build/home/planche.png` |
| gecko-thai-item | `/gecko-thai/portfolio/carte/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-build/gecko-thai-item/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-build/gecko-thai-item/planche.png` |
| 404 | `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-gecko-thai-portfolio-build/404/planche.png` |

Planches : 19 images chacune (`d-*` et `m-*`), largeur 1920 px, 3 colonnes. Les options `--colonnes` et `--largeur` de `scripts/planche.py` ne sont pas reconnues (leurs valeurs sont lues comme des fichiers), donc les valeurs par défaut ont été utilisées.

## Chiffres (report.json)

| Mesure | home | gecko-thai-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 1 (color-contrast, serious, 4 nœuds) | 1 (color-contrast, serious, 4 nœuds) | 0 |
| Axe : contrastNeedsReview | 45 | 6 | 0 |
| CLS desktop | 0,02 | 0 | 0 |
| LCP desktop (ms) | 64 (élément `span.loader__name`) | 56 (élément `span.loader__name`) | 28 |
| CLS mobile | 0 | 0 | 0 |
| LCP mobile (ms) | 996 (élément `p.hero__baseline`) | 996 (élément `p.lead`) | 208 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | n.d. |
| Offenders desktop / mobile | 0 / 0 | 0 / 0 | n.d. |
| Petites cibles desktop / mobile | 0 / 0 | 0 / 0 | n.d. |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : blocage (stuck) | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : lien d'évitement en premier | non | non | non |
| Scroll mobile FPS (pire trame ms) | 60 (17) | 60 (17) | n.d. |
| loaderMs mobile | 4122 | 4052 | n.d. |

Notes : les FPS desktop sont mesurés en headless (GPU logiciel), à traiter comme un plancher. Le mobile est à 4x de ralentissement CPU en 4G lente. Le LCP desktop est mesuré sur le loader.

Clavier, premiers arrêts de la page home : « Aller au contenu », « GECKO THAI KITCHEN », « LA CARTE », « LA MAISON », « À EMPORTER », « COMMANDER » (×2), etc.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 10
  - `/gecko-thai/portfolio/` : titre de 75 caractères (limite 70).
  - `/gecko-thai/portfolio/` : phrase répétée 2 fois (tarifs de la carte).
  - `/gecko-thai/portfolio/` : phrase répétée 2 fois (tarifs de la carte).
  - `/gecko-thai/portfolio/carte/` : 3 tirets cadratins ou demi-cadratins dans le texte visible.
  - `/gecko-thai/portfolio/carte/` : phrase répétée 3 fois.
  - `/gecko-thai/portfolio/carte/` : phrase répétée 3 fois.
  - `/gecko-thai/portfolio/carte/` : phrase répétée 15 fois.
  - `/gecko-thai/portfolio/carte/` : phrase répétée 16 fois.
  - site : pas de robots.txt.
  - site : pas de sitemap.
- Poids de la page la plus lourde : ~691 KB ; HTML 7, JS 61 (gz), CSS 6 (gz), polices 88, images 528 (unités telles qu'affichées par l'audit).

Journal de l'audit : `/home/user/KYW-test-restaurant/.logs/gecko-thai-portfolio-build-audit.log`.

Aucun fichier source modifié, aucun commit.
