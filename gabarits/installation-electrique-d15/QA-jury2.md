# QA jury 2 : installation-electrique-d15

Build : `scripts/build-site.mjs gabarits/installation-electrique-d15` exit 0, 23 pages, sitemap créé dans `gabarits/installation-electrique-d15/dist`.
Serveur : `dist` sur `http://127.0.0.1:4528/gabarits/installation-electrique-d15/`, répond HTTP 200. Arrêté après les mesures.

## Captures et planches

Dossier : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d15-jury2/`

| Page | Dossier captures | Planche |
|---|---|---|
| home (`/gabarits/installation-electrique-d15/`) | `.shots-installation-electrique-d15-jury2/home/` | `.shots-installation-electrique-d15-jury2/home/planche.png` |
| gabarits-item (`/neuf-extension/`) | `.shots-installation-electrique-d15-jury2/gabarits-item/` | `.shots-installation-electrique-d15-jury2/gabarits-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `.shots-installation-electrique-d15-jury2/404/` | `.shots-installation-electrique-d15-jury2/404/planche.png` |

Remarques : `shoot.mjs --crawl` n'a capturé que 3 pages (home, neuf-extension, 404). `audit.mjs` a crawlé 22 pages. Les planches ont 19 images chacune (1920 × 5280). Les options `--colonnes 4 --largeur 480` ont été ignorées par `scripts/planche.py` (traitées comme des fichiers, « ignoré 4 », « ignoré 480 »).

## Chiffres par page (report.json)

| Mesure | home | gabarits-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| Needs review axe (contraste) | 9 | 8 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 228 | 332 | 72 |
| LCP mobile (ms) | 1692 | 1064 | 372 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 8 | 0 / 8 | 0 / 1 |
| Éléments WebGL cachés | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 56 | 60 / 58 | 60 / 61 |
| Texte caché (réduit) | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| Hover sans changement | 1 | 2 | 2 |

Détail clavier : sur la 404, le focus sort de la page après « Réalisé par » (« body: focus left the page »).

Détail axe 404 : `color-contrast` sur `.kyw-footer__note` et un `span` : `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Note du rapport : les FPS desktop sont mesurés en rendu logiciel headless, donc un plancher.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2
  - site : pas de `robots.txt`
  - site : pas de `sitemap` (le rapport du build indique pourtant un `sitemap-index.xml` créé dans `gabarits/installation-electrique-d15/dist`)
- Poids le plus lourd : `/gabarits/installation-electrique-d15/realisations/`, ~1810 Ko (images 1720 Ko).

## Fichiers non modifiés

Aucune source modifiée. Fichiers produits : ce `QA-jury2.md`, les captures et planches sous `.shots-installation-electrique-d15-jury2/`, les journaux sous `.logs/`.
