# QA revue 1 : carre-d-herbes / raw-skills

Faits uniquement (build, captures, audit). Serveur local `dist/`, port 4504, base `/carre-d-herbes/raw-skills/`.
Build : OK (5 pages, `dist/carre-d-herbes/raw-skills/`). Journal : `.logs/carre-d-herbes-raw-skills-revue1-build.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/carre-d-herbes/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-revue1/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-revue1/carre-d-herbes-item/` | `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-revue1/carre-d-herbes-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-revue1/404/planche.png` |

Chaque planche : 19 images, 1920 x 5280 px (4 colonnes x 480 px). Note : `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; le résultat a bien la largeur demandée.

Pages non capturées par `shoot.mjs` mais crawlées par l'audit : `/carte/` est capturée sous `carre-d-herbes-item` ; `/maison/` et `/infos/` n'ont pas de dossier de captures.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (desktop) | 0 (serious 0, contrast à revoir 1) | 0 (serious 0, contrast à revoir 1) | 1 serious : `color-contrast`, 2 nœuds (`.kyw-footer__note`, `span` : #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 120 (img) | 92 (img) | 32 (p) |
| LCP mobile (ms, élément) | 1168 (img) | 1184 (img) | 224 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles < seuil desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| FPS scroll desktop / mobile | 60 / 61 | 61 / 61 | n.d. |
| Chargement desktop / mobile (ms) | 42 / 1130 | 48 / 1135 | n.d. |
| Titre h1 | « Carré d’herbes, table de saison à Wépion » | « Deux à cinq assiettes, au fil de la saison » | « Page introuvable » |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Lien d'évitement en premier arrêt (`skipLinkFirst`) | false | false | false |

Notes des rapports : FPS desktop mesuré sur GPU logiciel (plancher, non représentatif) ; mobile en ralentissement CPU x4 et 4G lente.

Sur l'accueil, le premier arrêt de tabulation est « Aller au contenu » ; le champ `skipLinkFirst` vaut pourtant false (valeur brute du rapport, non interprétée).

Fichiers : `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-revue1/<page>/report.json`.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 5 WARN**. 4 pages crawlées (accueil, carte, maison, infos), poids le plus lourd : `/maison/` ~1537 Ko.

WARN :
1. `/infos/` : 7 tirets em/en dans le texte visible.
2. site : pas de `robots.txt`.
3. site : pas de `sitemap`.
4. `/maison/` : image 635 Ko (`_astro/05-parc-potager.BM5PwNiw_1daMkY.webp`), compression AVIF/WebP possible.
5. `/infos/` : image 602 Ko (`_astro/07-terrasse-table.DlVKGsvt_2wiWSP.we`), compression AVIF/WebP possible.

Observation hors audit : le rapport de la 404 contient une violation axe `color-contrast` de sévérité serious (voir tableau) ; l'audit ne la remonte pas en FAIL.

## Journaux

- Build : `.logs/carre-d-herbes-raw-skills-revue1-build.log`
- Captures : `.logs/carre-d-herbes-raw-skills-revue1-shoot.log`
- Audit : `.logs/carre-d-herbes-raw-skills-revue1-audit.log`
- Planches : `.logs/carre-d-herbes-raw-skills-revue1-planche-{home,carre-d-herbes-item,404}.log`

Serveur arrêté (PID 29951, `.logs/serve-raw-skills.pid`). Aucun fichier source modifié, aucun commit.
