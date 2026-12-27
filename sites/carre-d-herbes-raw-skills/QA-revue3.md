# QA revue 3 — carre-d-herbes / raw-skills (faits)

Build : `sites/carre-d-herbes-raw-skills` → `dist/carre-d-herbes/raw-skills/` (exit 0, 5 pages construites).
Serveur : `dist` sur 127.0.0.1:4504 (arrêté après capture).
Captures : `/home/user/KYW-test-restaurant/.shots-carre-d-herbes-raw-skills-revue3/`
Journaux : `.logs/carre-d-herbes-raw-skills-revue3-*.log`

## Pages capturées (shoot.mjs --crawl --nav)

Le crawl a produit 3 dossiers de page (le rapport d'audit en compte 4 : `/carte/` est couverte par audit et par le dossier `carre-d-herbes-item`).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/`) | `.shots-carre-d-herbes-raw-skills-revue3/home/` (40 fichiers, report.json) | `.shots-carre-d-herbes-raw-skills-revue3/home/planche.png` |
| Carte (`/carte/`, item) | `.shots-carre-d-herbes-raw-skills-revue3/carre-d-herbes-item/` (40 fichiers, report.json) | `.shots-carre-d-herbes-raw-skills-revue3/carre-d-herbes-item/planche.png` |
| 404 | `.shots-carre-d-herbes-raw-skills-revue3/404/` (28 fichiers, report.json) | `.shots-carre-d-herbes-raw-skills-revue3/404/planche.png` |

Note : `scripts/planche.py` lit les options `--colonnes` et `--largeur` comme des fichiers (parsing positionnel) et les ignore ; les planches ont été produites avec la mise en page par défaut (1920 px de large, 19 vignettes chacune).

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms) | 128 (img) | 72 (img) | 32 (p) |
| LCP mobile (ms) | 1196 (img) | 1184 (img) | 228 (p) |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés WebGL (desktop / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop) | 0 | 0 | 1 (« la page d'accueil 128x20 ») |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 1 | 1 | 0 |
| Clavier : focus invisible / sans focus visible | aucun / aucun | aucun / aucun | aucun / aucun |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : blocage (stuck) | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |

## Audit (audit.mjs)

- 4 pages explorées.
- **0 FAIL**, **7 WARN**.
- WARN :
  1. `/infos/` — 14 tirets em/en dans le texte visible.
  2. `/infos/` — phrase répétée 4 fois : « Midi : 12 h – 16 h ».
  3. `/infos/` — phrase répétée 3 fois : « Soir : 19 h – minuit ».
  4. site — pas de `robots.txt`.
  5. site — pas de `sitemap`.
  6. `/maison/` — image 635 Ko (`05-parc-potager.BM5PwNiw_1daMkY.webp`), compression AVIF/WebP possible.
  7. `/infos/` — image 602 Ko (`07-terrasse-table.DlVKGsvt_2wiWSP.webp`), compression AVIF/WebP possible.
- Page la plus lourde : `/maison/`, ~1537 Ko ; HTML 5, JS 1 (gz), CSS 7 (gz), polices 50, images 1474 Ko.

## Remarques de méthode

- Les mesures FPS desktop sont faites sur GPU logiciel (plancher, non représentatif) ; les chiffres mobiles sont ceux de référence selon le rapport.
- Le crawl (`--crawl`) n'a pas produit de dossier pour `/infos/` ni `/maison/` ; ces pages n'apparaissent que dans l'audit.
- Le dossier `carre-d-herbes-item` correspond à l'URL `/carte/` d'après le champ `url` de son report.json.
