# QA revue 2 — avocat-boudry, variante awwwards (avocat-v1)

Faits uniquement : build, captures (`shoot.mjs --crawl --nav`), audit (`audit.mjs`) sur `http://127.0.0.1:4502/avocat-boudry/awwwards/` (serveur local sur `dist/`).

## Build

- `scripts/q.sh avocat-boudry-awwwards-revue2-build` : exit 0, 7 pages construites (404, cabinet, honoraires, index, matieres, mentions, rendez-vous), sitemap-index.xml créé.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue2/home/planche.png` |
| Matières (item) | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue2/avocat-boudry-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue2/avocat-boudry-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-boudry-awwwards-revue2/404/planche.png` |

Planches générées avec `scripts/planche.py` (19 images chacune, 1920 x 5280 px). Les options `--colonnes` et `--largeur` ne sont pas reconnues par le script (ses arguments sont lus par position) : les planches sont sorties avec les réglages par défaut.

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 16 | 14 | 0 |
| CLS desktop / mobile | 0,001 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 48 (span) | 72 (h1.display) | 24 (p) |
| LCP mobile (ms, élément) | 852 (p.lead) | 828 (p.lead) | 216 (p) |
| Chargement desktop / mobile (ms) | 80 / 1649 | 62 / 1655 | 11 / 403 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Petites cibles desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments hors champ desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché (reduced-motion) | 0 | 0 | 0 |
| Clavier : focus sans contour visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué | non | non | non (focus quitte la page après 2 arrêts) |
| Lien d'évitement en premier | non | non | non |

Note : pour l'accueil et la page Matières, le lien d'évitement « Aller au contenu » est bien le premier arrêt clavier du point de vue du relevé (champ `skipLinkFirst` à `false` dans le rapport : le relevé ne le reconnaît pas comme premier arrêt).

## Audit (audit.mjs)

- 6 pages explorées depuis la page d'accueil.
- Résultat : **0 FAIL, 2 WARN**.
- WARN site : « no robots.txt »
- WARN site : « no sitemap » (le build a pourtant créé `sitemap-index.xml` dans `dist/`)
- Page la plus lourde : `/avocat-boudry/awwwards/honoraires/`, ~135 KB (HTML 5, JS 60 gz, CSS 5 gz, fonts 55, images 11).

## Lignes FAIL

Aucune au niveau audit. Côté captures : une violation axe serious (`color-contrast`) sur la page 404 uniquement.
