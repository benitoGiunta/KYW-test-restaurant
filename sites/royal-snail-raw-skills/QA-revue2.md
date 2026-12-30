# QA revue 2 — royal-snail / raw-skills (faits)

Build : `sites/royal-snail-raw-skills` → `dist/royal-snail/raw-skills/` (exit 0, 5 pages).
Serveur local : port 4504, arrêté après capture.
Journaux : `.logs/royal-snail-raw-skills-revue2-{build,shoot,audit}.log`.

## Captures et planches

Pages capturées par `shoot.mjs --crawl --nav` : 3 dossiers (l'audit a crawlé 4 pages : `/`, `/carte/`, `/la-table/`, `/infos/`). Pas de capture pour `/la-table/` ni `/infos/`.

| Page | Dossier de captures | Planche |
|---|---|---|
| `/royal-snail/raw-skills/` (accueil) | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue2/home/planche.png` |
| `/royal-snail/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue2/royal-snail-item/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue2/royal-snail-item/planche.png` |
| 404 (`__shoot-missing-page`) | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-raw-skills-revue2/404/planche.png` |

Rapports : `<dossier>/report.json` dans chaque dossier.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop / mobile (ms) | 96 / 848 | 60 / 848 | 32 / 236 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments WebGL cachés | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 1 / 1 | 1 / 1 | 1 / 1 |
| Temps de chargement desktop / mobile (ms) | 46 / 791 | 28 / 777 (mobile) | 19 / 419 (mobile) |
| Axe : violations | 0 | 0 | 1 (serious, `color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : à vérifier (contraste) | 12 | 3 | 0 |
| Clavier : focus visible manquant / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Lien d'évitement en premier | non | non | non |

Les FPS de défilement sont 60–61 (desktop, rendu logiciel) et 60 (mobile). Le pire cadre est de 17 ms.

Note du rapport : le FPS desktop tourne en rendu logiciel, à lire comme un plancher. Le mobile est à 4× de ralentissement CPU, ce sont ces chiffres qui comptent.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 7 WARN**. Pages crawlées : 4. Page la plus lourde : `/royal-snail/raw-skills/infos/` (environ 460 Ko ; 4 HTML, 1 JS gz, 5 CSS gz, 51 polices, 399 images).

WARN :
1. `/royal-snail/raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/royal-snail/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
3. `/royal-snail/raw-skills/la-table/` : 2 tirets em/en dans le texte visible.
4. `/royal-snail/raw-skills/infos/` : 11 tirets em/en dans le texte visible.
5. `/royal-snail/raw-skills/infos/` : phrase répétée 2 fois : « Instagram (nouvel onglet) Facebook (nouvel onglet) ».
6. site : pas de `robots.txt`.
7. site : pas de `sitemap`.

## Fichiers source

Aucun fichier source modifié. Aucun commit.
