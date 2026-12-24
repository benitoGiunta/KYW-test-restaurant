# QA revue3 : paermentier-avocate, variante portfolio (avocat-v1)

Faits uniquement. Build : `dist/paermentier-avocate/portfolio/` (12 pages construites, rc 0).
Serveur local : `serve.mjs dist --port 4501`, arrêté après les captures.
Captures : `.shots-paermentier-avocate-portfolio-revue3/<page>/` ; planches : `.shots-paermentier-avocate-portfolio-revue3/<page>/planche.png`.
Journaux : `.logs/paermentier-avocate-portfolio-revue3-*.log`.

Note : le premier passage de captures a échoué (ERR_CONNECTION_REFUSED, serveur absent). Les chiffres ci-dessous viennent du second passage.

## Pages

| Page | Captures | Planche |
|---|---|---|
| home (`/paermentier-avocate/portfolio/`) | `.shots-paermentier-avocate-portfolio-revue3/home/` | `.shots-paermentier-avocate-portfolio-revue3/home/planche.png` |
| avocats (`/paermentier-avocate/portfolio/avocats/`) | `.shots-paermentier-avocate-portfolio-revue3/paermentier-avocate-item/` | `.shots-paermentier-avocate-portfolio-revue3/paermentier-avocate-item/planche.png` |
| 404 | `.shots-paermentier-avocate-portfolio-revue3/404/` | `.shots-paermentier-avocate-portfolio-revue3/404/planche.png` |

Le crawl shoot ne couvre que ces 3 pages. L'audit a crawlé 11 pages (voir plus bas).
Planches : 19 images chacune, 1920 x 5280 px. `planche.py` a ignoré `--colonnes` et `--largeur` (il ne les accepte pas).

## Chiffres par page (report.json)

| Mesure | home | avocats | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations serious | 0 | 0 | 1 (color-contrast x2 : `.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : needs review (contraste) | 12 | 5 | 0 |
| LCP desktop (ms) | 52 | 40 | 36 |
| CLS desktop | 0,007 | 0 | 0 |
| LCP mobile (ms, 4x CPU, 4G lent) | 896 | 888 | 212 |
| CLS mobile | 0,02 | 0,005 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors zone (offenders) desktop | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Hover : cibles avec changement (couleur / déplacement / pixels) | 3 / 2 / 1 | 2 / 3 / 2 | 0 cible réactive, 2 sans réaction |
| Texte masqué réduit (reduced motion) | 1 | 1 | 0 |
| Mouvement en reduced motion | non | non | non |

Note du rapport : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle). Les FPS mobile sont en 4x CPU.

## Audit (audit.mjs)

- 11 pages crawlées. Page la plus lourde : `/paermentier-avocate/portfolio/`, environ 199 Ko (html 4, JS 62 Ko gz, CSS 5 Ko gz, polices 117, images 11).
- Résultat : **0 FAIL, 3 WARN**.
- WARN 1 : `/paermentier-avocate/portfolio/matieres/reglement-collectif-de-dettes/` : titre de 71 caractères (seuil 70).
- WARN 2 : site, pas de robots.txt.
- WARN 3 : site, pas de sitemap.
