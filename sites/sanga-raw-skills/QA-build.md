# QA build : sanga / raw-skills

Faits uniquement. Build, captures et audit sur `http://127.0.0.1:4504/sanga/raw-skills/` (serveur arrêté après les captures).

## Build

- Commande : `node scripts/build-site.mjs sites/sanga-raw-skills` : exit 0, 5 pages construites en 1,17 s, sortie dans `dist/sanga/raw-skills/`.

## Captures et planches

| Dossier de captures | Planche | Page |
|---|---|---|
| `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-build/home/planche.png` | accueil `/sanga/raw-skills/` |
| `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-build/sanga-item/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-build/sanga-item/planche.png` | carte `/sanga/raw-skills/carte/` |
| `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-sanga-raw-skills-build/404/planche.png` | page 404 (sonde du crawl, `__shoot-missing-page-*`) |

Le crawl a trouvé 4 pages : accueil, carte, une page de détail (`esprit`, `infos`) et la 404. Le dossier `404/` est une page d'erreur, pas une page du site. Sur les 4 pages crawlées, 3 dossiers de captures sont produits (`home`, `sanga-item`, `404`) ; `summary.json` est à la racine du dossier de captures.

## Mesures par page (report.json)

| Mesure | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds `color-contrast` (serious) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0,001 / 0 | 0 / 0 |
| LCP desktop (ms) | 132 | 76 | 40 |
| LCP mobile (ms) | 876 | 1232 | 228 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 (desktop et mobile : « la page d'accueil » 128x20) |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Arrêts clavier | 12 | 12 | 3 |
| Lien d'évitement en premier | non | non | non |
| Texte caché réduit (mode mouvement réduit) | 1 | n.d. | n.d. |

Compléments tirés de `summary.json` : accueil `noHoverChange` 1, `colorOnly` 2 ; carte `noHoverChange` 2 ; 404 `axeSerious` 1. FPS défilement desktop et mobile : 61 sur les trois pages.

## Audit (audit.mjs)

Résultat : **0 FAIL, 7 WARN**.

- WARN `/sanga/raw-skills/` : 2 tirets em/en dans le texte visible.
- WARN `/sanga/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
- WARN `/sanga/raw-skills/esprit/` : 2 tirets em/en dans le texte visible.
- WARN `/sanga/raw-skills/esprit/` : phrase répétée 2 fois : « Le premier restaurant de ramen à Namur. »
- WARN `/sanga/raw-skills/infos/` : 26 tirets em/en dans le texte visible.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

Audit sur 4 pages crawlées ; poids de la page la plus lourde (accueil) : ~186 KB, HTML 4, JS 1 (gz), CSS 6 (gz), polices 25, images 150.
