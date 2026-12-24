# QA revue 2 — citalex-avocat-awwwards

Build : `dist/citalex-avocat/awwwards/` (exit 0, 7 pages construites).
Serveur de prévisualisation : `http://127.0.0.1:4502/citalex-avocat/awwwards/` (arrêté après les captures).
Captures : `.shots-citalex-avocat-awwwards-revue2/`. Crawl `shoot.mjs` : 3 pages (home, citalex-avocat-item = `matieres/`, 404). Audit `audit.mjs` : 6 pages crawlées (home, matieres, cabinet, honoraires, rendez-vous, mentions).

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| home | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-awwwards-revue2/home/planche.png` |
| citalex-avocat-item (`matieres/`) | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-awwwards-revue2/citalex-avocat-item/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-awwwards-revue2/citalex-avocat-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-citalex-avocat-awwwards-revue2/404/planche.png` |

Remarque : `scripts/planche.py` a ignoré `--colonnes 4` et `--largeur 480` (lus comme fichiers, « ignoré 4 », « ignoré 480 »). Les planches ont été produites à leurs valeurs par défaut (1920 px de large, 19 images chacune).

## Chiffres des report.json

| Page | Erreurs console | Requêtes en échec | Violations axe (sérieuses) | Needs review contraste | CLS desk / mob | LCP desk / mob (ms) | Débordement X desk / mob | Éléments cachés (desk) | Clavier |
|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 | 23 | 0 / 0 | 40 / 1328 | non / non | 0 `smallTargets`, 0 `glHidden` | 0 zone sans focus visible, 0 focus invisible, pas bloqué, pas de lien d'évitement en premier |
| citalex-avocat-item (`matieres/`) | 0 | 0 | 0 | 21 | 0 / 0 | 52 / 880 | non / non | 0 `smallTargets`, 0 `glHidden` | 0 zone sans focus visible, 0 focus invisible, pas bloqué, pas de lien d'évitement en premier |
| 404 | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) | 0 | 0 / 0 | 24 / 208 | non / non | 1 `smallTargets` (« la page d'accueil », 128x20) | le focus quitte la page après 2 arrêts (« Réalisé par ») ; pas de lien d'évitement en premier |

Mouvement réduit (les trois pages) : `moving: false`, `hiddenText: 0`.
Défilement desktop : 60 fps, pire trame 17 ms (home).
Mobile scroll FPS : 60 (home, matieres), 61 (404).
Survol : les cibles réagissent par couleur, bordure ou soulignement (matieres, home) ; sur 404, `react: none` sur le lien d'accueil.
Mobile LCP élément : `img` (home), `p.chapo` (matieres), `p` (404).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 16 WARN**.

WARN (14 phrases répétées par page, plus 2 site-level) :
- Phrase répétée « 10 h 30 à 12 h et 14 h à 17 h » : home (3x), matieres (3x), cabinet (3x), honoraires (3x), rendez-vous (6x), mentions (3x).
- Phrase répétée « 10 h 30 à 12 h » : home (2x), matieres (2x), cabinet (2x), honoraires (2x), rendez-vous (4x), mentions (2x).
- « Droit commercial, des sociétés et contrats » : matieres (2x).
- « Durant les vacances scolaires, le cabinet travaille à bureau fermé les… » : rendez-vous (2x).
- Site : « no robots.txt » ; « no sitemap ».

Poids le plus lourd : `/citalex-avocat/awwwards/cabinet/`, ~592 KB (HTML 4, JS 60 gz, CSS 5 gz, polices 73, images 450).

## Fichiers non modifiés

Aucun fichier source modifié. Aucun commit.
