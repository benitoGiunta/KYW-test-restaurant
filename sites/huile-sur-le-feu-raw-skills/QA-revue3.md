# QA revue 3 : huile-sur-le-feu, variante raw-skills

Faits extraits des `report.json` et du journal d'audit. Pas d'analyse de design.

Build : `scripts/q.sh huile-sur-le-feu-raw-skills-revue3-build` exit 0, 5 pages construites.
Serveur : `dist` sur `http://127.0.0.1:4504/`, arrêté après captures.

## Dossiers de captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| `/huile-sur-le-feu/raw-skills/` (accueil) | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue3/home/planche.png` |
| `/huile-sur-le-feu/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue3/huile-sur-le-feu-item/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue3/huile-sur-le-feu-item/planche.png` |
| Page 404 (`/__shoot-missing-page-…`, sonde du crawl) | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue3/404/planche.png` |

Chaque planche : 19 images (13 d-*, 6 m-*), 1920 x 5280 px. Les options `--colonnes` et `--largeur` n'ont pas été prises en compte par `planche.py` (elles ont été lues comme fichiers, avertissement « ignoré »). Les planches ont été produites avec la taille par défaut.

Crawl shoot : 3 dossiers de pages. Crawl audit : 4 pages (`/`, `/carte/`, `/maison/`, `/infos/`). Les dossiers `maison` et `infos` n'ont pas de captures dans `.shots-…-revue3/`.

## Chiffres par page (desktop / mobile)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 règle serious : color-contrast (2 nœuds, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe contrastNeedsReview | 29 | 149 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 136 | 120 | 56 |
| LCP mobile (ms) | 936 | 1040 | 240 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments cachés (glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : focus non visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement premier | non | non | non |
| Hover sans changement (react=none) | 0 | 0 | 2 |
| Mouvement au repos | non | non | non |

Mesures de fluidité : FPS de défilement 60 à 61 (desktop), 59 à 60 (mobile) sur les trois pages. Pire frame : 17 ms, sauf accueil mobile (50 ms) et carte mobile (33 ms).

## Audit (audit.mjs)

Résultat : `0 FAIL, 8 WARN`. Aucune ligne FAIL.

WARN :
1. `/huile-sur-le-feu/raw-skills/` : 4 tirets em/en dans le texte visible.
2. `/huile-sur-le-feu/raw-skills/` : phrase répétée 2 fois, « Du mardi au samedi, 12 h – 14 h 30 et 18 h – 21 h 15. »
3. `/huile-sur-le-feu/raw-skills/` : phrase répétée 2 fois, « Fermé le lundi et le dimanche. »
4. `/huile-sur-le-feu/raw-skills/carte/` : 2 tirets em/en.
5. `/huile-sur-le-feu/raw-skills/maison/` : 2 tirets em/en.
6. `/huile-sur-le-feu/raw-skills/infos/` : 12 tirets em/en.
7. site : pas de robots.txt.
8. site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `sites/huile-sur-le-feu-raw-skills/dist`, ce que l'audit ne voit pas sur le serveur lancé depuis `dist` racine).

Poids de la page la plus lourde : `/carte/`, environ 813 Ko (HTML 7, JS 1 gz, CSS 6 gz, polices 45, images 754).

Journal complet : `/home/user/KYW-test-restaurant/.logs/huile-sur-le-feu-raw-skills-revue3-audit.log`.

## Fichiers non modifiés

Aucun fichier source modifié. Aucun commit.
