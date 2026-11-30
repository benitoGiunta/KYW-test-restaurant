# QA revue 2 — oh-happy-food (portfolio)

Build : `sites/oh-happy-food-portfolio` → `dist/oh-happy-food/portfolio/` (exit 0, 7 pages).
Serveur local : `dist` sur 127.0.0.1:4501, arrêté après captures.
Captures : `.shots-oh-happy-food-portfolio-revue2/` (sous-dossiers `home/`, `oh-happy-food-item/`, `404/`, chacun avec `report.json` et `planche.png`).
Résumé global : `.shots-oh-happy-food-portfolio-revue2/summary.json`.

## Planches (contact sheets)

- `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-revue2/home/planche.png`
- `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-revue2/oh-happy-food-item/planche.png`
- `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-revue2/404/planche.png`

## Chiffres par page (report.json)

| Page | Erreurs console | Requêtes en échec | Axe (violations / serious) | CLS desk / mob | LCP desk / mob (ms) | Débordement X desk / mob | Éléments cachés | Cibles < 24 px desk / mob | Focus invisible / sans focus visible | Skip link en 1er | Arrêts clavier | FPS scroll desk / mob |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 / 0 (contrastNeedsReview : 42) | 0 / 0 | 104 / 2192 | non / non | 0 | 0 / 0 | 0 / 0 | non | 12 | 60 / 60 |
| oh-happy-food-item (`ateliers/`) | 0 | 0 | 0 / 0 (contrastNeedsReview : 55) | 0 / 0 | 204 / 1220 | non / non | 0 | 0 / 0 | 0 / 0 | non | 12 | 60 / 60 |
| 404 | 0 | 0 | 1 / 1 (color-contrast, 2 nœuds) | 0 / 0 | 36 / 232 | non / non | 0 | 1 / 1 (« la page d'accueil » 128x20) | 0 / 0 | non | 3 | 61 / 60 |

Autres indicateurs (summary.json) : hover sans changement (noHoverChange) home 1, oh-happy-food-item 1, 404 2 ; contraste perçu sans forme (colorOnly) home 1, oh-happy-food-item 5, 404 0 ; `movingReduced` false sur les 3 pages ; `heroSettledMs` home 3747, oh-happy-food-item 3753, 404 2155 ; texte caché en réduction de mouvement 0 partout.

Temps de chargement : loadMs desk home 151 ms, mob home 3035 ms ; loaderMs desk home 1988 ms, mob home 4881 ms.

## Audit (audit.mjs sur `http://127.0.0.1:4501/oh-happy-food/portfolio/`)

- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap » sur le site servi en local)
- Pages crawlées par l'audit : 6 (le shoot en a capturé 3 : home, ateliers, 404)
- Page la plus lourde : `/oh-happy-food/portfolio/`, ~2081 KB (html 20, JS 61 gz, CSS 6 gz, polices 89, images 1905)

## Notes

- Le shoot a capturé 3 pages sur 6 crawlées par l'audit ; les 3 autres ne sont pas capturées dans ce passage.
- Le 404 est capturé via une URL inexistante (`__shoot-missing-page-…`), c'est pour cela qu'il porte un LCP très bas.
- Pas d'analyse de design : faits uniquement. Aucun fichier source modifié, aucun commit.
