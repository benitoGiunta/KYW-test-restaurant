# QA build : chez-guillaume / raw-skills

Source : `dist/chez-guillaume/raw-skills/` (build `scripts/build-site.mjs`, exit 0, 5 pages construites).
Serveur local : `dist` sur port 4504, arrêté après captures.
Captures : `/home/user/KYW-test-restaurant/.shots-chez-guillaume-raw-skills-build/`

## Pages capturées

Le shoot a couvert 3 pages (home, carte, 404). `maison/` et `infos/` ne figurent ni dans les captures ni dans les rapports shoot ; elles apparaissent seulement dans l'audit (crawl).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/chez-guillaume/raw-skills/` | `.shots-chez-guillaume-raw-skills-build/home/` | `.shots-chez-guillaume-raw-skills-build/home/planche.png` |
| Carte `/chez-guillaume/raw-skills/carte/` | `.shots-chez-guillaume-raw-skills-build/chez-guillaume-item/` | `.shots-chez-guillaume-raw-skills-build/chez-guillaume-item/planche.png` |
| 404 `/__shoot-missing-page-…` | `.shots-chez-guillaume-raw-skills-build/404/` | `.shots-chez-guillaume-raw-skills-build/404/planche.png` |

Rapports : `<dossier>/report.json` (un par page). Synthèse shoot : `.shots-chez-guillaume-raw-skills-build/summary.json`.
Journaux : `.logs/chez-guillaume-raw-skills-build-{build,shoot,audit,planche-*}.log`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 1 (color-contrast, serious, 1 nœud) | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 24 | 20 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 144 | 60 | 44 |
| LCP mobile, throttled (ms) | 880 | 892 | 220 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / aucun | 0 / aucun | 0 / aucun |
| Clavier : stuck | false | false | false |
| Clavier : skipLinkFirst (champ brut) | false | false | false |
| Mouvement réduit : moving / hiddenText | false / 0 | false / 0 | false / 0 |
| FPS scroll desktop / mobile | 59 / 61 | voir report | voir report |

Notes de mesure (report.json `notes`) : FPS desktop sur GPU logiciel headless (indicatif) ; mobile à 4x de ralentissement CPU, slow 4G.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN**. Pages crawlées : 4.

WARN (texte visible, tirets cadratin/demi-cadratin) :
- `/chez-guillaume/raw-skills/` : 3
- `/chez-guillaume/raw-skills/carte/` : 4
- `/chez-guillaume/raw-skills/maison/` : 2
- `/chez-guillaume/raw-skills/infos/` : 5

WARN (site) :
- pas de `robots.txt`
- pas de `sitemap`

Poids : page la plus lourde `/chez-guillaume/raw-skills/`, ~386 KB ; HTML 5, JS 1 (gz), CSS 5 (gz), polices 30, images 345.

## Axe : détail des violations

- Accueil : `color-contrast` (serious), 1 nœud.
- 404 : `color-contrast` (serious), 2 nœuds.
- Carte : aucune violation.
