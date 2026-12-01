# QA build : la-toque-noire, variante portfolio

Faits seulement (phase test, passe build). Source : `dist/la-toque-noire/portfolio/` construit par `scripts/build-site.mjs` (exit 0, 7 pages). Serveur de test : `dist/` sur `http://127.0.0.1:4501/la-toque-noire/portfolio/` (arrêté après les captures).

## Pages et captures

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /la-toque-noire/portfolio/ | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-portfolio-build/home/planche.png` |
| Carte (dossier `la-toque-noire-item`) | /la-toque-noire/portfolio/carte/ | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-portfolio-build/la-toque-noire-item/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-portfolio-build/la-toque-noire-item/planche.png` |
| 404 (URL inexistante) | /__shoot-missing-page-… | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-la-toque-noire-portfolio-build/404/planche.png` |

Couverture : le crawl de l'audit a trouvé 6 pages (accueil, carte, pâtes, histoire, à emporter, réservation). `shoot.mjs --crawl --nav` n'a capturé que 3 dossiers (accueil, carte, 404) : **pâtes, histoire, à emporter et réservation n'ont pas de captures**. Les planches font 1920 px de large (4 colonnes de 480 px), 19 vignettes chacune. Le message « ignoré 4 / ignoré 480 » de `planche.py` vient des valeurs numériques de `--colonnes` et `--largeur` lues comme fichiers ; la mise en page est correcte.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console / requêtes en échec | 0 / 0 (`errors` vide) | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 96 | 64 | 32 |
| LCP mobile throttled (ms) | 1036 | 920 | 228 |
| CLS desktop | 0,001 | 0,001 | 0 |
| CLS mobile | 0,005 | 0,005 | non mesuré (0 déclaré) |
| Hauteur desktop / mobile (px) | 10770 / 8935 | 8636 / 8658 | 900 / 844 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 61 / n.d. |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments hors cadre (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (color-contrast, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : contrastes à revoir | 40 | 29 | 0 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : bloqué | non | non | non |
| Lien d'évitement en premier arrêt | « Aller au contenu » en 1er arrêt | idem | n.d. |
| Survol : cibles interactives testées | 7 (dont 2 changements de couleur seulement) | — | — |

Le champ `skipLinkFirst` vaut `false` sur les trois pages alors que le premier arrêt clavier de l'accueil est « Aller au contenu » ; sa signification exacte n'est pas documentée dans le rapport, à vérifier.

Vitesse mobile : `mobile.throttled` vaut `true` (4x CPU, 4G lente). Les notes du rapport précisent que le FPS desktop est une borne basse (rendu logiciel headless).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 8 WARN** (journal `.logs/la-toque-noire-portfolio-build-audit.log`).

- WARN « phrase répétée » sur 6 pages : « 12:00 à 14:30, 18:30 à 22:00 » (accueil, carte, pâtes, histoire, à emporter : 5 occurrences ; réservation : 10 occurrences).
- WARN site : pas de `robots.txt`.
- WARN site : pas de sitemap (au moment de l'audit ; `sitemap-index.xml` est pourtant créé par le build dans `dist/`).

Autres WARN : aucun.
