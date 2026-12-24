# QA build : avocat-buy-legacy

Build : `pnpm build:site sites/avocat-buy-legacy` via `scripts/build-site.mjs` (exit 0, 10 pages, `dist/avocat-buy/legacy/`).
Serveur statique : `dist/` sur `http://127.0.0.1:4503/` (arrêté après les mesures).
Source des chiffres : `.shots-avocat-buy-legacy-build/<page>/report.json` (jq), audit : `.logs/avocat-buy-legacy-build-audit.log`.

## Pages capturées (shoot.mjs --crawl --nav)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-buy/legacy/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-build/home/planche.png` |
| À propos `/avocat-buy/legacy/a-propos-de-nous/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-build/avocat-buy-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-build/avocat-buy-item/planche.png` |
| 404 (URL inexistante, générée par shoot) | `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-legacy-build/404/planche.png` |

Note : le crawl de l'audit trouve 9 pages ; la capture (`--nav`) n'en a produit que 3. Les pages Honoraires, Matières préférentielles, Mentions légales, News, Publications et Séminaires ne sont pas capturées dans ce passage.

## Chiffres (report.json)

| Mesure | Accueil | À propos | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 1 (`label-content-name-mismatch`, `.mat__nom`) | 1 (même règle) | 2 (`color-contrast`, pied de page `.kyw-footer__note` et `span`, 4,36:1 pour 4,5:1 requis) |
| LCP desktop (ms) | 372 | 396 | 32 |
| LCP mobile (ms, throttled) | 708 | 684 | 204 |
| CLS desktop | 0,015 | 0,002 | 0 |
| CLS mobile | 0,022 | 0,092 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop) | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Éléments cachés (texte masqué, gl) | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus / lien d'évitement en premier | non / non | non / non | non / non |
| Survol : cibles sans changement visuel | 1 sur 7 | 0 sur 7 | 2 sur 2 |
| Mouvement réduit : texte masqué / animation active | 0 / non | 0 / non | n.d. |
| LCP desktop (ms) — 404 | 32 | | |

Rapport d'audit (`audit.mjs`) : **0 FAIL, 228 WARN**, sur 9 pages crawlées (poids de la page la plus lourde : ~2216 Ko ; 1 JS gz ; 5 CSS gz ; polices 1954 Ko ; images 252 Ko).

Les WARN lus dans le journal (dernières lignes affichées) concernent tous `/avocat-buy/legacy/mentions-legales/` : polices au format TTF/OTF au lieu de WOFF2, et « fonts 1954 KB (fewer weights, variable font, subset) ». Comptage exact par page non relevé.

Notes de l'outil : FPS desktop mesuré sur GPU logiciel headless (plancher, pas une mesure matérielle) ; mobile en ralentissement CPU x4 et 4G lente.
