# QA build : casa-mia-vedrin-awwwards

Faits uniquement. Build : `dist/casa-mia-vedrin/awwwards/`, servi en local sur `http://127.0.0.1:4502/casa-mia-vedrin/awwwards/` (serveur arrêté après la passe).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | /home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-awwwards-build/home/ | /home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-awwwards-build/home/planche.png |
| /carte/ | /home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-awwwards-build/casa-mia-vedrin-item/ | /home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-awwwards-build/casa-mia-vedrin-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-awwwards-build/404/ | /home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-awwwards-build/404/planche.png |

Chaque dossier contient 13 captures `d-*` (bureau), 6 `m-*` (mobile), ainsi que `h-*` (survol), `k-*` (clavier) et `report.json`.
Note : la planche a été générée avec les options par défaut. `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (ignorés, avertissement dans le journal) ; les planches font 1920 × 5280 px, 19 images.

## Chiffres par page (report.json)

| Mesure | Accueil | /carte/ | 404 |
|---|---|---|---|
| Erreurs console / requêtes en échec | 0 / 0 | 0 / 0 | 0 / 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (`color-contrast`, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8 : 4,36:1, seuil 4,5:1) |
| Axe : contrastes à revoir | 19 | 12 | 0 |
| CLS bureau / mobile | 0 / 0,012 | 0 / 0 | 0 / 0 |
| LCP bureau (ms, élément) | 112 (img) | 84 (p.page-tete__note) | 52 (p) |
| LCP mobile (ms, élément) | 1364 (img) | 1140 (p.page-tete__note) | 276 (p) |
| Chargement bureau / mobile (ms) | 175 / 2452 | 121 / 2322 | 33 / 432 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 1 / 1 (« 081 21 50 22 », 102×20 / 91×17) | 2 / 1 (même lien) / idem | 1 / 1 (« la page d'accueil », 128×20) |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Arrêts clavier (keyboard.stops) | 12 | 12 | 3 |
| Titre / H1 | « Pizzeria à Vedrin, Namur \| Casa Mia » / « CASA MIA » | « La carte \| Casa Mia » / « LA CARTE » | « Page introuvable · KYW » / « Page introuvable » |

Remarques de l'outil (report.json) : les FPS bureau sont mesurés en rendu logiciel headless (plancher, pas une mesure matérielle) ; le mobile tourne à 4× de ralentissement CPU en 4G lente.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap »)
- Pages explorées : 4 (rapport de crawl de l audit)
- Poids de la page la plus lourde : /casa-mia-vedrin/awwwards/, environ 439 Ko (HTML 4, JS 61 gz, CSS 6 gz, polices 88, images 280)

## Journaux

- Build : `.logs/casa-mia-vedrin-awwwards-build-build.log` (58 lignes), sortie 0, 5 pages construites
- Captures : `.logs/casa-mia-vedrin-awwwards-build-shoot.log` ; le shoot a traité 3 pages (accueil, /carte/, 404), l'audit en a crawlé 4
- Audit : `.logs/casa-mia-vedrin-awwwards-build-audit.log`
