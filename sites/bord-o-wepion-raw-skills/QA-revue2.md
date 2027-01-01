# QA revue 2 : bord-o-wepion, variante raw-skills

Faits mesurés sur le build `sites/bord-o-wepion-raw-skills/dist/` servi en local (port 4504, arrêté ensuite).
Aucun fichier source modifié. Journaux complets dans `.logs/bord-o-wepion-raw-skills-revue2-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/`) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-revue2/bord-o-wepion-item/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-revue2/bord-o-wepion-item/planche.png` |
| 404 (page absente) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-revue2/404/planche.png` |

Chaque dossier contient `report.json`, les captures `d-*` (bureau), `m-*` (mobile), `h-*` (survol), `k-*` (focus clavier), `r-*` (mouvement réduit). Les planches couvrent les captures `d-*` et `m-*` (19 images par planche, 4 colonnes). Le dossier `maison` et `infos` ne sont pas capturés (crawl audit seulement).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contrastes à vérifier (axe) | 63 | 112 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 108 (`img.scene__photo`) | 92 (`img`) | 44 (`p`) |
| LCP mobile (ms) | 884 (`img.scene__photo`) | 1076 (`img`) | 240 (`p`) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordant bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 2 / 2 | 2 / 2 | 1 / 1 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Piège clavier | non | non | non |
| Arrêts de tabulation | 12 | 12 | 3 |
| H1 | « Brasserie au bord de la Meuse, à Wépion » | « La carte de la brasserie » | « Page introuvable » |

Remarques portées par les rapports : FPS bureau mesuré sur GPU logiciel headless (plancher, non représentatif) ; mobile mesuré avec ralentissement CPU x4 et 4G lente.

## Audit (audit.mjs)

Résultat : **0 FAIL, 6 WARN**.

WARN :
- `/bord-o-wepion/raw-skills/` : 2 tirets em/en dans le texte visible
- `/bord-o-wepion/raw-skills/carte/` : 3 tirets em/en
- `/bord-o-wepion/raw-skills/maison/` : 2 tirets em/en
- `/bord-o-wepion/raw-skills/infos/` : 15 tirets em/en
- site : pas de `robots.txt`
- site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `dist/`, à vérifier)

Audit : 4 pages explorées ; page la plus lourde `/maison/` (~992 Ko ; html 6, JS 1 gz, CSS 4 gz, polices 41, images 940).

## Fichiers produits

- `/home/user/KYW-test-restaurant/sites/bord-o-wepion-raw-skills/QA-revue2.md` (ce fichier)
- `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-revue2/` (captures, planches, `summary.json`)
