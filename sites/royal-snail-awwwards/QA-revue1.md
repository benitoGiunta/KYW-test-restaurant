# QA revue 1 — royal-snail / awwwards (faits)

Build : `scripts/q.sh royal-snail-awwwards-revue1-build` (exit 0, dist/royal-snail/awwwards/, 5 pages).
Serveur local : `serve.mjs dist --port 4502`, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav` (3 dossiers). Audit : `audit.mjs` (4 pages explorées).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/royal-snail/awwwards/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue1/home/planche.png` |
| Carte `/royal-snail/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue1/royal-snail-item/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue1/royal-snail-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue1/404/planche.png` |

Chaque planche : 1920 x 5280 px, 19 vignettes (d-* desktop, m-* mobile).

## Chiffres par page

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8 = 4.36:1, seuil 4.5:1) |
| Axe needs-review (contraste) | 6 | 2 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 96 (img) | 76 (h2 « Mises en bouche ») | 52 (p) |
| LCP mobile throttled (ms) | 1076 (img) | 1000 (h3 `index__nom`) | 268 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants | 0 | 0 | 0 |
| Cibles tactiles < seuil (desktop) | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Cibles tactiles < seuil (mobile) | 0 | 0 | 1 (même lien) |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| Clavier : stops | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Scroll FPS desktop (worst frame ms) | 59 (33) | 59 (50) | 60 (17) |
| Scroll FPS mobile (worst frame ms) | 60 (17) | 60 (17) | 60 (17) |
| Hauteur de page desktop / mobile (px) | 7410 / 6475 | 7755 / 5735 | 900 / 844 |
| Fichiers capturés | 39 | 39 | 27 |

Note du rapport : les FPS desktop sont mesurés sur rendu logiciel headless (plancher, pas une mesure matérielle) ; le mobile tourne en CPU x4 et réseau 4G lent.

Page 404 : titre `Page introuvable · KYW` ; la violation de contraste porte sur `.kyw-footer__note` (pied KYW).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Poids de la page la plus lourde (`/royal-snail/awwwards/`) : ~642 KB ; HTML 5, JS 61 (gz), CSS 5 (gz), fonts 45, images 525.

## Points à vérifier (faits seulement)

- 404 : violation axe color-contrast (serious) sur le pied KYW, texte #6b787d sur #fbfaf8 (4.36:1).
- 404 : cible « la page d'accueil » sous la taille minimale (128x20).
- Audit : robots.txt et sitemap absents (le sitemap est pourtant généré au build : `sitemap-index.xml` dans dist/royal-snail/awwwards/ selon le journal de build, à vérifier).
