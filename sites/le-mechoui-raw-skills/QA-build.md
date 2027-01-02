# QA build : le-mechoui / raw-skills (passe build, phase test)

Build : `scripts/build-site.mjs sites/le-mechoui-raw-skills` exit 0, 5 pages construites, sitemap-index généré.
Serveur : `serve.mjs dist --port 4504`, arrêté (PID 6394). URL testée : `http://127.0.0.1:4504/le-mechoui/raw-skills/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/le-mechoui/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-raw-skills-build/home/planche.png` |
| le-mechoui-item (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-le-mechoui-raw-skills-build/le-mechoui-item/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-raw-skills-build/le-mechoui-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-le-mechoui-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-le-mechoui-raw-skills-build/404/planche.png` |

Rapport de capture : `.shots-le-mechoui-raw-skills-build/summary.json`. Le shoot a couvert 3 pages ; l'audit a crawlé 4 pages (dont `/infos/`, sans capture).

## Chiffres par page (report.json)

| Métrique | home | le-mechoui-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 règle : color-contrast ×2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 68 (img.scene__photo) | 52 (h2#titre-vedette) | 36 (p) |
| LCP mobile (ms) | 1128 (img.scene__photo) | 924 (h2#titre-vedette) | 220 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px desktop / mobile | 2 / 2 | 2 / 2 | 1 / 1 |
| FPS scroll desktop / mobile | 61 / 61 | 61 / 61 | 60 / 61 |
| Arrêts clavier (tab stops) | 12 | 12 | 3 |
| Focus sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Texte caché réduit (hiddenText) / mouvement réduit | 0 / non | 0 / non | 0 / non |
| Hover sans changement (noHoverChange) | 0 | 0 | 2 |
| Héros stabilisé (ms) | 2508 | 2215 | 2136 |

Cibles < 24 px relevées : home, « 0494 48 83 89 » (108×21) et « Commande en ligne (nouvel onglet) » (184×21) ; 404 : une cible de même type.

Note : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle). Les chiffres mobiles sont à 4x de ralentissement CPU, 4G lent.

## Audit (audit.mjs)

Lignes FAIL : aucune. Résultat : 0 FAIL, 3 WARN.

WARN :
- `/le-mechoui/raw-skills/infos/` : 11 tirets em/en dans le texte visible.
- `site` : pas de robots.txt.
- `site` : pas de sitemap (le sitemap-index est pourtant produit par le build dans `dist`).

Poids de la page la plus lourde : `/le-mechoui/raw-skills/`, environ 220 Ko (3 HTML, 2 JS gz, 6 CSS gz, 60 polices, 150 images), 39 fichiers.
