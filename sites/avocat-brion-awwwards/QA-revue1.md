# QA revue 1 : avocat-brion, variante awwwards

Build : `dist/avocat-brion/awwwards/` (`scripts/build-site.mjs`, 6 pages, sans erreur).
Captures : `--crawl --nav` lancé sur `http://127.0.0.1:4502/avocat-brion/awwwards/`. Le script de capture a produit 3 dossiers (accueil, matières, 404). L'audit indique 5 pages crawlées : les 2 pages non capturées ne sont pas listées ici.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/avocat-brion/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-avocat-brion-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-awwwards-revue1/home/planche.png` |
| Matières (`/avocat-brion/awwwards/matieres/`) | `/home/user/KYW-test-restaurant/.shots-avocat-brion-awwwards-revue1/avocat-brion-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-awwwards-revue1/avocat-brion-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-avocat-brion-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-awwwards-revue1/404/planche.png` |

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP bureau / mobile (ms) | 256 / 2156 | 52 / 860 | 28 / 216 |
| CLS bureau / mobile | 0,002 / 0,003 | 0 / 0 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordants bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, gravité serious, 2 nœuds) |
| Contraste « à vérifier » (axe) | 7 | 5 | 0 |
| Focus clavier absent / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Piège clavier (`keyboard.stuck`) | false | true | false |
| Survol sans effet | 0 | 0 | 2 (`h-01` « la page d'accueil », `h-02` « Réalisé par ») |
| Survol couleur seule | 3 (`h-04` « Préparer votre prise de contact », `h-05` « Yvon Brion avocat à Namur », +1) | 4 (`h-01` « Prendre rendez-vous à ce sujet », `h-02` « Appelez le 081/73.68.78 », +2) | 0 |
| Mouvement en réduction (`reduced.moving`) | non relevé | non relevé | false |

Notes du rapport : FPS bureau mesurés en rendu logiciel headless (plancher, pas une mesure matérielle) ; LCP et FPS mobiles en CPU ralenti 4x, réseau 4G lent.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - site : pas de `robots.txt`
  - site : pas de `sitemap`

## Journaux

- Build : `/home/user/KYW-test-restaurant/.logs/avocat-brion-awwwards-revue1-build.log`
- Captures : `/home/user/KYW-test-restaurant/.logs/avocat-brion-awwwards-revue1-shoot.log`
- Audit : `/home/user/KYW-test-restaurant/.logs/avocat-brion-awwwards-revue1-audit.log`

## Incidents de la passe

- Une première capture a été lancée sur le port 4502 alors que le serveur répondait sur le port 4612 : toutes les captures ont échoué en `ERR_CONNECTION_REFUSED`. Le serveur a été relancé en détaché sur 4502 et les captures ont été refaites intégralement ; les chiffres ci-dessus viennent de cette seconde passe.
- Le serveur `serve.mjs` lancé sans détachement mourait avec l'appel Bash ; il a été relancé avec `setsid nohup`.
- Les planches ont été produites avec `scripts/planche.py` ; les options `--colonnes` et `--largeur` ont été lues comme des fichiers par le script (ignorées avec un message), la planche a été générée avec ses valeurs par défaut (1920 px de large, 19 images).
- Le serveur d'arrière-plan du port 4502 a été arrêté. Plusieurs autres instances de `serve.mjs` tournent encore sur d'autres ports (lancées par d'autres sessions, non touchées).
