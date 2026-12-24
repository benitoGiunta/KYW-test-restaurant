# QA build : humblet-avocats / portfolio (faits uniquement)

Build : `scripts/build-site.mjs sites/humblet-avocats-portfolio` → exit 0, 18 pages, `dist/humblet-avocats/portfolio/`.
Serveur local : `serve.mjs dist --port 4501`, arrêté après contrôle.
Captures : `.shots-humblet-avocats-portfolio-build/` (dossiers `home`, `humblet-avocats-item`, `404`, chacun avec `report.json` et `d-*.png` / `m-*.png`). Le crawl (`--crawl --nav`) a visité 17 pages ; le shoot a retenu 3 dossiers.

## Planches

- `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-build/home/planche.png` (19 images)
- `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-build/humblet-avocats-item/planche.png` (19 images)
- `/home/user/KYW-test-restaurant/.shots-humblet-avocats-portfolio-build/404/planche.png` (19 images)

Remarque : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré »). Les trois planches sont sorties à 1920 px de large, avec les réglages par défaut.

## Chiffres par page

| Mesure | home `/` | `/matieres/` (humblet-avocats-item) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe : violations | 0 | 0 | 1 (color-contrast, serious) |
| axe : contrastNeedsReview | 243 | n/d | n/d |
| CLS desktop / mobile | 0 / 0,024 | 0 / 0,001 | 0 / 0 |
| LCP desktop (ms, élément) | 144 (h1) | 144 (h1) | 28 (p) |
| LCP mobile (ms, élément) | 876 (h1) | 864 (span.ligne__detail) | 204 (p) |
| Temps de chargement desktop / mobile (ms) | 126 / 2145 | n/d | n/d |
| FPS scroll desktop / mobile | 60 / 60 | n/d | n/d |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | desktop 8 (17×22, « § 1 » à « § 7 » et « § 1 ») ; mobile 1 (« X » 9×45) | desktop 1 (« X » 9×45) ; mobile 1 (« X » 9×45) | 1 (« la page d'accueil » 128×20) |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piégé (stuck) / lien d'évitement en premier | non / non | non / non | non / non |
| Hover : cibles testées | 5+ (réaction : moves ou pixels) | 7+ (réaction : moves, pixels ou none) | n/d |
| Mouvement réduit : texte caché / mouvement | 0 / non | n/d | n/d |

Violation 404 : `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1), 1 nœud.

## Audit (`audit.mjs`, log `.logs/humblet-avocats-portfolio-build-audit.log`)

- FAIL : 0
- WARN : 14
  - « sentence repeated » : séquence « § 1 … § 7 » (1 fois, page d'accueil) ; phrases répétées 2 fois sur la page `/matieres/` et `/contact/`, notamment les horaires (« 8 h 30 à 12 h 30, 14 h à 18 h », etc.) et « En cas de litige… » ; « La médiation est un mode amiable… ».
  - `/humblet-avocats/portfolio/contact/` : le titre saute de h1 à h3.
  - Site : pas de robots.txt ; pas de sitemap (au moment de l'audit, sitemap-index.xml est généré par le build dans `sites/humblet-avocats-portfolio/dist`).
- Poids le plus élevé : `/humblet-avocats/portfolio/contact/`, environ 415 Ko (HTML 3, JS 7 gz, CSS 5 gz, polices 142, images 257).
