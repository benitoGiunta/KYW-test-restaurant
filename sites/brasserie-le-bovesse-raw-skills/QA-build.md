# QA build : brasserie-le-bovesse, variante raw-skills

Faits uniquement (passe build, phase test). Source : sorties de `shoot.mjs --crawl --nav` et `audit.mjs` sur `dist/` servi en local (port 4504).

## Build

- `scripts/build-site.mjs sites/brasserie-le-bovesse-raw-skills` : exit 0, 5 pages construites (953 ms). Journal : `/home/user/KYW-test-restaurant/.logs/brasserie-le-bovesse-raw-skills-build-build.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/brasserie-le-bovesse/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-build/home/planche.png` |
| carte (`/brasserie-le-bovesse/raw-skills/carte/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-build/brasserie-le-bovesse-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-build/brasserie-le-bovesse-item/planche.png` |
| URL inexistante (`/__shoot-missing-page-…`, ajoutée par le crawl) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-build/404/planche.png` |

Chaque planche : 19 images, 1920 × 5280 px (4 colonnes, 480 px). Le script `planche.py` affiche des avertissements « ignoré 4 / ignoré 480 » (ses options sont lues comme des fichiers) ; les planches sont produites et les options appliquées.

Le crawl de l'audit annonce 4 pages ; le shoot en a photographié 2 réelles et 1 URL inexistante.

## Chiffres par page (report.json)

| Mesure | home | carte | 404 (URL inexistante) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes) | 0 | 0 | 1 règle : `color-contrast` × 2 (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe « serious » | 0 | 0 | 1 |
| Axe « needs review » (contraste) | 7 | 3 | 0 |
| LCP desktop (ms) | 88 | 80 | 32 |
| LCP mobile (ms, throttled) | 912 | 872 | 216 |
| CLS desktop | 0 | 0,009 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128 × 20) |
| Éléments masqués par réduction de mouvement | 0 | 0 | 0 |
| Clavier : focus non visible / focus invisible / piégé | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : lien d'évitement en premier | non | non | non |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 60 / — |
| Fichiers capturés | 39 | 39 | 27 |

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2
  - `site` : no robots.txt
  - `site` : no sitemap (le build produit `sitemap-index.xml` dans `dist/`, non détecté par l'audit)
- Pages crawlées : 4 ; plus lourde : `/brasserie-le-bovesse/raw-skills/maison/`, environ 679 KB (HTML 5, JS 1 gz, CSS 5 gz, polices 38, images 629).

## Fichiers

- Sorties brutes : `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-build/summary.json` et `report.json` dans chaque dossier de page.
- Journaux : `/home/user/KYW-test-restaurant/.logs/brasserie-le-bovesse-raw-skills-build-{build,shoot,audit}.log`.
- Serveur d'aperçu arrêté (PID 26897).
