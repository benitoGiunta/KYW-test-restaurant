# QA revue 1 — la-cittadella, variante raw-skills

Faits mesurés (build, captures, audit). Aucune analyse de design. Serveur de test : `http://127.0.0.1:4504/la-cittadella/raw-skills/`, arrêté après les captures.

## Build

- `scripts/build-site.mjs sites/la-cittadella-raw-skills` : exit 0, 5 pages construites en 1,18 s. Sortie : `/home/user/KYW-test-restaurant/dist/la-cittadella/raw-skills/`.
- Journal : `/home/user/KYW-test-restaurant/.logs/la-cittadella-raw-skills-revue1-build.log`

## Captures, planches et rapports par page

| Page | URL | Dossier de captures | Planche | report.json |
|---|---|---|---|---|
| Accueil | `/la-cittadella/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue1/home/planche.png` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue1/home/report.json` |
| La carte (item) | `/la-cittadella/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue1/la-cittadella-item/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue1/la-cittadella-item/planche.png` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue1/la-cittadella-item/report.json` |
| 404 (sonde `__shoot-missing-page`) | — | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue1/404/planche.png` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue1/404/report.json` |

Planches : 19 images par page, 4 colonnes, largeur 480 px, taille 1920 × 5280.
Résumé des captures : `/home/user/KYW-test-restaurant/.shots-la-cittadella-raw-skills-revue1/summary.json`.
Le crawl a trouvé 4 pages ; le shoot en a photographié 3 (accueil, carte, 404).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (`color-contrast`, impact serious, 2 nœuds) |
| Axe : contrastNeedsReview | 10 | 35 | 0 |
| LCP desktop (ms) | 148 | 112 | 40 |
| LCP mobile (ms) | 976 | 976 | 248 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible | aucun | `input "INPUT"` | aucun |
| Clavier : focus non visible | aucun | aucun | aucun |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| FPS desktop (minimum, headless) | 60 | 59 | 61 |
| WebGL (glOn) desktop | faux | faux | faux |
| Texte caché (reduced) | 0 | 0 | 0 |

Notes du rapport : FPS desktop mesuré sur GPU logiciel (plancher, pas une mesure matérielle) ; les chiffres mobiles sont ceux qui comptent (ralentissement CPU 4x, 4G lente).

## Audit (audit.mjs)

- Pages crawlées : 4.
- Page la plus lourde : `/la-cittadella/raw-skills/`, environ 188 Ko ; html 4, JS 1 (gz), CSS 6 (gz), polices 27, images 149.
- FAIL : 0.
- WARN : 2
  - `site` — no robots.txt
  - `site` — no sitemap
- Résultat : 0 FAIL, 2 WARN.

Journal : `/home/user/KYW-test-restaurant/.logs/la-cittadella-raw-skills-revue1-audit.log`
Journal des captures : `/home/user/KYW-test-restaurant/.logs/la-cittadella-raw-skills-revue1-shoot.log`
