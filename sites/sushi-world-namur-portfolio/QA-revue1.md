# QA revue 1 : sushi-world-namur, variante portfolio

Faits seulement, extraits des `report.json` et du journal d'audit. Build : `dist/sushi-world-namur/portfolio/`. URL testée : `http://127.0.0.1:4501/sushi-world-namur/portfolio/` (serveur local, arrêté après contrôle).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-revue1/home/planche.png` |
| Carte (fiche article) | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-revue1/sushi-world-namur-item/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-revue1/sushi-world-namur-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-portfolio-revue1/404/planche.png` |

Note : `scripts/planche.py` ne lit pas `--colonnes` ni `--largeur` (ces options sont prises pour des fichiers et ignorées). Les trois planches sont sorties avec la mise en page par défaut, 1920 px de large, 19 images chacune.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 5 | 0 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms, élément) | 136 (img) | 60 (img) | 36 (p) |
| LCP mobile (ms, élément) | 1116 (p.etiquette) | 1016 (p.lead) | 220 (p) |
| Chargement bureau / mobile (ms) | 106 / 2867 | 77 / 2505 | 18 / 403 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS défilement bureau (pire trame) | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| Focus clavier sans contour visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Champ `skipLinkFirst` (rapport) | false | false | false |

Remarque de fait : le rapport clavier de l'accueil commence par le lien « Aller au contenu », alors que `skipLinkFirst` vaut `false`. Le champ n'est pas confirmé par la liste des arrêts.

## Audit (`audit.mjs`)

Journal : `/home/user/KYW-test-restaurant/.logs/sushi-world-namur-portfolio-revue1-audit.log`

- FAIL : 0
- WARN : 4
  1. `/sushi-world-namur/portfolio/` : phrase répétée 2 fois, « Croquez la vie à plein sushi ! »
  2. `/sushi-world-namur/portfolio/carte/` : phrase répétée 4 fois, « Plateau de la carte (voir catégorie Les plateaux) »
  3. site : pas de `robots.txt`
  4. site : pas de `sitemap`
- Audit : 5 pages explorées, poids de la page la plus lourde environ 726 Ko (images 598 Ko, polices 56 Ko, JS 61 Ko gz, CSS 6 Ko gz).

## Journaux

Build : `/home/user/KYW-test-restaurant/.logs/sushi-world-namur-portfolio-revue1-build.log` (sans erreur, 6 pages).
Captures : `/home/user/KYW-test-restaurant/.logs/sushi-world-namur-portfolio-revue1-shoot.log` (3 pages capturées).
