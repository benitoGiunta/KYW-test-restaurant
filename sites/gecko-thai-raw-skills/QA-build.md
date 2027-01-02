# QA build : gecko-thai · raw-skills

Passe : build · Phase : test · Site : `sites/gecko-thai-raw-skills/` · Sortie : `dist/gecko-thai/raw-skills/`
Serveur de test : `http://127.0.0.1:4504/gecko-thai/raw-skills/` (arrêté après les captures)

## Build

- `scripts/q.sh gecko-thai-raw-skills-build-build node scripts/build-site.mjs sites/gecko-thai-raw-skills` : exit 0.
- Journal : `.logs/gecko-thai-raw-skills-build-build.log`
- Sortie : 5 pages construites en 1,08 s, sitemap-index.xml créé.

## Captures et planches

| Page | Dossier des captures | Planche |
|---|---|---|
| Accueil `/gecko-thai/raw-skills/` | `.shots-gecko-thai-raw-skills-build/home/` | `.shots-gecko-thai-raw-skills-build/home/planche.png` |
| Carte `/gecko-thai/raw-skills/carte/` | `.shots-gecko-thai-raw-skills-build/gecko-thai-item/` | `.shots-gecko-thai-raw-skills-build/gecko-thai-item/planche.png` |
| Page 404 (contrôle automatique du shoot) | `.shots-gecko-thai-raw-skills-build/404/` | `.shots-gecko-thai-raw-skills-build/404/planche.png` |

Résumé global : `.shots-gecko-thai-raw-skills-build/summary.json`.
Le crawl a trouvé 4 pages (accueil, carte, infos, et une page de test). Le dossier `404` n'est pas une page du site.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (sérieuse, `color-contrast`, 2 nœuds) |
| Contraste à vérifier (axe needs-review) | 20 | 15 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 120 | 116 | 36 |
| LCP mobile (ms) | 896 | 956 | 228 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll desktop / mobile (pire trame ms) | 60 (17) / 60 (17) | 60 (33) / 60 (17) | 61 (17) / 61 (17) |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / bloqué | aucun / non | aucun / non | aucun ; focus quitte la page après « Réalisé par » |

Notes du rapport : le FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure réelle). Les chiffres mobiles se lisent en 4x CPU slowdown et slow 4G.

## Audit (`audit.mjs`, 4 pages crawlées, poids max ~378 KB)

- Compteur : **0 FAIL, 27 WARN**. Journal : `.logs/gecko-thai-raw-skills-build-audit.log`.
- Pas de ligne FAIL.
- WARN principaux :
  - Carte : phrases répétées (2x à 17x) dans les lignes de la carte, par exemple « Samosa 11,50 € », « Gecko's Mix 14,50 € », « Spa Reine 50cl 3,00 € », les lignes « cornet / boîte ou assiette », etc. (16 WARN sur cette page).
  - Infos : 21 tirets em/en dans le texte visible.
  - Site : pas de `robots.txt`, pas de `sitemap`.
- Le build a produit `sitemap-index.xml` ; l'audit signale quand même « no sitemap » et « no robots.txt » (WARN).

## Suite

- Aucun fichier source modifié. Rien commité.
- La violation axe `color-contrast` (1, sérieuse) est sur la page 404 de contrôle uniquement ; les pages accueil et carte n'en ont aucune.
