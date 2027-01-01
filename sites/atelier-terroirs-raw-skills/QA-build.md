# QA build : atelier-terroirs / raw-skills

Étapes : build (exit 0, 5 pages), serveur de prévisualisation sur le port 4504 (arrêté après usage), captures `shoot.mjs --crawl --nav`, audit `audit.mjs`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/atelier-terroirs/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-build/home/planche.png` |
| Carte `/atelier-terroirs/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-build/atelier-terroirs-item/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-build/atelier-terroirs-item/planche.png` |
| Page 404 de contrôle (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-build/404/planche.png` |

Remarque : le crawl de `shoot.mjs` a capturé 3 pages (dont la 404 de contrôle). Les pages `/atelier/` et `/infos/` sont listées par l'audit mais n'ont pas de dossier de captures.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 de contrôle |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (color-contrast) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 56 / 900 | 40 / 1336 | 36 / 216 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordants | 0 | 0 | 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Texte masqué (reduced motion) | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : piégé | non | non | non |
| Lien d'évitement premier | non | non | non |

Détail : sur l'Accueil, le premier arrêt clavier est bien « Aller au contenu » (lien d'évitement présent), mais `skipLinkFirst` vaut `false` dans le rapport : à vérifier dans le code du rapport avant de conclure.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 10

Détail des WARN :
- `twitter:card` absent sur 4 pages : `/`, `/carte/`, `/atelier/`, `/infos/`.
- Tirets cadratins ou demi-cadratins dans le texte visible : 5 sur `/`, 5 sur `/carte/`, 5 sur `/atelier/`, 11 sur `/infos/`.
- `site` : pas de `robots.txt`.
- `site` : pas de `sitemap`.

Poids de la page la plus lourde (`/atelier/`) : environ 509 Ko (HTML 5, JS 1 gz, CSS 5 gz, polices 43, images 455).

## Fichiers

- Journaux : `.logs/atelier-terroirs-raw-skills-build-build.log`, `.logs/atelier-terroirs-raw-skills-build-shoot.log`, `.logs/atelier-terroirs-raw-skills-build-audit.log`.
- Serveur arrêté (PID 27315).
- Aucun fichier source modifié, aucun commit.
