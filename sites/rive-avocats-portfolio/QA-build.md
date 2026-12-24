# QA build : rive-avocats-portfolio (avocat-v1, passe build)

Build : `scripts/build-site.mjs sites/rive-avocats-portfolio`, exit 0, 14 pages, `dist/rive-avocats/portfolio/`.
Serveur : `serve.mjs dist --port 4501`, arrêté après les captures (PID 18663).
Crawl audit : 13 pages explorées depuis `http://127.0.0.1:4501/rive-avocats/portfolio/`. Page la plus lourde : `/rive-avocats/portfolio/mentions/`, ~489 Ko.

## Pages capturées (3 sur 13, celles du shoot)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/rive-avocats/portfolio/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-build/home/planche.png` |
| Matières `/rive-avocats/portfolio/matieres/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-build/rive-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-build/rive-avocats-item/planche.png` |
| 404 (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-build/404/planche.png` |

Les planches ont 19 images chacune, de 1920 x 5280 px. Le script `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers ignorés : les planches ont été produites sans ces options.

## Chiffres par page

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 sérieuse : `color-contrast` x2 (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe : contraste à vérifier | 12 | 12 | 0 |
| LCP bureau (ms, élément) | 60 (img) | 156 (img) | 32 (p) |
| LCP mobile (ms, ralenti) | 960 (img) | 960 (img) | 208 (p) |
| CLS bureau | 0,006 | 0,01 | 0 |
| CLS mobile | 0,001 | 0,004 | 0 |
| Débordement horizontal | non (bureau et mobile) | non (bureau et mobile) | non (bureau et mobile) |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 (bureau et mobile) | 0 (bureau et mobile) | 1 bureau : « la page d'accueil » 128 x 20 ; 0 mobile |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non | non ; « body: focus left the page » en fin de tabulation |
| Survol : changement de couleur seul | 5 cibles | 2 cibles | 0 |
| Survol : aucun changement | 0 | 2 (« Rive Avocats », « Matières ») | 2 |
| Mouvement idle | oui, en haut de page | oui, en haut de page | non |
| FPS défilement bureau / mobile | 60 / 58 | 60 / 60 | 60 / 61 |

Remarques du rapport : les FPS bureau sont mesurés en headless sur GPU logiciel ; les valeurs mobiles (4x ralentissement CPU, 4G lente) sont celles qui comptent.

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 2 WARN.
- WARN « no robots.txt » (site).
- WARN « no sitemap » (site). Le build a pourtant produit `sitemap-index.xml` dans `dist/` (sortie d'`@astrojs/sitemap`).
- Poids : page la plus lourde `/rive-avocats/portfolio/mentions/`, ~489 Ko ; 316 images et 158 polices sur cette page.

## Fichiers

- Journal build : `/home/user/KYW-test-restaurant/.logs/rive-avocats-portfolio-build-build.log`
- Journal captures : `/home/user/KYW-test-restaurant/.logs/rive-avocats-portfolio-build-shoot.log`
- Journal audit : `/home/user/KYW-test-restaurant/.logs/rive-avocats-portfolio-build-audit.log`
