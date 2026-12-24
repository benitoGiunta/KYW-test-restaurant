# QA revue 2 : paermentier-avocate-legacy

Faits seulement (capture, audit, mesures). Build : `dist/paermentier-avocate/legacy/`, serveur local `http://127.0.0.1:4503/paermentier-avocate/legacy/` (arrêté après la capture).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/paermentier-avocate/legacy/`) | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-legacy-revue2/home/planche.png` |
| Mentions légales (`/paermentier-avocate/legacy/mentions/`) | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-legacy-revue2/paermentier-avocate-item/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-legacy-revue2/paermentier-avocate-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-legacy-revue2/404/planche.png` |

Chaque planche fait 1920 x 5280 px et réunit 19 images (d-*, m-*). Le script `planche.py` a journalisé deux lignes « ignoré » (valeurs `4` et `480` lues comme fichiers) : les options `--colonnes` et `--largeur` n'ont pas été prises en compte, la planche est donc à la largeur par défaut.

## Mesures par page

| Mesure | Accueil | Mentions | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 règle (`color-contrast`, sérieux, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop | 44 ms (`span.duo__nom`) | 44 ms (`h1`) | 24 ms (`p`) |
| LCP mobile (throttled) | 616 ms (`span.duo__nom`) | 636 ms (`p`) | 204 ms (`p`) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (desktop / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128 x 20 px) |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Mouvement en réduit (texte masqué / animé) | 0 / non | 0 / non | 0 / non |
| FPS de défilement desktop (pire trame) | 60 (17 ms) | 61 (17 ms) | 61 (17 ms) |
| Hauteur de page desktop / mobile | 3417 / 4090 px | 1525 / 1907 px | 900 / 844 px |
| Titre de page | « Christine Paermentier & Aline Comps, avocates à Malonne » | « Mentions légales · Christine Paermentier & Aline Comps » | « Page introuvable · KYW » |

Notes de mesure du rapport : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle).

## Audit (`audit.mjs`)

- Résumé : **0 FAIL, 2 WARN**.
- WARN (site) : « no robots.txt ».
- WARN (site) : « no sitemap ».
- Journal : `/home/user/KYW-test-restaurant/.logs/paermentier-avocate-legacy-revue2-audit.log`.

## Journaux

- Build : `.logs/paermentier-avocate-legacy-revue2-build.log` (exit 0).
- Captures : `.logs/paermentier-avocate-legacy-revue2-shoot.log` (exit 0).
- Le premier lancement de capture a été fait pendant que le serveur n'était pas encore démarré (ERR_CONNECTION_REFUSED) ; il a été relancé après démarrage du serveur, et seul le second résultat est retenu ici.
