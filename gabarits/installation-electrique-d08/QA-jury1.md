# QA jury 1 : installation-electrique-d08

Build : `scripts/build-site.mjs gabarits/installation-electrique-d08` exit 0, 14 pages construites (journal `.logs/installation-electrique-d08-jury1-build.log`). Serveur : `dist` sur port 4514, arrêté après contrôle.

Captures : `.shots-installation-electrique-d08-jury1/<page>/` (report.json, d-*, m-*, h-*, k-*, r-*). Planches : `.shots-installation-electrique-d08-jury1/<page>/planche.png` (1920 px de large, 19 images chacune ; le script a signalé « ignoré 4 » et « ignoré 480 », les valeurs de `--colonnes` et `--largeur` étant lues comme fichiers, sans effet sur la sortie).

Audit (`audit.mjs`) : 0 FAIL, 2 WARN (« no robots.txt », « no sitemap »). 13 pages explorées par l'audit (journal `.logs/installation-electrique-d08-jury1-audit.log`). Le tournage n'a produit des captures que pour 3 pages (voir ci-dessous).

## Pages capturées

| Dossier | URL | Erreurs console | Requêtes en échec | Axe (sérieux) | CLS desk / mob | LCP desk / mob (ms) | Débordement X desk / mob | Cibles trop petites desk | Clavier (arrêts, focus invisible) | Survol sans changement | Texte caché (reduced) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| home | /gabarits/installation-electrique-d08/ | 0 | 0 | 0 (45 contrastes à vérifier) | 0 / 0 | 408 / 1512 (h1.ouverture__titre) | non / non | 0 | 12 arrêts, 0 invisible | 0 (1 survol masqué par un autre élément) | 0 |
| gabarits-item | /gabarits/installation-electrique-d08/eclairage/ | 0 | 0 | 0 (19 contrastes à vérifier) | 0 / 0 | 212 / 1192 (h1.ouverture__titre) | non / non | 0 | 12 arrêts, 0 invisible | 1 (logo « Dyvelec ») | 0 |
| 404 | /__shoot-missing-page-… (page introuvable) | 0 | 0 | 1 sérieux : color-contrast x2 (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) | 0 / 0 | 112 / 324 (p) | non / non | 1 (lien « la page d'accueil », 128x20) | 3 arrêts, 0 invisible | 2 | 0 |

Autres mesures de la page d'accueil : FPS scroll desk 53, mob 35 (pire trame 83 ms). Page `eclairage` : FPS scroll desk 59, mob 56. 404 : FPS scroll desk 60, mob 61. Mouvement à l'arrêt : aucun sur les trois pages. Mouvement en réduit : aucun. Saut de navigation (skip link) : absent en premier arrêt sur les trois pages (`skipLinkFirst` false). Hauteur des pages : home 8589 px desk / 11179 px mob ; eclairage 3485 / 4382 ; 404 900 / 844 (viewport).

## Fichiers à consulter
- Accueil : `.shots-installation-electrique-d08-jury1/home/planche.png`
- Page de service : `.shots-installation-electrique-d08-jury1/gabarits-item/planche.png`
- 404 : `.shots-installation-electrique-d08-jury1/404/planche.png`

## Lignes FAIL
Aucune dans l'audit.

## Avertissements
- Audit : 2 WARN (robots.txt absent, sitemap absent). Pas de WARN de page.
- Tournage : « 3 pages shot » alors que l'audit en a crawlé 13.
- Axe : 1 violation sérieuse, contraste, sur la page 404 uniquement.
