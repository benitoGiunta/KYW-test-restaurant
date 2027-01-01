# QA revue 2 — de-vous-a-nous / raw-skills (faits)

Build : `sites/de-vous-a-nous-raw-skills/` → `dist/de-vous-a-nous/raw-skills/` (exit 0, 5 pages construites).
Serveur : `serve.mjs dist --port 4504`, arrêté après usage. Audit crawl : 4 pages (`/`, `/carte/`, `/maison/`, 404).
Captures : `.shots-de-vous-a-nous-raw-skills-revue2/<page>/` (`report.json`, `d-*.png`, `m-*.png`, `h-*`, `k-*`).
Planches : `.shots-de-vous-a-nous-raw-skills-revue2/<page>/planche.png` (home, de-vous-a-nous-item, 404).

Note : `shoot.mjs` a capturé 3 pages (home, de-vous-a-nous-item, 404) ; la page `/maison/` est dans le crawl de l'audit mais n'a pas de dossier de captures.

## Chiffres par page

| Page | Dossier | Console (erreurs) | Requêtes en échec | axe (violations / sérieuses) | CLS desk / mob | LCP desk / mob (ms) | Débordement X desk / mob | Éléments cachés (glHidden / hiddenText) | Clavier (skip link / focus invisible / piège) |
|---|---|---|---|---|---|---|---|---|---|
| `/de-vous-a-nous/raw-skills/` | home | 0 | 0 | 0 / 0 | 0 / 0 | 88 / 988 | non / non | [] / 0 | non / 0 / non |
| `/de-vous-a-nous/raw-skills/carte/` | de-vous-a-nous-item | 0 | 0 | 0 / 0 | 0 / 0 | 64 / 992 | non / non | [] / 0 | non / 0 / non |
| 404 (`/__shoot-missing-page-…`) | 404 | 0 | 0 | 1 règle / 1 | 0 / 0 | 40 / 244 | non / non | [] / 0 | non / 0 / non |

Détail utile :
- home : contraste non évalué (needs review) 34 ; cibles tactiles petites : « La maison et son chef » 164x18, téléphone 93x16, e-mail 227x16 ; hauteur desk 5280 px ; FPS scroll 61 ; mouvement idle : non.
- carte : contraste à vérifier 21 ; cibles petites : 01 MENU 107x18, 02 ENTRÉES 143x18, 03 PLATS 112x18, 04 DESSERTS 153x18, 05 BULLES 127x18, téléphone 93x16, e-mail 227x16 ; hauteur desk 5364 px.
- 404 : axe `color-contrast` ×2 (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4.36:1, seuil 4.5:1) ; page hors préfixe `/de-vous-a-nous/raw-skills/` (page 404 du site KYW racine).
- Mouvement réduit : moving = false sur les trois pages.
- Navigation clavier : stops home = 12 (dont « Aller au contenu » en premier, non confirmé comme skip link au sens `skipLinkFirst`=false) ; aucun focus invisible, aucun focus bloqué (stuck = false).
- Hover : 5 éléments testés par page ; shoot stdout signale noHoverChange = 2 sur la page 404 (mesure au niveau du dernier run).

## Audit (`audit.mjs`)

- 0 FAIL, 2 WARN :
  - WARN site : no robots.txt
  - WARN site : no sitemap
- Poids page la plus lourde : `/de-vous-a-nous/raw-skills/maison/` ~1108 KB (HTML 5, JS 1 gz, CSS 6 gz, fonts 52, images 1044).

## Lignes FAIL

Aucune.

## Journaux

- build : `.logs/de-vous-a-nous-raw-skills-revue2-build.log`
- shoot : `.logs/de-vous-a-nous-raw-skills-revue2-shoot.log`
- audit : `.logs/de-vous-a-nous-raw-skills-revue2-audit.log`
- planche : `.logs/de-vous-a-nous-raw-skills-revue2-planche.log` (avertissements « ignoré 4 / 480 » : `planche.py` traite les options `--colonnes`/`--largeur` comme des fichiers ; les planches sont produites avec la mise en page par défaut, 19 vignettes chacune)
