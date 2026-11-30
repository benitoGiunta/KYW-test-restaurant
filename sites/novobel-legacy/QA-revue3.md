# QA revue 3 : novobel / legacy (captures, faits)

Build : `sites/novobel-legacy` → `dist/novobel/legacy/` (exit 0, 6 pages construites).
Serveur de test : `http://127.0.0.1:4503/novobel/legacy/` (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/novobel/legacy/` | `/home/user/KYW-test-restaurant/.shots-novobel-legacy-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-novobel-legacy-revue3/home/planche.png` |
| Détail service `/novobel/legacy/services/` | `/home/user/KYW-test-restaurant/.shots-novobel-legacy-revue3/novobel-item/` | `/home/user/KYW-test-restaurant/.shots-novobel-legacy-revue3/novobel-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-novobel-legacy-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-novobel-legacy-revue3/404/planche.png` |

Index : `/home/user/KYW-test-restaurant/.shots-novobel-legacy-revue3/summary.json`.
Note : `scripts/planche.py` n'a pas lu les options `--colonnes 4 --largeur 480` (lues comme fichiers, « ignoré »). Les planches sont sorties en réglage par défaut (1920 px de large, 19 images chacune).

## Chiffres des report.json

| Mesure | Accueil | Services | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0) | 0 (serious 0) | 1 : `color-contrast`, impact serious, 2 nœuds (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe « needs review » | 5 | 5 | 0 |
| CLS desktop | 0,001 | 0,017 | 0 |
| CLS mobile (throttled) | 0,03 | 0,057 | 0 |
| LCP desktop (ms) | 652 | 496 | 52 |
| LCP mobile (ms) | 936 | 1884 | 236 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil 128x20 ») |
| Éléments WebGL masqués | 0 | 0 | 0 |
| Focus clavier : arrêts (stops) | 12 | 11 | 3 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué (stuck) | false | true | false |
| Texte masqué (reduced) | 0 | 0 | 0 |
| Cibles de survol testées | 7 | 7 | 2 |

Remarque : les FPS desktop sont mesurés sur GPU logiciel headless (plancher, non représentatif). Le rapport signale le même point pour le mobile (CPU ralenti 4x).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN**.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
- WARN ×4 (`/`, `/services/`, `/projects/`, `/jobs/`) : police `ttf/otf` livrée (`ieVq2YZDLWuGJpnzaiwFXS9tYvBRzyFLlZg_f_Ncs2Za4Q.ttf`), format woff2 recommandé.

Audit : 4 pages crawlées ; page la plus lourde `/novobel/legacy/` (~675 Ko ; HTML 5, JS 1, CSS 6 gzip, polices 103, images 560).

## Points à noter (faits)
- Page 404 : une violation `color-contrast` (serious) et une cible tactile trop petite (« la page d'accueil 128x20 », desktop et mobile).
- Page service : `keyboard.stuck = true` dans le rapport (focus bloqué), à vérifier.
- Captures faites sur 3 dossiers (accueil, service, 404) ; le crawl de l'audit a relevé 4 pages (projets et emplois ne sont pas dans les dossiers de captures).
