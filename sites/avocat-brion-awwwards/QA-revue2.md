# QA revue 2 — avocat-brion / awwwards (faits)

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, 6 pages, sortie `dist/avocat-brion/awwwards/`.
Serveur local : `serve.mjs dist --port 4502` (arrêté après les captures).
Captures : `shoot.mjs --crawl --nav`, 3 dossiers de page. Audit : `audit.mjs`.

## Pages

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/avocat-brion/awwwards/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-awwwards-revue2/home/planche.png` |
| Fiche « Matières » | `/avocat-brion/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-awwwards-revue2/avocat-brion-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-awwwards-revue2/avocat-brion-item/planche.png` |
| 404 | `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-brion-awwwards-revue2/404/planche.png` |

Chaque planche : 1920 × 5280 px, 19 images (d-*, m-*).

## Chiffres par page

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrast à revoir 10) | 0 (serious 0, contrast à revoir 5) | 1 règle `color-contrast`, serious, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS desktop / mobile | 0,002 / 0,003 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 252 (`p.lede`) / 2140 (`p.lede`) | 48 (`p.lede`) / 848 (`p.lede`) | 40 (`p`) / 212 (`p`) |
| Chargement desktop / mobile (ms) | 78 / 1976 | 68 / 1713 | 16 / 396 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments cachés (texte masqué) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil 128x20 ») |
| Éléments en débordement (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 9 | 3 |
| Clavier : focus invisible / sans focus visible | aucun / aucun | aucun / aucun | aucun / aucun |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : `stuck` | false | **true** | false |
| Survol (cibles testées) | 7 | 7 | 2 |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 61 / 60 |

Notes du rapport : FPS desktop mesuré en headless sur GPU logiciel ; mobile en ralentissement CPU 4x, 4G lente.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - `site` : pas de `robots.txt`
  - `site` : pas de `sitemap`
- Crawl : 5 pages. Page la plus lourde : `/avocat-brion/awwwards/`, environ 431 Ko (html 4, JS 60 gz, CSS 5 gz, polices 73, images 289).

## Lignes FAIL

Aucune ligne FAIL dans l'audit. Le rapport de capture signale en revanche une violation axe `serious` sur la page 404 (contraste, voir tableau).
