# QA revue 2 : pizzeria-treviglio, variante portfolio (faits)

Build : `dist/pizzeria-treviglio/portfolio/` (exit 0, 7 pages, sitemap créé).
Serveur local : `serve.mjs dist --port 4501`, arrêté après usage.
Captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue2/`.
Audit : `/home/user/KYW-test-restaurant/.logs/pizzeria-treviglio-portfolio-revue2-audit.log` (6 pages crawlées, 0 FAIL, 15 WARN).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/pizzeria-treviglio/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue2/home/planche.png` |
| Carte (`/pizzeria-treviglio/portfolio/carte/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue2/pizzeria-treviglio-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue2/pizzeria-treviglio-item/planche.png` |
| 404 (page absente) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-revue2/404/planche.png` |

Les planches ont été faites sans les options `--colonnes` et `--largeur` : `planche.py` ne les reconnaît pas et les lit comme des fichiers image. Chaque planche contient les 19 captures (13 bureau, 6 mobile), en largeur par défaut (1920 px).

Le shoot a crawlé 3 pages ; l'audit en a crawlé 6 (dont les pages sans capture : a-emporter, histoire, pizzas, reservation).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, impact serious) |
| Contrastes à vérifier (needs review) | 41 | 32 | 0 |
| LCP bureau (ms) | 68 | 64 | 32 |
| LCP mobile (ms) | 1120 | 1000 | 208 |
| CLS bureau / mobile | 0,001 / 0,001 | 0,001 / 0,001 | 0 / 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés gl (bureau) | 0 | 0 | 0 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non |
| Arrêts clavier | 12 | 12 | 3 |
| Texte caché en réduction de mouvement | 0 | 0 | 0 |
| Mouvement en réduction de mouvement | non | non | non |

Détails :
- 404 : violation `color-contrast` sur `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1). Cible tactile trop petite : « la page d'accueil » 128×20 px (lien de retour, bureau et mobile).
- Accueil : cible tactile trop petite bureau et mobile : aucune (le 128×20 ne concerne que la 404).

## Audit (WARN et FAIL)

FAIL : 0.

WARN : 15
- 13 répétitions de phrases (« sentence repeated ») sur 6 pages : horaires « 12:00 à 15:00, 17:30 à 22:00 » (2 à 8 fois selon la page), « 12:00 à 15:00, 17:30 à 23:00 » (2 à 4 fois), et « Un client, avis affiché sur le site de la pizzeria » (3 fois, accueil).
- `no robots.txt` (site)
- `no sitemap` (site) : alors que le build a créé `sitemap-index.xml` dans `sites/pizzeria-treviglio-portfolio/dist`.

Le journal `.logs/serve-portfolio.log` n'a pas été relu.
