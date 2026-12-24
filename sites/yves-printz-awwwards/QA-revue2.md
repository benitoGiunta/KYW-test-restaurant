# QA revue 2 : yves-printz-awwwards

Faits seulement, extraits des `report.json` et de l'audit. Build : `pnpm build:site` réussi (exit 0), sortie `dist/yves-printz/awwwards/`. Serveur local : `dist` sur le port 4502, arrêté après les captures.

Le crawl a produit 3 dossiers de pages. Le dossier `404` est une page inexistante visitée par le crawl, pas une page du site.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/yves-printz/awwwards/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-awwwards-revue2/home/planche.png` |
| Page `matieres/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-awwwards-revue2/yves-printz-item/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-awwwards-revue2/yves-printz-item/planche.png` |
| Page inexistante (404, crawl) | `/home/user/KYW-test-restaurant/.shots-yves-printz-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-awwwards-revue2/404/planche.png` |

## Chiffres par page

| Mesure | Accueil | matieres/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 |
| Violations axe sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contrastes à vérifier (axe, incomplet) | 3 | 1 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms, élément) | 52 (img) | 68 (p) | 32 (p) |
| LCP mobile (ms, élément) | 892 (img) | 888 (p) | 256 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| Texte caché en mouvement réduit | 1 | 1 | 0 |
| Clavier : arrêts de tabulation | 12 | 10 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | oui | non |
| FPS de défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 60 |

Note du rapport : les FPS bureau sont mesurés sur GPU logiciel headless, donc une valeur plancher, et le mobile tourne avec 4× de ralentissement CPU et 4G lente.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap (le build indique pourtant `sitemap-index.xml` créé dans `dist/`)

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/yves-printz-awwwards-revue2-build.log`
- Capture : `/home/user/KYW-test-restaurant/.logs/yves-printz-awwwards-revue2-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/yves-printz-awwwards-revue2-audit.log`
