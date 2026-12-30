# QA revue 2 : oh-la-vache / raw-skills (faits)

Build : `dist/oh-la-vache/raw-skills/` (5 pages, sans erreur). Serveur local port 4504 (arrêté après usage).
Captures : `/home/user/KYW-test-restaurant/.shots-oh-la-vache-raw-skills-revue2/<page>/` (report.json, d-*/m-*, h-*, r-*, k-*).
Planches : `/home/user/KYW-test-restaurant/.shots-oh-la-vache-raw-skills-revue2/<page>/planche.png`.
Note : la planche a été générée sans les options `--colonnes`/`--largeur` (non reconnues par `scripts/planche.py`, qui les traite comme fichiers ; sortie 1920 x 5280, 19 images).

Pages capturées par `shoot.mjs` (3) : home, oh-la-vache-item (= /carte/), 404.
Pages non capturées : /maison/ et /infos/ (présentes dans le crawl de l'audit, pas dans les captures).

## Tableau par page

| Page | Dossier captures | Planche | Erreurs console | Requêtes en échec | Axe (violations) | CLS desk / mob | LCP desk / mob (ms) | Débordement X desk / mob | Éléments cachés (GL) desk | Cibles petites desk / mob | Clavier : arrêts / bloqué / focus invisible / sans focus visible / lien d'évitement en premier |
|---|---|---|---|---|---|---|---|---|---|---|---|
| home | home/ | home/planche.png | 0 | 0 | 0 (contrast à revoir : 12) | 0 / 0 | 80 / 1336 | non / non | 0 | 0 / 0 | 12 / non / 0 / 0 / non |
| /carte/ (oh-la-vache-item) | oh-la-vache-item/ | oh-la-vache-item/planche.png | 0 | 0 | 0 (contrast à revoir : 9) | 0 / 0 | 96 / 1736 | non / non | 0 | 0 / 0 | 12 / non / 0 / 0 / non |
| 404 | 404/ | 404/planche.png | 0 | 0 | 1 règle : color-contrast (serious, 2 nœuds) | 0 / 0 | 44 / 220 | non / non | 0 | 1 / 1 | 3 / non / 0 / 0 / non |

FPS défilement (desk / mob) : home 60 / 61 ; carte 59 / 61 ; 404 60 / 61. Pires trames : 17 ms (home, carte).
Chargement (loadMs desk / mob) : home 48 / 1312 ; carte 47 / 2381 ; 404 26 / 402.
Mode réduit (`reduced.hiddenText`) : 0 sur les trois pages.

## Audit (audit.mjs, 4 pages crawlées)

Résultat : 0 FAIL, 8 WARN.
- WARN `/oh-la-vache/raw-skills/` : 2 tirets em/en dans le texte visible.
- WARN `/oh-la-vache/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
- WARN `/oh-la-vache/raw-skills/carte/` : phrase répétée 2x « Toutes les entrées peuvent être servies en plat, avec un supplément de ».
- WARN `/oh-la-vache/raw-skills/carte/` : phrase répétée 3x « Accompagnés de frites et crudités, ou au choix : croquettes, purée, pâ… ».
- WARN `/oh-la-vache/raw-skills/maison/` : 2 tirets em/en dans le texte visible.
- WARN `/oh-la-vache/raw-skills/infos/` : 9 tirets em/en dans le texte visible.
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `dist/`; à vérifier côté chemin servi).

Poids : page la plus lourde `/maison/` ~693 KB (images 639 KB ; fonts 43 KB ; CSS 6 fichiers gz ; JS 1 fichier gz ; html 4).
