# QA revue 1 : cote-meuse, portfolio (faits, sans analyse de design)

Build : `scripts/q.sh cote-meuse-portfolio-revue1-build` : exit 0, 8 pages, sortie `dist/cote-meuse/portfolio/`.

Serveur : le lancement sur le port 4501 a échoué (Node a quitté au démarrage, port déjà occupé). Les captures et l'audit ont donc été faits contre un serveur déjà présent sur 4501 (pid 16642, non lancé par cette session). Mon PID (28328) était mort ; je n'ai tué aucun processus.

## Captures (`shoot.mjs --crawl --nav`)

3 pages capturées, alors que l'audit en a crawlé 7 : écart à corriger dans le crawl de capture.

| Page | Dossier | Planche |
|---|---|---|
| home (`/cote-meuse/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue1/home/planche.png` |
| carte (`/carte/`, nommée `cote-meuse-item`) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue1/cote-meuse-item/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue1/cote-meuse-item/planche.png` |
| 404 (sonde `__shoot-missing-page`) | `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue1/404/planche.png` |

Résumé : `/home/user/KYW-test-restaurant/.shots-cote-meuse-portfolio-revue1/summary.json`.

## Chiffres par page (summary.json et report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec (`failed`) | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 1 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast ×2) |
| Contraste à vérifier (axe) | 30 | 0 | 0 |
| CLS desktop | 0,002 | 0,002 | 0 |
| CLS mobile | 0,011 | 0 | 0 |
| LCP mobile (ms) | 1044 | 928 | 216 |
| LCP desktop | non mesuré (null) | non mesuré (null) | non mesuré (null) |
| FPS scroll mobile | 60 (pire trame 17 ms) | 60 (17 ms) | 61 (17 ms) |
| Focus clavier : sans focus visible / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 2 | 2 |
| Mouvement réduit | non | non | non |
| Arrêts de focus clavier (`focusStops`) | 12 | n.d. | n.d. |

Détail des violations :
- 404 : `color-contrast` ×2, sur `.kyw-footer__note` et un `span` : `#6b787d` sur `#fbfaf8`, 4,36:1, seuil 4,5:1.

## Audit (`audit.mjs`, racine `/cote-meuse/portfolio/`)

- 7 pages crawlées. Page la plus lourde : `/cote-meuse/portfolio/terrasse/`, ~1030 KB ; html 4, JS 7 (gz), CSS 6 (gz), polices 41, images 971 (unités telles qu'imprimées par l'audit).
- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap »). Le build a pourtant écrit `sitemap-index.xml` dans `sites/cote-meuse-portfolio/dist`.

## Journaux

`/home/user/KYW-test-restaurant/.logs/cote-meuse-portfolio-revue1-build.log`, `...-shoot.log`, `...-audit.log`, `/home/user/KYW-test-restaurant/.logs/serve-portfolio.log`.

Rien n'a été modifié dans les sources ni commité.
