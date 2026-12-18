# QA revue 1 : sabai-sabai / awwwards

Faits seulement (captures, audit). Build : `dist/sabai-sabai/awwwards/`, serveur local port 4502 (arrêté).
Journaux : `.logs/sabai-sabai-awwwards-revue1-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/sabai-sabai/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-awwwards-revue1/home/planche.png` |
| Carte (`/sabai-sabai/awwwards/carte/`) | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-awwwards-revue1/sabai-sabai-item/` | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-awwwards-revue1/sabai-sabai-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-awwwards-revue1/404/planche.png` |

Chaque planche : 19 images, 1920 px de large, 5280 px de haut. Le script `planche.py` a affiché « ignoré 4 » et « ignoré 480 » : les valeurs de `--colonnes` et `--largeur` ont été lues comme des fichiers (les planches sortent quand même).
Le crawl de l'audit annonce 4 pages ; le shoot n'a produit que 3 dossiers (accueil, carte, 404).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 6 | 2 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 48 | 316 | 32 |
| LCP mobile (ms) | 2280 | 2100 | 224 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus bloqué | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement premier arrêt | non | non | non |
| Survol : cibles / sans changement / couleur seule | 7 / 0 / 1 | 7 / 1 / 1 | 2 / 2 / 0 |
| Défilement bureau (FPS, pire image) | 60, 17 ms | 60, 17 ms | 61, 17 ms |
| Chargement bureau / mobile (ms) | 98 / 1904 | 72 / 1750 | 18 / 410 |

Note de l'outil : les FPS bureau tournent en headless sur GPU logiciel ; le GPU n'est pas actif sur aucune page (`glOn` faux).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 2 WARN**.
- WARN : `site` « no robots.txt » ; WARN : `site` « no sitemap ». (Le build produit pourtant un `sitemap-index.xml` dans `sites/sabai-sabai-awwwards/dist`, hors de la racine servie testée ici.)
- Poids de la page la plus lourde : ~962 Ko (HTML 5, JS 61 gz, CSS 5 gz, polices 40, images 850).
