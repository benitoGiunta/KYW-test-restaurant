# QA revue 1 : toque-chez-vous, variante portfolio

Build : `scripts/q.sh toque-chez-vous-portfolio-revue1-build` (exit 0, 8 pages, dist/toque-chez-vous/portfolio/).
Serveur local : port 4501, arrêté après les captures.
Captures : `--crawl --nav` ; **3 pages seulement ont été capturées** (home, menus, 404). Les pages agenda, chef, devis, menus (hors item), salle et toque-box ne sont pas capturées par ce passage.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/toque-chez-vous/portfolio/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-revue1/home/planche.png` |
| Menus `/menus/` (dossier `toque-chez-vous-item`) | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-revue1/toque-chez-vous-item/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-revue1/toque-chez-vous-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-revue1/404/planche.png` |

Les planches sont en 1920 px de large (4 colonnes de 480 px). Le script `planche.py` affiche « ignoré 4 » et « ignoré 480 » : les valeurs des options sont lues comme des images. Ce n'est pas une erreur de sortie.

## Chiffres (report.json)

| Mesure | Accueil | Menus | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| Axe contrastNeedsReview | 2 | 2 | 2 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 156 / 984 | 60 / 2516 | 36 / 228 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments WebGL cachés | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : pièges (stuck) | 0 | 0 | 0 |
| Clavier : focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |

Détail des violations axe :
- 404 : `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, texte #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
- Accueil : `contrastNeedsReview` sur les mêmes couleurs (#6b787d sur #fbfaf8, 4,36:1), non compté comme violation.

Notes du rapport : le FPS desktop est mesuré en headless sur GPU logiciel (plancher, non représentatif). Le mobile est mesuré avec ralentissement CPU x4 et 4G lente.

## Audit (`audit.mjs`, 7 pages explorées)

- **0 FAIL, 3 WARN.**
- WARN `/menus/` : phrase répétée 5 fois, « Fusion : 3 services, Prestige : 4 services ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. Le journal de build indique pourtant la création de `sitemap-index.xml` dans `dist/`.
- Page la plus lourde : `/chef/`, environ 849 Ko (HTML 4, JS 60 gz, CSS 6 gz, polices 56, images 723).
