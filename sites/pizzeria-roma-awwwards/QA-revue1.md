# QA revue 1 : pizzeria-roma-awwwards

Faits seulement, extraits des report.json et de l'audit. Aucune analyse de design. Build, captures et audit lancés le 01/12/2026 sur `dist/pizzeria-roma/awwwards/` servi en local (port 4502, arrêté ensuite).

## Pages capturées

Le crawl de l'audit trouve 4 pages. Le shoot en a capturé 3 (`home`, `pizzeria-roma-item`, `404`). La page `reservation/` n'a pas de dossier de captures.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizzeria-roma/awwwards/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue1/home/planche.png` |
| Carte `/pizzeria-roma/awwwards/carte/` (item) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue1/pizzeria-roma-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue1/pizzeria-roma-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue1/404/planche.png` |

Résumé des captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-awwwards-revue1/summary.json`.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte (item) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes gravités) | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrast à vérifier (axe needs review) | 11 | 14 | 0 |
| LCP desktop (ms) | 60 (`img.cadran__img`) | 392 (`p.page-tete__lede`) | 48 (`p`) |
| LCP mobile (ms) | 960 (`img.cadran__img`) | 1912 (`p.page-tete__lede`) | 224 (`p`) |
| CLS desktop | 0 | 0,002 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Cibles tactiles trop petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (`la page d'accueil 128x20`) |
| Éléments offenders mobile | 0 | 0 | 0 |
| Éléments cachés | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol : éléments sans changement | 0 | 0 | 2 |
| Survol : éléments couverts | 0 | 0 | 0 |
| Survol : changement de couleur seul | 5 | 4 | 0 |
| FPS défilement mobile (accueil) | 60 (pire trame 17 ms) | non extrait | non extrait |
| FPS défilement desktop (accueil) | 60 (pire trame 17 ms) | non extrait | non extrait |

Notes du rapport : les FPS desktop tournent en headless sur GPU logiciel ; les vitals mobiles sont à 4x de ralentissement CPU, slow 4G.

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 3 WARN. Log : `/home/user/KYW-test-restaurant/.logs/pizzeria-roma-awwwards-revue1-audit.log`.

- WARN `/pizzeria-roma/awwwards/reservation/` : phrase répétée 2 fois, « 11 h 30 à 14 h et 18 h à 22 h ».
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap.

Poids : page la plus lourde `/pizzeria-roma/awwwards/carte/`, environ 322 KB ; HTML 6, JS 61 (gz), CSS 6 (gz), polices 54, images 196.

## Journal de build

Build OK (exit 0), 5 pages construites en 1,27 s. Journal : `/home/user/KYW-test-restaurant/.logs/pizzeria-roma-awwwards-revue1-build.log`.

## Remarques d'outil

- `scripts/planche.py` lit `--colonnes 4 --largeur 480` comme des fichiers et affiche « ignoré » pour les deux valeurs. Les planches sont produites correctement (1920 px de large, 19 vignettes chacune).
- Le serveur lancé dans un appel Bash s'arrête à la fin de l'appel ; il a été relancé en détaché (`setsid nohup`) et vérifié (HTTP 200) avant les captures.
