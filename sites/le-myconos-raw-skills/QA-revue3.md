# QA revue 3 — le-myconos / raw-skills (faits)

Build : `sites/le-myconos-raw-skills` → `dist/le-myconos/raw-skills/`, exit 0, 6 pages construites.
Serveur : `dist` sur 127.0.0.1:4504, arrêté après les captures.
Captures : `shoot.mjs --crawl --nav` ; 3 dossiers de pages écrits.
Audit : `audit.mjs` ; 5 pages crawlées, 0 FAIL, 3 WARN.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-myconos/raw-skills/` | `.shots-le-myconos-raw-skills-revue3/home/` (40 fichiers) | `.shots-le-myconos-raw-skills-revue3/home/planche.png` |
| Carte `/le-myconos/raw-skills/carte/` | `.shots-le-myconos-raw-skills-revue3/le-myconos-item/` (40 fichiers) | `.shots-le-myconos-raw-skills-revue3/le-myconos-item/planche.png` |
| 404 (page introuvable) | `.shots-le-myconos-raw-skills-revue3/404/` (28 fichiers) | `.shots-le-myconos-raw-skills-revue3/404/planche.png` |

Les planches ont été générées avec `planche.py` sans `--colonnes` ni `--largeur` : ces deux options ont été lues comme des fichiers
(« ignoré 4 », « ignoré 480 »). Les planches produites font 1920 px de large, 19 images chacune.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contrast needs review (axe) | 25 | 71 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 100 | 84 | 40 (élément `p`) |
| LCP mobile (ms) | 968 | 936 | 236 (élément `p`) |
| LCP élément (bureau / mobile) | `img.nappe__img` | `img.nappe__img` | `p` |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments en débordement (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px, bureau | 8 | 6 | 1 |
| Cibles tactiles < 24 px, mobile | 8 | 7 | 1 |
| Clavier : focus invisible | aucun | `input` (1) | aucun |
| Clavier : focus non visible | aucun | aucun | aucun |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |

Pour l'accueil, la carte et le 404, le H1 bureau est : « CUISINE GRECQUE / RUE DE LA HALLE » (accueil), « LA CARTE DU MYCONOS » (carte), « Page introuvable » (404).
Les notes du rapport précisent que les FPS bureau sont mesurés sur GPU logiciel (plancher, non représentatif) et que les chiffres mobiles à retenir sont `mobile.vitals` et `mobile.scrollFps` (CPU x4, 4G lente).

## Audit (audit.mjs)

- FAIL : aucun (0).
- WARN (3) :
  - `/le-myconos/raw-skills/carte/` : phrase répétée 2 fois : « Spécialités du chef : poissons et crustacés ».
  - `site` : pas de robots.txt.
  - `site` : pas de sitemap (le build produit pourtant un `sitemap-index.xml` dans `dist`).
- Poids de la page la plus lourde : `/le-myconos/raw-skills/maison/`, environ 297 Ko ; 248 images, 38 polices, 6 CSS, 1 JS (gz), 4 HTML.
- Le crawl a trouvé 5 pages, alors que `shoot.mjs` n'a capturé que 3 pages (accueil, carte, 404).
