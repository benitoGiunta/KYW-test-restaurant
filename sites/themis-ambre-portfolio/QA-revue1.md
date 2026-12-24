# QA revue 1 : themis-ambre portfolio (faits)

Build : `dist/themis-ambre/portfolio/` (16 pages, exit 0). Serveur local : 127.0.0.1:4501, arrêté.
Captures : `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue1/`

## Pages capturées (shoot --crawl --nav)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/themis-ambre/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue1/home/planche.png` |
| Liste des matières (`/themis-ambre/portfolio/matieres/`) | `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue1/themis-ambre-item/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue1/themis-ambre-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-portfolio-revue1/404/planche.png` |

Planches : `scripts/planche.py` a reçu les options `--colonnes 4 --largeur 480` comme noms de fichiers (ignorées) ; chaque planche fait 1920 x 5280 px, 19 images (d-* et m-* réunis).

## Mesures par page (report.json)

| Métrique | Accueil | Fiche matière | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 serious) | 0 (0 serious) | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1) |
| Contrastes à vérifier (needs review) | 113 | 54 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0,001 | 0 / 0 |
| LCP desktop (ms) | 112 (h1) | 68 (h1) | 32 (p) |
| LCP mobile (ms) | 912 (p) | 924 (h1) | 208 (p) |
| Hauteur desktop / mobile (px) | 3640 / 5174 | 1638 / 1806 | 900 / 844 |
| Texte caché (reduced.hiddenText) | 0 | 0 | 0 |
| Cibles hover sans changement (react none) | 0 / 7 | 1 / 7 | 2 / 2 |
| Parcours clavier : arrêts | 12 | 12 | 3 (focus sort de la page après « Réalisé par ») |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier (skipLinkFirst) | false | false | false |
| Clavier bloqué (stuck) | false | false | false |
| FPS scroll desktop / pire trame | 60 / 17 ms | voir report.json | voir report.json |

Note : sur l'accueil et la fiche, le premier arrêt clavier est bien le lien « Aller au contenu » ; le champ `skipLinkFirst` vaut pourtant false dans le rapport (champ brut, non interprété ici).
Débordement horizontal : aucun champ de débordement dans les report.json ; non mesuré par cet outil.

## Audit (audit.mjs sur http://127.0.0.1:4501/themis-ambre/portfolio/)

- FAIL : 0
- WARN : 3
  - Phrase répétée 4 fois : « § 1 § 2 § 3 § 4 § 5 » (sur `/themis-ambre/portfolio/`)
  - Pas de robots.txt (site)
  - Pas de sitemap (site ; le build a pourtant créé `sitemap-index.xml` dans `dist/`)
- 15 pages explorées par l'audit ; 3 pages capturées par shoot.
- Poids de la page la plus lourde : ~298 Ko (HTML 4, JS 8 gz, CSS 6 gz, polices 142, images 137).

## Journaux

Build : `.logs/themis-ambre-portfolio-revue1-build.log`. Shoot : `.logs/themis-ambre-portfolio-revue1-shoot.log`. Audit : `.logs/themis-ambre-portfolio-revue1-audit.log`.
