# QA revue 1 : pizzeria-roma, variante legacy

Faits seulement (build, captures, audit). Aucun ajustement de design. Source : `dist/pizzeria-roma/legacy/`, servi sur `http://127.0.0.1:4503/pizzeria-roma/legacy/` (serveur arrêté après les captures).

## Build

- `scripts/q.sh pizzeria-roma-legacy-revue1-build` : exit 0, 8 pages construites, sans erreur. Journal : `.logs/pizzeria-roma-legacy-revue1-build.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizzeria-roma/legacy/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-legacy-revue1/home/planche.png` |
| Menu `/pizzeria-roma/legacy/menu/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-legacy-revue1/pizzeria-roma-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-legacy-revue1/pizzeria-roma-item/planche.png` |
| 404 (page absente) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-legacy-revue1/404/planche.png` |

Chaque planche : 19 images, 1920 x 5280 px (4 colonnes, 480 px de large).

## Chiffres par page (report.json)

| Mesure | Accueil | Menu | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 13 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 64 (img) / 1684 (img) | 44 (img) / 1216 (img) | 24 (p) / 228 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments GL cachés desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : arrêts de tabulation / blocage | 12 / non | 12 / non | 3 / non |
| Cibles de survol testées | 7 | 7 | 2 |

Remarques :
- Accueil : `skipLinkFirst` vaut `false` (le premier arrêt clavier n'est pas un lien d'évitement).
- Menu : même constat sur le lien d'évitement (`skipLinkFirst` = `false`).
- 404 : cible trop petite = « la page d'accueil » (128 x 20 px), en desktop comme en mobile.
- 404 : violation `color-contrast` sur `.kyw-footer__note` et un `span` : `#6b787d` sur `#fbfaf8`, ratio 4,36:1, minimum 4,5:1.
- Les notes du rapport précisent que les FPS desktop sont mesurés sur GPU logiciel (plancher), et que les vitales mobiles (4x CPU, 4G lente) sont les chiffres pertinents.

## Audit (`audit.mjs`)

- Journal : `.logs/pizzeria-roma-legacy-revue1-audit.log`.
- 7 pages explorées depuis `http://127.0.0.1:4503/pizzeria-roma/legacy/`.
- Page la plus lourde : `/pizzeria-roma/legacy/`, environ 265 Ko (html 4, JS 1 gz, CSS 5 gz, polices 51, images 205).
- Résultat : **0 FAIL, 24 WARN**.

## Lignes FAIL

Aucune.
