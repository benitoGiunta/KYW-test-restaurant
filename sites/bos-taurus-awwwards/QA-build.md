# QA build : bos-taurus / awwwards

Build : `scripts/build-site.mjs sites/bos-taurus-awwwards` → exit 0, 5 pages construites, `dist/bos-taurus/awwwards/`.
Serveur de contrôle : `serve.mjs dist --port 4502` (arrêté après les captures).
Captures : `shoot.mjs http://127.0.0.1:4502/bos-taurus/awwwards/ --crawl --nav`, 3 dossiers de pages.
Audit : `audit.mjs`, 4 pages explorées, résultat 0 FAIL, 2 WARN.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bos-taurus/awwwards/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-build/home/planche.png` |
| Carte `/bos-taurus/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-build/bos-taurus-item/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-build/bos-taurus-item/planche.png` |
| Page introuvable (URL inexistante, test 404) | `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-build/404/planche.png` |

Les planches font 1920 × 5280 px, 19 vignettes chacune (4 colonnes, 480 px).
Résumé des captures : `/home/user/KYW-test-restaurant/.shots-bos-taurus-awwwards-build/summary.json`.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes) | 0 (7 contrastes « à vérifier ») | 0 (2 contrastes « à vérifier ») | 1 (`color-contrast`, gravité serious, 2 nœuds) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 76 (h1#titre) | 72 (h1) | 52 (p) |
| LCP mobile (ms) | 1380 (img) | 984 (h1) | 260 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) bureau | aucun | aucun | aucun |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS défilement bureau (pire trame ms) | 60 (17) | 60 (17) | 60 (17) |
| Chargement bureau (ms) | 113 | 97 | 36 |
| Mouvement réduit (texte caché / animé) | 0 / non | 0 / non | 0 / non |
| Clavier : arrêts de tabulation | 12 | 8 | 2 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué (stuck) | non | oui | non |

Détail des contrastes signalés :
- 404 : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 pour 4,5:1 requis.

Hover : 7 cibles testées sur l'accueil (3 « moves », 2 « pixels », 1 « color », 1 « none » sur « Bos Taurus »), 1 changement de couleur seul (« 081 23 13 15 »). Sur la carte, le même schéma. Pas de curseur suiveur, aucun élément couvert.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap (la build écrit pourtant `sitemap-index.xml` dans `sites/bos-taurus-awwwards/dist`)

Poids de la page la plus lourde (accueil) : ~1052 Ko ; HTML 5, JS 60 Ko (gz), CSS 6 Ko (gz), polices 59, images 922.

## Notes de mesure (rapport)

- FPS bureau : rendu logiciel headless, à lire comme un plancher.
- Mobile : 4x de ralentissement CPU, 4G lente ; ce sont les chiffres mobiles qui comptent.
