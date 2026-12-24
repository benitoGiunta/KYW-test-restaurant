# QA revue 1 — avocat-boudry / awwwards (version avocat-v1)

Faits extraits des captures et des rapports, sans analyse de design.
Build : `dist/avocat-boudry/awwwards/` (7 pages construites). Serveur local : 127.0.0.1:4502.

## Captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/avocat-boudry/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue1/home/planche.png` |
| Matières (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue1/avocat-boudry-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue1/avocat-boudry-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue1/404/planche.png` |

Note : le shoot n'a capturé que 3 pages (accueil, matières, 404) ; l'audit a parcouru 6 pages (crawl). Honoraires, cabinet, mentions et rendez-vous ne sont pas capturés dans cette passe.

## Chiffres par page (rapports report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 20 | 14 | 0 |
| CLS desktop / mobile | 0,001 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 56 / 888 | 36 / 836 | 36 / 228 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Éléments GL cachés | 0 | 0 | 0 |
| Mouvement en réduction (reduced motion) | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survols testés (hover) | 8 | 7 | 2 |

Pages crawlées par l'audit : 6. Page la plus lourde : `/avocat-boudry/awwwards/honoraires/`, environ 135 Ko (HTML 4, JS 60 gz, CSS 5 gz, polices 55, images 11).

## Audit (audit.mjs)

- Résultat : 0 FAIL, 2 WARN.
- WARN site : « no robots.txt ».
- WARN site : « no sitemap » (le build produit pourtant `sitemap-index.xml` dans `sites/avocat-boudry-awwwards/dist`, à vérifier côté chemin servi).

## Lignes FAIL

Aucune.

## Compteur WARN

2 (voir ci-dessus).

## Fichiers modifiés par cette passe

Aucun fichier source modifié. Le build a réécrit `dist/avocat-boudry/awwwards/` (non commité, comme demandé). Journaux dans `.logs/avocat-boudry-awwwards-revue1-*.log`.
