# QA revue 1 : casa-mia-vedrin, variante awwwards

Faits extraits des report.json et de l'audit. Aucune analyse de design.

Build : `scripts/q.sh casa-mia-vedrin-awwwards-revue1-build` exit 0, 5 pages (journal `.logs/casa-mia-vedrin-awwwards-revue1-build.log`).
Serveur local : port 4502, arrêté après les captures.
Captures : `.shots-casa-mia-vedrin-awwwards-revue1/` (journal `.logs/casa-mia-vedrin-awwwards-revue1-shoot.log`, résumé `.shots-casa-mia-vedrin-awwwards-revue1/summary.json`).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/casa-mia-vedrin/awwwards/` | `.shots-casa-mia-vedrin-awwwards-revue1/home/` | `.shots-casa-mia-vedrin-awwwards-revue1/home/planche.png` |
| Carte `/casa-mia-vedrin/awwwards/carte/` | `.shots-casa-mia-vedrin-awwwards-revue1/casa-mia-vedrin-item/` | `.shots-casa-mia-vedrin-awwwards-revue1/casa-mia-vedrin-item/planche.png` |
| Page 404 (sondée par le crawl) | `.shots-casa-mia-vedrin-awwwards-revue1/404/` | `.shots-casa-mia-vedrin-awwwards-revue1/404/planche.png` |

Note sur les planches : `scripts/planche.py` n'accepte pas `--colonnes` ni `--largeur`. Ces deux options ont été lues comme des fichiers (lignes « ignoré » dans les journaux `casa-mia-vedrin-awwwards-revue1-planche-*.log`). Les planches ont été produites sans ces options : 19 images chacune, 1920 x 5280 px.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contrastes à vérifier (needs review) | 19 | 12 | 0 |
| LCP desktop (ms, élément) | 72 (img) | 72 (p.page-tete__note) | 36 (p) |
| LCP mobile (ms, élément) | 1352 (img) | 992 (p.page-tete__note) | 228 (p) |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0,012 | 0,014 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments cachés (GL) mobile | aucun | aucun | aucun |
| Scroll FPS desktop (worst frame) | 60 | 60 | 60 |
| Scroll FPS mobile (worst frame) | 60 (17 ms) | 60 (17 ms) | 60 (17 ms) |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | aucun | aucun | aucun |
| Clavier : focus bloqué | non | non | non (le focus quitte la page après « Réalisé par ») |
| Mouvement réduit : écran encore animé après 1,5 s | non | non | non |

Remarques factuelles des rapports :
- Accueil : le tab-order commence par « Aller au contenu », puis « CASA MIA », navigation, puis le bloc réservation.
- Carte : même ordre de focus, puis catégories (Entrées chaudes, Entrées froides, Salades, Viandes, Pizzas, Pâtes).
- Le rapport précise que les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle).

## Audit (`.logs/casa-mia-vedrin-awwwards-revue1-audit.log`)

- Résultat : 0 FAIL, 2 WARN.
- WARN site : « no robots.txt ».
- WARN site : « no sitemap ».
- Crawl : 4 pages trouvées depuis l'accueil. Page la plus lourde : `/casa-mia-vedrin/awwwards/`, environ 439 Ko (HTML 4, JS 61 gz, CSS 6 gz, polices 88, images 280).
- Note : l'audit indique « no sitemap » alors que `sites/casa-mia-vedrin-awwwards/dist` contient un `sitemap-index.xml` produit au build. À vérifier : le fichier est peut-être hors du chemin audité (`dist/casa-mia-vedrin/awwwards/`).

## Problèmes factuels à retenir

1. Page 404 : une violation axe serious (contraste de `.kyw-footer__note` et d'un `span`, 4,36:1 pour 4,5:1 requis).
2. Page 404 : une cible tactile de 128x20 px (lien « la page d'accueil »), en desktop et en mobile.
3. Page 404 : le focus clavier sort de la page après « Réalisé par ».
4. Accueil : LCP mobile 1352 ms, le plus élevé des trois pages.
