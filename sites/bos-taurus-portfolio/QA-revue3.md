# QA revue 3, bos-taurus-portfolio (faits, sans analyse de design)

Build : `scripts/build-site.mjs sites/bos-taurus-portfolio`, exit 0, 5 pages, sitemap créé. Serveur local `dist` sur le port 4501, arrêté après contrôle.
Captures : `shoot.mjs --crawl --nav`, 3 dossiers de page (le shoot n'a pas couvert /maison/ ni /reservation/).
Audit : `audit.mjs` sur la racine, 4 pages crawlées, heaviest page `/bos-taurus/portfolio/` ~1576 KB.

## Dossiers de captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/bos-taurus/portfolio/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue3/home/planche.png` |
| Carte (nommée `bos-taurus-item`) | `/bos-taurus/portfolio/carte/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue3/bos-taurus-item/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue3/bos-taurus-item/planche.png` |
| 404 | `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue3/404/planche.png` |

Chaque planche regroupe 19 images (d-*.png et m-*.png). Le script `planche.py` a ignoré les options `--colonnes 4 --largeur 480` (il les lit comme des fichiers, journal `.logs/bos-taurus-portfolio-revue3-planche-*.log`) ; planches produites en 1920 px de large.
Résumé du shoot : `/home/user/KYW-test-restaurant/.shots-bos-taurus-portfolio-revue3/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contraste à revoir (axe) | 21 | 9 | 0 |
| LCP desktop / mobile (ms) | 164 / 1280 | 112 / 1084 | 48 / 252 |
| CLS desktop / mobile | 0.001 / 0 | 0.001 / 0 | 0 / 0 |
| Élément LCP | p.hero__lead | p.hero__lead | p |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | desktop : aucune ; mobile : « Bos Taurus » 72x18 | idem | desktop et mobile : « la page d'accueil » 128x20 |
| FPS scroll mobile (worst frame ms) | 26 (67) | 32 (50) | 61 (17) |
| WebGL actif | non | non | non |
| Clavier : anneau de focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : arrêts Tab / bloqué | 12 / non | 12 / non | 3 / non |
| Reduced motion : texte caché / animation | 0 / non | 0 / non | 0 / non |

Note du rapport : FPS desktop mesuré en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; mobile à ralentissement CPU x4 et 4G lente.

## Audit (audit.mjs racine)

- 0 FAIL, 2 WARN.
- WARN « no robots.txt » et WARN « no sitemap » (chemins relatifs à la base `/bos-taurus/portfolio/` ; le sitemap est généré à la racine du dossier de build, `sites/bos-taurus-portfolio/dist/sitemap-index.xml`).
- Le log compte 3 occurrences du mot WARN, dont la ligne de synthèse.

## Points notés (faits)

- Le lien d'évitement (skip link) n'est pas le premier arrêt du Tab, sur les 3 pages.
- Le 404 a une violation axe color-contrast (2 nœuds, serious). Le ETAT.md de la phase 3 la classait faux positif ; non vérifié ici.
- Le shoot n'a pas capturé /maison/ ni /reservation/ (couverts uniquement par le crawl de l'audit).
- `dist/` du site a été régénéré par le build : fichiers modifiés et supprimés dans `dist/bos-taurus/portfolio/` (non commités, comme demandé).
