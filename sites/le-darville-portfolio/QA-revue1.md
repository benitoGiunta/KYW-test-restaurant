# QA revue 1 : le-darville / portfolio (phase test, rôle captures)

Build : `scripts/build-site.mjs sites/le-darville-portfolio` exit 0 (7 pages, `dist/le-darville/portfolio/`).
Serveur local : `serve.mjs dist --port 4501`, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav` exit 0 ; `summary.json` indique 3 pages captées.
Audit : `audit.mjs` exit 0, 6 pages explorées, 0 FAIL, 3 WARN.

## Dossiers et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-darville/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue1/home/planche.png` |
| Carte (`/le-darville/portfolio/menu/`, type « item ») | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue1/le-darville-item/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue1/le-darville-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue1/404/planche.png` |

Chaque dossier contient 13 captures bureau (`d-*.png`), 6 mobiles (`m-*.png`), 7 à 8 survols (`h-*.png`) et `report.json`.
Les planches font 1920 × 5280 px (4 colonnes, 480 px de large), 19 vignettes chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, sérieux, 2 nœuds) |
| Éléments « à vérifier » axe (contraste) | 20 | 3 | 0 |
| LCP bureau | 68 ms (img) | 48 ms (p) | 28 ms (p) |
| LCP mobile (4x CPU, 4G lente) | 1336 ms (p.hero__accroche) | 1128 ms (p) | 216 ms (p) |
| CLS bureau | 0 | 0 | 0 |
| CLS mobile | 0 | 0.019 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés contenant du GL (bureau / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites (bureau) | 0 | 0 | 1 (« la page d'accueil », 128 × 20) |
| Hauteur de page bureau | 7710 px | 4667 px | 900 px |
| FPS défilement bureau / mobile (plancher headless) | 60 / 60 | 60 / 60 | 60 / 61 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non | non |
| Mouvement en mode réduit : texte masqué / animation | 0 / non | 0 / non | 0 / non |

Les FPS bureau proviennent d'un rendu logiciel headless : ils ne valent qu'un plancher.

## Audit (audit.mjs)

Lignes FAIL : aucune (0 FAIL).
Lignes WARN : 3.
- `/le-darville/portfolio/reservation/` : phrase répétée 2 fois, « 12:00 à 14:00, 19:00 à 21:00 ».
- site : pas de `robots.txt`.
- site : pas de `sitemap` (le log indique pourtant `sitemap-index.xml` créé au build ; à vérifier côté audit).

Le crawl de captures ne couvre que 3 types de pages ; l'audit en a parcouru 6.
