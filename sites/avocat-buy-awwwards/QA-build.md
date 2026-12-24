# QA build : avocat-buy-awwwards (variante awwwards)

Build : `scripts/q.sh avocat-buy-awwwards-build-build node scripts/build-site.mjs sites/avocat-buy-awwwards` : exit 0, 7 pages construites, sitemap-index.xml créé. Sortie : `dist/avocat-buy/awwwards/`.
Serveur de contrôle : `serve.mjs dist --port 4502` (arrêté après les captures).

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-buy/awwwards/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-build/home/planche.png` |
| Matières `/avocat-buy/awwwards/matieres/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-build/avocat-buy-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-build/avocat-buy-item/planche.png` |
| Sonde 404 (`__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-awwwards-build/404/planche.png` |

Le crawl a trouvé 6 pages (audit). Le shoot a couvert 3 entrées : accueil, une fiche matière, la sonde 404.

## Chiffres (report.json)

| Mesure | Accueil | Matières | Sonde 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe : violations graves (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| axe : contrastes à vérifier | 15 | 38 | 0 |
| LCP bureau (ms) | 72 | 60 | 32 |
| CLS bureau | 0 | 0 | 0 |
| LCP mobile (ms, 4x CPU, 4G lente) | 916 | 828 | 208 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (glHidden) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 bureau / 0 mobile | 0 / 0 | 1 bureau (« la page d'accueil » 128x20) / 1 mobile |
| FPS défilement bureau / mobile (pire trame) | 60 / 60 (pire 17 ms mobile) | 60 / 60 (17 ms) | 60 / 60 (17 ms) |
| Arrêts clavier (tabulation) | 12 | 12 | 3 |
| Lien d'évitement en premier arrêt | non | non | non |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier bloqué | non | non | non |
| Survol (cibles réactives) | 7 | 7 | 2 |
| Hauteur de page bureau / mobile (px) | 3011 / 3610 | 2800 / 3450 | 900 / 844 |

Le lien « Aller au contenu » est le premier arrêt clavier (sur l'accueil et Matières), mais le champ `skipLinkFirst` de l'outil vaut `false`.

## Audit (`audit.mjs`)

- Crawl : 6 pages. Page la plus lourde : `/avocat-buy/awwwards/`, environ 280 Ko (html 3, JS 60 gz, CSS 4 gz, polices 84, images 129).
- Résultat : **0 FAIL, 2 WARN**.
- WARN : `site` « no robots.txt » ; `site` « no sitemap » (le build produit pourtant `sitemap-index.xml` ; l'audit ne le reconnaît pas).

## Journaux

- Build : `.logs/avocat-buy-awwwards-build-build.log`
- Captures : `.logs/avocat-buy-awwwards-build-shoot.log`
- Audit : `.logs/avocat-buy-awwwards-build-audit.log`
