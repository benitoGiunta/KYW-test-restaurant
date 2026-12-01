# QA revue 2 — terrasses-du-prince-awwwards (faits)

Site : `dist/terrasses-du-prince/awwwards/`, servi sur `http://127.0.0.1:4502/terrasses-du-prince/awwwards/` (serveur arrêté ensuite).
Build : `scripts/q.sh terrasses-du-prince-awwwards-revue2-build` — exit 0, 5 pages construites.
Journaux : `.logs/terrasses-du-prince-awwwards-revue2-*.log`.

Note de déroulement : une première tentative de capture a échoué (`ERR_CONNECTION_REFUSED`, serveur non démarré) ; elle a été relancée après démarrage du serveur. Les résultats ci-dessous sont ceux de la relance.

## Captures et planches

| Page | Dossier de captures | Planche | Fichiers |
|---|---|---|---|
| Accueil `/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-awwwards-revue2/home/planche.png` | 40 (d-*, h-*, k-*, m-*, r-*, report.json) |
| Carte `/carte/` (fiche `terrasses-du-prince-item`) | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-awwwards-revue2/terrasses-du-prince-item/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-awwwards-revue2/terrasses-du-prince-item/planche.png` | 40 |
| 404 | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-awwwards-revue2/404/planche.png` | 28 |

Planches : 1920 × 5280 px, 19 images chacune. `scripts/planche.py` traite `--colonnes 4` et `--largeur 480` comme des fichiers (`ignoré 4`, `ignoré 480`) : les planches ont été faites sans ces options.

Le dossier `/histoire/` n'a pas de capture : `shoot.mjs --crawl` a produit 3 dossiers (accueil, carte, 404), alors que `audit.mjs` a crawlé 4 pages (dont `/histoire/`).

## Chiffres des report.json

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (serious) |
| Axe `color-contrast` | — | — | 2 nœuds |
| Axe « contrast à vérifier » | 28 | 82 | 0 |
| Débordement horizontal (bureau / mobile) | non / non | non / non | non / non |
| Éléments cachés (`glHidden`) | 0 | 0 | 0 |
| Cibles tactiles petites (bureau / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (`la page d'accueil 128x20`) |
| Texte masqué en mouvement réduit | 0 | 0 | 0 |
| CLS bureau / mobile | 0,004 / 0 | 0,012 / 0 | 0 / 0 |
| LCP bureau (ms) | 76 | 68 | 36 |
| LCP mobile, throttled (ms) | 1072 | 972 | 212 |
| Élément LCP bureau / mobile | `p.hero__accroche` | `p.page-tete__chapo` | `p` |
| Load bureau / mobile (ms) | 117 / 2238 | 106 / 1867 | 25 / 396 |
| Hauteur bureau / mobile (px) | 9073 / 7250 | 12948 / 11250 | 900 / 844 |
| Points clavier (Tab) | 12 | 12 | 3 |
| Cibles de survol mesurées | 7 | 7 | 2 |
| FPS défilement bureau (pire trame) | 60 (17 ms) | — | — |
| FPS défilement mobile (pire trame) | 60 (17 ms) | — | — |

Les FPS bureau sont mesurés sur GPU logiciel headless (plancher, pas une mesure). Le mobile tourne en ralentissement CPU ×4, slow 4G.

Pages sans `reduced.hiddenText` ni `glOn` (WebGL absent sur les trois pages).

## Audit (`audit.mjs`)

- **FAIL : 0**
- **WARN : 6**
  1. `/terrasses-du-prince/awwwards/` — phrase répétée 2× : « Midi 12 h à 14 h 30 »
  2. `/terrasses-du-prince/awwwards/` — phrase répétée 2× : « Soir 18 h 30 à 22 h »
  3. `/terrasses-du-prince/awwwards/` — phrase répétée 2× : « photos : Les Terrasses du Prince »
  4. `/terrasses-du-prince/awwwards/histoire/` — phrase répétée 2× : « photos : Les Terrasses du Prince »
  5. site — pas de `robots.txt`
  6. site — pas de `sitemap`
- 4 pages crawlées ; poids le plus lourd : accueil, environ 639 Ko (HTML 5, JS 61 gz, CSS 6 gz, polices 66, images 501).
