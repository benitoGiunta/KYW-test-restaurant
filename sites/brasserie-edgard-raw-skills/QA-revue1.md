# QA revue 1 : brasserie-edgard / raw-skills

Faits seulement, relevés sur `dist/brasserie-edgard/raw-skills/` servi en local (`http://127.0.0.1:4504/brasserie-edgard/raw-skills/`).
Build : `scripts/build-site.mjs`, exit 0. Captures : `shoot.mjs --crawl --nav` (3 dossiers écrits : home, carte, 404 ; `maison/` et `infos/` sont crawlés par l'audit mais n'ont pas de dossier de captures).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-edgard/raw-skills/` | `.shots-brasserie-edgard-raw-skills-revue1/home/` | `.shots-brasserie-edgard-raw-skills-revue1/home/planche.png` |
| Carte `/brasserie-edgard/raw-skills/carte/` | `.shots-brasserie-edgard-raw-skills-revue1/brasserie-edgard-item/` | `.shots-brasserie-edgard-raw-skills-revue1/brasserie-edgard-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `.shots-brasserie-edgard-raw-skills-revue1/404/` | `.shots-brasserie-edgard-raw-skills-revue1/404/planche.png` |

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 : `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe needs-review (contraste) | 27 | 15 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 100 | 88 | 40 |
| LCP mobile throttlé (ms) | 1112 | 1548 | 244 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites mobile | 8 | 7 | 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 1 / 0 | 0 / 0 |
| Clavier : focus bloqué / lien d'évitement en premier | non / non | non / non | non / non |
| Hover : cibles réagissant | oui (moves, transform) | oui (color) | aucune réaction (1 cible) |
| Mouvement réduit : texte masqué / mouvement | 0 / non | 0 / non | 0 / non |

Titres h1 : « LA BRASSERIE DE MR EDGARD, À NAMUR » (accueil), « LA CARTE DE MR EDGARD » (carte), « Page introuvable » (404).

## Audit (audit.mjs)

- Résultat : **0 FAIL, 7 WARN**.
- WARN « sentence repeated 2x » (5) :
  - `/brasserie-edgard/raw-skills/` : « Tous les jours de 10 h à 22 h 30. »
  - `/carte/` : phrases de plats (tartare de bœuf, burger du chef, Al Giuseppe)
  - `/infos/` : « Tous les jours de 10 h à 22 h 30. »
- WARN site : pas de `robots.txt`, pas de `sitemap` (l'audit ne voit pas le `sitemap-index.xml` produit par le build).
- Crawl : 4 pages (accueil, carte, maison, infos). Poids le plus lourd : `/maison/`, ~463 KB, 381 images.

## Fichiers

- Journaux : `.logs/brasserie-edgard-raw-skills-revue1-build.log`, `…-shoot-ok.log`, `…-audit.log`.
- Premier essai de capture échoué (`ERR_CONNECTION_REFUSED`, serveur non lancé) ; capture refaite avec le serveur actif. Seuls les dossiers de la seconde exécution sont retenus.
- Serveur d'aperçu arrêté après l'audit.
