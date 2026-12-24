# QA revue2 : humblet-avocats / awwwards (faits, sans analyse de design)

Build : `scripts/q.sh humblet-avocats-awwwards-revue2-build` : exit 0, 7 pages, sitemap créé.
Serveur : `dist/` sur `http://127.0.0.1:4502/humblet-avocats/awwwards/` (arrêté après la capture).
Journaux : `.logs/humblet-avocats-awwwards-revue2-{shoot,audit}.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-awwwards-revue2/home/planche.png` |
| Matières (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-awwwards-revue2/humblet-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-awwwards-revue2/humblet-avocats-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-humblet-avocats-awwwards-revue2/404/planche.png` |

Résumé global : `/home/user/KYW-test-restaurant/.shots-humblet-avocats-awwwards-revue2/summary.json`.
Anomalie d'outil : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers d'entrée (« ignoré 4 », « ignoré 480 »). Les planches sont sorties en 1920 x 5280 px, 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 règle : `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 au lieu de 4,5:1) |
| LCP bureau | 96 ms (img `chaises__photo`) | 128 ms | 32 ms |
| LCP mobile (throttle) | 1312 ms | 844 ms | 204 ms |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal | non (bureau et mobile) | non | non |
| Éléments hors cadre (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 (bureau et mobile) |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Focus clavier non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Pile clavier bloquée | non | non | non (focus quitte la page) |
| Survol sans changement | 0 | 3 | 2 |
| Survol, cibles principales | « Prendre rendez-vous » : translate + boxShadow | « 081/24.16.60 » : aucun changement | « la page d'accueil » : aucun changement |
| Mouvement en mouvement réduit | non | non | non |
| Mouvement au repos (idleMotion) | non | non | non |
| Stabilisation du héros | 2349 ms | 2254 ms | 2126 ms |

Pour les trois pages : `skipLinkFirst` vaut false dans `summary.json`, alors que le premier arrêt clavier est le lien « Aller au contenu » (accueil et Matières). Sur la 404, le premier arrêt est « la page d'accueil ».
Affichage : `grep` ciblé sur les report.json, pas de lecture complète.

## Audit (`audit.mjs`)

- Crawl : 6 pages trouvées depuis l'accueil. Page la plus lourde : accueil, ~282 Ko (HTML 4, JS 61 gz, CSS 5 gz, polices 34, images 179).
- **0 FAIL, 2 WARN** :
  - `site` : pas de `robots.txt`
  - `site` : pas de `sitemap`

Note : le build a bien généré `sitemap-index.xml` (`@astrojs/sitemap`), l'audit ne le voit pas comme sitemap. Fait relevé, sans interprétation.

## Captures

Accueil : `d-*` (défilement et transitions), `h-*` (repos et survol), `k-*` (focus clavier), `m-*` (mobile), `r-*` (mouvement réduit), plus `report.json`. Matières : 40 fichiers. 404 : 28 fichiers.
