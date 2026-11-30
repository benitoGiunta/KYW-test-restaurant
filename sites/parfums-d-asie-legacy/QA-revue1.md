# QA revue 1 — parfums-d-asie / legacy (faits)

Build : `scripts/q.sh parfums-d-asie-legacy-revue1-build` — exit 0, sortie `dist/parfums-d-asie/legacy/`.
Serveur : `dist` sur http://127.0.0.1:4503/ (arrêté après les captures).
Journaux complets : `.logs/parfums-d-asie-legacy-revue1-{build,shoot,audit,planche-home,planche-404}.log`.

## Pages capturées

Le crawl (`--crawl --nav`) n'a trouvé qu'une page (`home`) ; `--nav` n'a pu cliquer aucun lien. La page 404 a été
capturée en tant que page inexistante.

| Page | Dossier de captures | Planche |
|---|---|---|
| `/parfums-d-asie/legacy/` (accueil) | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-revue1/home/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-revue1/404/planche.png` |

Planches : 14 images (accueil), 19 images (404), 4 colonnes, 480 px de large. `planche.py` affiche « ignoré 4 » et « ignoré 480 » : les valeurs des options sont lues comme fichiers, sans effet sur le résultat.

## Chiffres — accueil (`home/report.json`)

| Mesure | Bureau | Mobile (4x CPU, 4G lente) |
|---|---|---|
| LCP (ms) | 380 (élément : img) | 1036 (élément : img) |
| CLS | 0.003 | 0 |
| Chargement load (ms) | 112 | 1215 |
| Première image stable (ms) | 2451 | 3358 |
| FPS au défilement | 60 (pire trame 17 ms) | 61 (pire trame 17 ms) |

- Erreurs console : 0 (`errors` vide).
- Requêtes en échec : 0 (`failed` vide).
- Axe : 0 violation, 0 contraste à vérifier.
- Texte masqué en mouvement réduit : 0 (`reduced.hiddenText`) ; mouvement détecté : non.
- Clavier : `keyboard.stuck = true`, 12 arrêts de focus. Les trois derniers arrêts sont le même lien « La carte ».
- Survol (7 cibles) : 2 sans changement visible : `button "Le midi"` (h-01) et `a "Parfums d’Asie"` (h-07).
- Cibles tactiles trop petites (mobile) : 1, « 081 73 88 22 », 91×22 px.
- Hauteur de page : 6953 px (bureau), 9003 px (mobile).
- Débordement horizontal et éléments cachés : le rapport ne contient pas de champ de débordement ; non mesuré par ce rapport.
- Notes du rapport : `--nav` n'a trouvé aucun lien cliquable ; FPS bureau mesurés sur GPU logiciel (plancher, pas une mesure réelle).

## Chiffres — 404 (`404/report.json`)

| Mesure | Bureau | Mobile |
|---|---|---|
| LCP (ms) | 36 (élément non relevé ici) | 248 |
| CLS | 0 | 0 |
| Chargement load (ms) | 29 | 429 |
| Première image stable (ms) | 2176 | 2391 |

- Erreurs console : 0 ; requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4.36:1, seuil 4.5:1).
- Clavier : `keyboard.stuck = false`.
- Texte masqué en mouvement réduit : 0 ; mouvement détecté : non.

## Audit (`audit.mjs`, 1 page crawlée)

- Résumé : **0 FAIL, 3 WARN**.
- WARN 1 — `/parfums-d-asie/legacy/` : phrase répétée 6 fois, « 11 h 30 à 14 h 30 17 h 30 à 23 h 00 ».
- WARN 2 — site : pas de `robots.txt`.
- WARN 3 — site : pas de `sitemap`.
- Poids de la page la plus lourde : environ 526 Ko ; HTML 9, JS 1 (gz), CSS 5 (gz), polices 34, images 478.
