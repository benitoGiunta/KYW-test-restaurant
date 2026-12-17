# QA revue 1 : sushi-world-namur, variante legacy (captures)

Faits uniquement, extraits des `report.json` et de la sortie d'audit. Aucune analyse de design.
Build : `dist/sushi-world-namur/legacy/`, servi sur `http://127.0.0.1:4503/sushi-world-namur/legacy/` (serveur arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/sushi-world-namur/legacy/`) | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-revue1/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-revue1/sushi-world-namur-item/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-revue1/sushi-world-namur-item/planche.png` |
| 404 (URL absente) | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-legacy-revue1/404/planche.png` |

Note : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré ») ; les planches sont sorties avec la mise en page par défaut (1920 × 5280 px, 19 images chacune).
Note : la capture ne couvre pas `/restaurant/` (présent dans le build et dans le crawl de l'audit, mais sans dossier de captures).

## Mesures par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, impact serious, 2 nœuds) |
| Contraste à vérifier | 0 | 0 | 0 |
| CLS desktop / mobile | 0,004 / 0,003 | 0,008 / 0,004 | 0 / 0 |
| LCP desktop / mobile | 392 ms / 1 328 ms | 372 ms / 712 ms | 44 ms / 216 ms |
| Load desktop / mobile | 694 ms / 1 916 ms | 663 ms / 1 435 ms | 28 ms / 403 ms |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 2 / 1 | 1 / 1 | 1 / 1 |
| Éléments masqués WebGL | 0 | 0 | 0 |
| Texte masqué (mode réduit) | 0 | 0 | 0 |
| Nombre de H1 desktop / mobile | 1 / 1 | 1 / 1 | 1 / 1 |
| Arrêts clavier (tab) | 12 | 12 | 3 |

Détail des cibles petites (accueil desktop) : « Sushi World, accueil » 168 × 14 px ; « Tous les plateaux, de 14,90 € à 124,90 € » 278 × 19 px. Mobile : « Sushi World, accueil » 168 × 14 px.

Détail de la violation axe (404) : `color-contrast`, impact serious, 2 nœuds.

## Audit (`audit.mjs`)

- Pages crawlées : 3 (accueil, carte, restaurant).
- Lignes FAIL : **0**.
- Lignes WARN : **31** (vérifié par comptage dans le journal). Répartition :
  - niveau site : « no sitemap » 1, « no robots.txt » 1 ;
  - par page (× 3 pages) : « ttf/otf font shipped » 4, « fonts 377 KB (fewer weights, variable font, subset) » 1, « missing og:title / og:description / og:image / twitter:card » 4 ; soit 9 × 3 = 27 ;
  - « sentence repeated 6x : "11 h 30 à 21 h 30" » : 2 (deux pages).
  - Poids de page le plus lourd : accueil, environ 950 Ko (HTML 4, JS 1 gz, CSS 5 gz, polices 377 Ko, images 563 Ko).

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/sushi-world-namur-legacy-revue1-build.log` (exit 0)
- Captures : `/home/user/KYW-test-restaurant/.logs/sushi-world-namur-legacy-revue1-shoot.log` (exit 0 ; la première tentative a échoué car le serveur n'était pas démarré, dossiers reconstruits ensuite)
- Audit : `/home/user/KYW-test-restaurant/.logs/sushi-world-namur-legacy-revue1-audit.log` (exit 0)
