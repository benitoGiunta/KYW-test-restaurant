# QA revue 2 : avocats-heger, variante portfolio

Faits seulement (exécution mécanique, sans analyse de design). Build, captures et audit exécutés sur `dist/avocats-heger/portfolio/` via `scripts/q.sh`.

Note d'exécution : le serveur lancé sur le port 4501 (`serve.mjs dist`) s'est arrêté en erreur `EADDRINUSE` (port déjà occupé par un autre serveur, PID 3783, qui sert le même `dist/`). Les captures et l'audit ont été faits contre ce serveur. Le contenu servi est celui de `dist/` construit à l'étape 1.

## Build

- `scripts/build-site.mjs sites/avocats-heger-portfolio` : exit 0, 19 pages, sitemap créé. Aucune erreur.

## Captures et planches

Pages crawlées : 18 (audit). Dossiers de captures : 3 pages shootées (`shoot.mjs --crawl --nav`).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocats-heger/portfolio/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-revue2/home/planche.png` |
| Item `/honoraires/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-revue2/avocats-heger-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-revue2/avocats-heger-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-revue2/404/planche.png` |

Chaque planche : 19 images, 1920 px de large (4 colonnes × 480 px). `planche.py` affiche « ignoré » pour les valeurs des options `--colonnes`/`--largeur` ; l'image produite est correcte.

Rapport global : `/home/user/KYW-test-restaurant/.shots-avocats-heger-portfolio-revue2/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Item /honoraires/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Cibles tactiles petites | 0 | 0 | 1 (desktop, lien « la page d'accueil ») |
| Violations axe | 0 | 0 | 1 (`color-contrast` ×2 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| axe needs review (contraste) | 7 | 7 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 56 (`h1.ouverture__titre`) | 52 (`p.pesee__condition`) | 44 (`p`) |
| LCP mobile throttlé (ms) | 1004 (`p.pesee__condition`) | 1440 (`p.lead`) | 208 (`p`) |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Hero stabilisé (ms) | 2265 | 2230 | 2151 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : piège (stuck) | non | non | non |
| Survol sans changement | 0 | 2 | 2 |
| Information uniquement par la couleur | 3 | 1 | 0 |
| Texte caché réduit | 0 | 0 | 0 |
| `movingReduced` (champ brut, false) | false | false | false |
| `idleMotion` (champ brut, false) | false | false | false |

Ordre de tabulation (accueil) : lien d'évitement, « Heger Association », Honoraires, Matières, Avocats, Contact, Rendez-vous, puis les liens des matières (6). Pas de focus invisible.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 3
  - `/avocats-heger/portfolio/avocats/fauconval/` : phrase répétée 2 fois « Droit de la chasse et des dégâts de gibier »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Page la plus lourde : `/avocats-heger/portfolio/`, ~212 Ko (HTML 5, JS 6 gz, CSS 6 gz, polices 139, images 56).

## Lignes FAIL

Aucune.
