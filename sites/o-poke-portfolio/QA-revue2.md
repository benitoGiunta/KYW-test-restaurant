# QA revue 2 : o-poke / portfolio (phase test, rôle captures)

Build : `sites/o-poke-portfolio` → `dist/o-poke/portfolio/` (OK, exit 0, 5 pages Astro). Serveur local `serve.mjs dist --port 4501`, arrêté après usage.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/o-poke/portfolio/` | `.shots-o-poke-portfolio-revue2/home/` | `.shots-o-poke-portfolio-revue2/home/planche.png` |
| Carte `/carte/` | `.shots-o-poke-portfolio-revue2/o-poke-item/` | `.shots-o-poke-portfolio-revue2/o-poke-item/planche.png` |
| 404 | `.shots-o-poke-portfolio-revue2/404/` | `.shots-o-poke-portfolio-revue2/404/planche.png` |

Note : `planche.py` a ignoré `--colonnes 4` et `--largeur 480` (imprimé « ignoré 4 », « ignoré 480 ») et a pris les 19 images en planche 1920 x 5280 ; les réglages n'ont pas été appliqués.
Note : `shoot.mjs --crawl` a capturé 3 pages ; `audit.mjs` a crawlé 4 pages.

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | axe (violations) | LCP bureau / mobile (ms) | CLS bureau / mobile | Débordement X bureau / mobile | Cibles trop petites bureau / mobile | Focus invisible / sans focus visible | Piège clavier |
|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 (22 contrastes à vérifier) | 68 / 1068 | 0,02 / 0,046 | non / non | 0 / 0 | 0 / 0 | non |
| Carte | 0 | 0 | 0 (14 contrastes à vérifier) | 48 / 1060 | 0,004 / 0,003 | non / non | 0 / 0 | 0 / 0 | non |
| 404 | 0 | 0 | 1 serious : `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 au lieu de 4,5:1) | 40 / 216 | 0 / 0 | non / non | 1 / 1 (`la page d'accueil` 128x20) | 0 / 0 | non |

FPS défilement mobile : 60 sur les trois pages. Titre H1 : accueil « Poké bowls, bento & gyoza » ; carte « La carte » ; 404 « Page introuvable ».

## Audit (audit.mjs)

Résultat : **0 FAIL, 8 WARN**.

- WARN répétition de phrase (6) : « Horaires du jour Midi et soir, du mercredi au dimanche Marché Saint-Ré… » sur `/`, `/carte/`, `/commander/`, `/contact/` (2 fois chacun) ; « 11:30 à 14:15, 17:30 à 21:15 » sur `/` et `/contact/` (5 fois chacun).
- WARN `site` : pas de `robots.txt`.
- WARN `site` : pas de `sitemap`.

Note : `audit.mjs` ne trouve pas `sitemap-index.xml` (généré par `@astrojs/sitemap` dans `dist/`) : WARN « no sitemap » à la racine du serveur.
