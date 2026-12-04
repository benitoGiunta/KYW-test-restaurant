# QA revue 2 : de-vous-a-nous (awwwards), faits

Build : `scripts/q.sh de-vous-a-nous-awwwards-revue2-build` exit 0 (5 pages, dist/de-vous-a-nous/awwwards/).
Serveur : port 4502. Captures : `shoot.mjs --crawl --nav`, 3 dossiers. Audit : 4 pages crawlées.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/de-vous-a-nous/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-awwwards-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-awwwards-revue2/de-vous-a-nous-item/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-awwwards-revue2/de-vous-a-nous-item/planche.png` |
| 404 (`__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-de-vous-a-nous-awwwards-revue2/404/planche.png` |

Les planches sont générées à 1920 px de large, 19 images chacune. Les options `--colonnes 4 --largeur 480` ont été ignorées : `scripts/planche.py` lit les valeurs des options comme des fichiers (`ignoré 4`, `ignoré 480`). Bug de `planche.py`, non corrigé (aucun fichier source modifié).

Pages de `reservation/` : présentes dans l'audit, absentes des captures (le crawl de `shoot.mjs` ne les a pas produites).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrast à revoir 7) | 0 (contrast à revoir 4) | 1 (`color-contrast`, serious, 2 nœuds) |
| CLS bureau / mobile | 0,006 / 0,016 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 72 / 1076 | 132 / 1960 | 44 / 232 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments WebGL cachés | 0 | 0 | 0 |
| Arrêts clavier (tabulation) | 12 | 12 | 3 |
| Hauteur page bureau / mobile (px) | 7350 / 6236 | n.d. | n.d. |
| FPS défilement bureau (pire trame) | 60 (17 ms) | n.d. | n.d. |

Note du rapport : les FPS bureau tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle). Le mobile tourne avec ralentissement CPU x4 et 4G lente.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 7
  - `sentence repeated 2x` « Photos : De Vous à Nous. » sur `/de-vous-a-nous/awwwards/`, `/carte/`, `/reservation/`
  - `sentence repeated 2x` « Samedi 19 h à 21 h » sur `/reservation/`
  - `sentence repeated 2x` « Dimanche 12 h à 14 h » sur `/reservation/`
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Poids de la page la plus lourde : `/de-vous-a-nous/awwwards/`, ~742 KB (HTML 5, JS 60 gz, CSS 6 gz, polices 78, images 593).

## Processus restés actifs (à arrêter)

- Serveur de test 4502 (PID 30571) : arrêté.
- Trois processus orphelins, lancés par erreur par une commande `serve.mjs --help` (PID 32312, 32317, 32750, port 4873) : `kill` refusé par le classifieur, à arrêter manuellement.
