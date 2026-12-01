# QA build : six-boulettes / portfolio

Faits seulement (phase test, passe build). Serveur local `dist/` sur port 4501, URL `http://127.0.0.1:4501/six-boulettes/portfolio/`.

## Étapes

- Build (`scripts/build-site.mjs sites/six-boulettes-portfolio`) : exit 0, 6 pages construites, sitemap créé. Journal : `.logs/six-boulettes-portfolio-build-build.log`.
- Capture (`shoot.mjs --crawl --nav`) : exit 0. Journal : `.logs/six-boulettes-portfolio-build-shoot.log`. Une capture de la page d'accueil et de la 404 avait échoué au premier essai (serveur non démarré) ; relancée après démarrage du serveur.
- Audit (`audit.mjs`) : exit 0. Résultat : 0 FAIL, 2 WARN (`no robots.txt`, `no sitemap`). Journal : `.logs/six-boulettes-portfolio-build-audit.log`. L'audit annonce 5 pages explorées ; seules 3 pages ont un dossier de captures (voir ci-dessous).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/six-boulettes/portfolio/` | `.shots-six-boulettes-portfolio-build/home/` | `.shots-six-boulettes-portfolio-build/home/planche.png` |
| Carte `/six-boulettes/portfolio/carte/` | `.shots-six-boulettes-portfolio-build/six-boulettes-item/` | `.shots-six-boulettes-portfolio-build/six-boulettes-item/planche.png` |
| 404 (URL inexistante) | `.shots-six-boulettes-portfolio-build/404/` | `.shots-six-boulettes-portfolio-build/404/planche.png` |

Chemin des planches : planches de 19 images chacune (d-* et m-*, colonnes non appliquées : `planche.py` lit `--colonnes` et `--largeur` comme des fichiers et les ignore, largeur 1920 par défaut).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe contrast à vérifier (needs review) | 37 | 6 | 0 |
| CLS mobile | 0 | 0,001 | 0 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms) | 956 (`p.hero__baseline`) | 956 (`p.lead`) | 240 (`p`) |
| LCP desktop (ms) | 80 (`span.loader__name`) | 48 (`span.loader__name`) | 32 (`p`) |
| Débordement horizontal | non (desktop et mobile) | non (desktop et mobile) | non (desktop et mobile) |
| Cibles tactiles petites | 0 (summary) | 0 (summary) | 1 (summary) |
| Éléments de texte masqués réduits | 0 | 0 | 0 |
| Mouvement en réduction (reduced motion) | non | non | non |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piégé ; lien d'évitement en premier | non ; non | non ; non | non ; non |
| Survol : cibles testées / sans changement | 6 / 0 | 7 / 0 | 2 / 2 |

Notes du rapport : les FPS desktop sont mesurés en rendu logiciel headless (plancher, pas une mesure matérielle) ; le mobile tourne à 4x de ralentissement CPU en 4G lente.

## Lignes FAIL de l'audit

Aucune.

## Nombre de WARN de l'audit

2 (`no robots.txt`, `no sitemap`).
