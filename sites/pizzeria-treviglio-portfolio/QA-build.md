# QA build : pizzeria-treviglio-portfolio (passe build, phase test)

Build : `scripts/build-site.mjs` exit 0, 7 pages, dist `dist/pizzeria-treviglio/portfolio/`.
Serveur local (port 4501) arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil (`/pizzeria-treviglio/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-build/home/planche.png` |
| carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-build/pizzeria-treviglio-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-build/pizzeria-treviglio-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-build/404/planche.png` |

Synthèse des captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-portfolio-build/summary.json`.
Note : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches ont été produites (1920 × 5280, 19 images chacune) avec les paramètres par défaut.

## Chiffres (report.json)

| Mesure | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| axe « needs review » | 41 | 32 | 0 |
| LCP desktop (ms) | 68 | 104 | 24 |
| LCP mobile (ms, throttled) | 1064 | 988 | 228 |
| CLS desktop | 0,002 | 0 | 0 |
| CLS mobile | 0 | 0,001 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 1 | 0 / 0 | 1 / 1 |
| FPS défilement desktop / mobile | 56 / 60 | 60 / 60 | 61 / 61 |
| Texte caché / animation réduite | 0 / non | 0 / non | 0 / non |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus non visible / invisible / piégé | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |

Notes : FPS desktop mesuré sur rendu logiciel headless (plancher, non représentatif) ; les chiffres mobiles sont ceux à retenir (4x ralentissement CPU, 4G lente).

Audit (`audit.mjs`, 6 pages crawlées) : **0 FAIL, 15 WARN**. Avertissement notable : « no sitemap » (l'audit ne trouve pas de sitemap ; le build en produit un `sitemap-index.xml`). Page la plus lourde : `/histoire/` (~566 Ko ; HTML 4, JS 62 Ko gz, CSS 7 Ko gz, polices 49, images 444).

Journaux : `.logs/pizzeria-treviglio-portfolio-build-*.log`.
