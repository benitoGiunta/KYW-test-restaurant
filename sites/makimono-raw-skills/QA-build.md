# QA build : makimono · raw-skills

Build : `scripts/q.sh makimono-raw-skills-build-build` (exit 0, 5 pages, journal `.logs/makimono-raw-skills-build-build.log`).
Serveur de test : port 4504 (arrêté après captures). Captures : `.shots-makimono-raw-skills-build/`. Audit : `.logs/makimono-raw-skills-build-audit.log`.

## Pages capturées

| Page | Dossier de captures | Planche | Pages crawlées |
|---|---|---|---|
| Accueil `/makimono/raw-skills/` | `.shots-makimono-raw-skills-build/home/` | `.shots-makimono-raw-skills-build/home/planche.png` | oui |
| Carte `/makimono/raw-skills/carte/` | `.shots-makimono-raw-skills-build/makimono-item/` | `.shots-makimono-raw-skills-build/makimono-item/planche.png` | oui |
| 404 (sonde du crawler `/__shoot-missing-page-…`) | `.shots-makimono-raw-skills-build/404/` | `.shots-makimono-raw-skills-build/404/planche.png` | non (page d'erreur) |

Le crawl a relevé 4 pages ; seules 3 dossiers de captures ont été produits (accueil, carte, 404 de sonde).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; 70 contraste à vérifier) | 0 (serious 0 ; 17 contraste à vérifier) | 1 (`color-contrast`, serious, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile | 124 ms / 1328 ms | 92 ms / 1244 ms | 76 ms / 304 ms |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 0 (« la page d'accueil » 128x20) |
| Éléments cachés (GL) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier | 12 arrêts ; `skipLinkFirst` false ; focus invisible 0 ; bloqué non | 12 arrêts ; idem (0 focus invisible) | 3 arrêts ; focus visible 0 ; bloqué non |

Notes de mesure : FPS de défilement desktop 60 (worst frame 17 ms) sur GPU logiciel headless ; mobile à ralentissement CPU x4 et 4G lente.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 6 WARN**.
- WARN (4) « tirets em/en dans le texte visible » : accueil (4), carte (4), la-maison (4), infos (7).
- WARN (2) sur le site : « no robots.txt », « no sitemap ».
- Poids de page le plus lourd : `/makimono/raw-skills/carte/`, ~802 KB (html 9, JS 1 gz, CSS 6 gz, fonts 40, images 746).
