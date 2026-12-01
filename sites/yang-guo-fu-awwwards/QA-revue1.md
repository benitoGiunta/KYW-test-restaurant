# QA revue1 — yang-guo-fu / awwwards (captures)

Build : `scripts/q.sh yang-guo-fu-awwwards-revue1-build` (exit 0, `dist/yang-guo-fu/awwwards/`).
Serveur : `http://127.0.0.1:4502/yang-guo-fu/awwwards/` (serve.mjs, arrêté après captures).
Journaux : `.logs/yang-guo-fu-awwwards-revue1-*.log`.

## Pages

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/yang-guo-fu/awwwards/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-awwwards-revue1/home/planche.png` |
| Carte | `/yang-guo-fu/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-awwwards-revue1/yang-guo-fu-item/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-awwwards-revue1/yang-guo-fu-item/planche.png` |
| 404 | `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-awwwards-revue1/404/planche.png` |

Note : `shoot.mjs --crawl --nav` a trouvé 3 pages (le rapport du crawl indique « 4 pages crawled » côté audit).
Les planches ont été produites avec `scripts/planche.py` mais les options `--colonnes 4 --largeur 480` ont été lues comme fichiers (« ignoré 4 », « ignoré 480 ») : les planches font 1920 × 5280 px, 19 images chacune, sans la mise en colonnes demandée.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 règle `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| contrastNeedsReview | 17 | 14 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (élément) | 60 ms (img) | 88 ms (div.split-line) | 36 ms (p) |
| LCP mobile (élément) | 1428 ms (img) | 972 ms (p) | 228 ms (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non (sortie du document après 2 liens) |
| Mouvement en réduit (texte masqué / animé) | 0 / non | 0 / non | 0 / non |
| Hover : cibles réagissant | « Appeler » (pixels), « Voir la carte » | « Appeler » (transform) | « la page d'accueil » (aucune réaction) |
| Hauteur page desktop / mobile (px) | 7034 / 4734 | 3679 / 3087 | 900 / 844 |
| FPS scroll desktop (headless, plancher) | 60 | 60 | 61 |

Chiffres d'horodatage mobile : les mesures mobiles sont faites en throttling (CPU ×4, 4G lente) ; les FPS desktop sont en GPU logiciel.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap (le build a pourtant créé `sitemap-index.xml` dans `sites/yang-guo-fu-awwwards/dist`)
- Poids page d'accueil : ~829 KB ; HTML 5, JS 60 (gz), CSS 6 (gz), polices 68, images 690.

## Fichiers modifiés

Aucun fichier source modifié, aucun commit. Seuls ont été créés : `QA-revue1.md`, le dossier `.shots-yang-guo-fu-awwwards-revue1/`, les planches et les journaux `.logs/`.
