# QA revue 2 — lunch-garden / raw-skills

Faits extraits des `report.json` (captures `--crawl --nav`) et de l'audit `audit.mjs` sur `http://127.0.0.1:4504/lunch-garden/raw-skills/` (build `dist/lunch-garden/raw-skills/`). Aucune analyse de design.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/lunch-garden/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue2/home/planche.png` |
| La carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue2/lunch-garden-item/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue2/lunch-garden-item/planche.png` |
| Page 404 (sonde `__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue2/404/planche.png` |

Index des captures : `/home/user/KYW-test-restaurant/.shots-lunch-garden-raw-skills-revue2/summary.json`. Chaque planche fait 1920 x 5280 px, 19 vignettes.

## Chiffres par page

| Indicateur | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| À vérifier (axe contraste) | 2 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 112 | 56 | 32 |
| LCP mobile (ms, throttled) | 1072 | 896 | 224 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (glHidden) desktop | 0 | 0 | 0 |
| Focus clavier : sans focus visible / focus invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier (`skipLinkFirst`) | false | false | false |
| Fps au scroll (desktop) | 60 (pire trame 17 ms) | — | — |

Notes :
- Accueil : H1 « La brasserie familiale de Jambes » ; titre « Lunch Garden Jambes, la brasserie familiale ».
- La carte : H1 « La carte, du matin au soir » ; LCP sur `h1#titre` (desktop).
- Accueil, clavier : premier arrêt de tabulation « Aller au contenu » ; `skipLinkFirst` reste à false dans le rapport.
- 404 : titre « Page introuvable · KYW » ; H1 « Page introuvable ».

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 6 WARN**.
- WARN :
  1. `/lunch-garden/raw-skills/` : 1 tiret cadratin ou demi-cadratin dans le texte visible
  2. `/lunch-garden/raw-skills/carte/` : 3 tirets (même règle)
  3. `/lunch-garden/raw-skills/maison/` : 1 tiret (même règle)
  4. `/lunch-garden/raw-skills/infos/` : 1 tiret (même règle)
  5. `site` : pas de robots.txt
  6. `site` : pas de sitemap

Audit : 4 pages explorées ; page la plus lourde `/lunch-garden/raw-skills/` (~646 KB ; HTML 15, JS 1 gz, CSS 6 gz, polices 38, images 587).

Note : la sonde 404 est une page de capture hors site (`__shoot-missing-page`). Le FAIL axe `color-contrast` ne touche que cette page 404 ; les pages de contenu n'ont aucune violation axe.

## Étapes

- Build : exit 0 (`dist/lunch-garden/raw-skills/`), journal `/home/user/KYW-test-restaurant/.logs/lunch-garden-raw-skills-revue2-build.log`.
- Serveur 4504 : démarré puis arrêté (PID 10525 tué).
- Capture : 3 dossiers de pages ; journal `/home/user/KYW-test-restaurant/.logs/lunch-garden-raw-skills-revue2-shoot.log`.
- Audit : journal `/home/user/KYW-test-restaurant/.logs/lunch-garden-raw-skills-revue2-audit.log`.
