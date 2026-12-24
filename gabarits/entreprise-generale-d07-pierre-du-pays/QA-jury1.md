# QA jury 1 : entreprise-generale-d07-pierre-du-pays

Build : `scripts/q.sh entreprise-generale-d07-pierre-du-pays-jury1-build` exit 0, 13 pages (journal `.logs/entreprise-generale-d07-pierre-du-pays-jury1-build.log`).
Serveur : `dist/` servi sur le port 4590 (le port 4512 était déjà occupé par un autre processus sur ce dépôt, PID 27297, non arrêté). Serveur arrêté après la capture.
Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d07-pierre-du-pays-jury1/` (dossiers `home/`, `gabarits-item/`, `404/`, chacun avec `report.json` et `summary.json` à la racine).
Audit : `.logs/entreprise-generale-d07-pierre-du-pays-jury1-audit.log`, 12 pages crawlées, 0 FAIL, 4 WARN.

## Planches

Commande lancée : `python3 scripts/planche.py <dossier>/planche.png <dossier>/d-*.png <dossier>/m-*.png --colonnes 4 --largeur 480`. Le script a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches ont donc été produites avec les réglages par défaut, 1920 x 5280 px, 19 images chacune.

- home : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d07-pierre-du-pays-jury1/home/planche.png`
- gabarits-item : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d07-pierre-du-pays-jury1/gabarits-item/planche.png`
- 404 : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d07-pierre-du-pays-jury1/404/planche.png`

## Pages

URL des pages : `home` = `/gabarits/entreprise-generale-d07-pierre-du-pays/` ; `gabarits-item` = `/gabarits/entreprise-generale-d07-pierre-du-pays/realisations/` ; `404` = `/__shoot-missing-page-1797974264363` (page introuvable).

| Mesure | home | gabarits-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (11 contrastes à vérifier) | 0 | 1 règle, 2 nœuds : color-contrast (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 156 | 52 | 40 |
| LCP mobile (ms) | 1792 | 1824 | 244 |
| Débordement horizontal | non (bureau et mobile) | non | non |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Texte masqué (réduit) | 0 | 0 | 0 |
| Focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Saut de lien d'évitement en premier | non | non | non |
| Survol sans changement | 2 | 3 | 2 |
| Survol changement couleur seule | 1 | 2 | 0 |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Mouvement en mode réduit | non | non | non |
| Titre H1 | « Une maison se juge au détail. » | « Réalisations » | « Page introuvable » |

Parcours clavier : home et gabarits-item ont des arrêts de focus sur les liens et boutons attendus, sans focus invisible ni blocage. La page 404 a deux arrêts (« la page d'accueil », « Réalisé par ») puis le focus quitte la page.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 4
  - `/gabarits/entreprise-generale-d07-pierre-du-pays/savoir-faire/` : phrase répétée 3 fois, « Voir ce détail chez vous Voir la réalisation »
  - `/gabarits/entreprise-generale-d07-pierre-du-pays/rendez-vous/` : phrase répétée 2 fois, « Bureau : lundi au vendredi, 08:00-19:00 »
  - site : pas de robots.txt
  - site : pas de sitemap (le build indique pourtant `sitemap-index.xml` créé dans `dist/gabarits/entreprise-generale-d07-pierre-du-pays/`)

## Notes de capture

- Les FPS bureau sont mesurés en headless sur GPU logiciel, à traiter comme un plancher.
- Le mobile est mesuré avec un ralentissement CPU x4 et 4G lente.
