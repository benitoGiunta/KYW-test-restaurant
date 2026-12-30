# QA revue 1 — mon-epi-raw-skills (faits, sans analyse de design)

Build : `scripts/q.sh mon-epi-raw-skills-revue1-build` — exit 0, 5 pages construites, dist/mon-epi/raw-skills/.
Serveur local : port 4504 (arrêté après les captures). Journaux : `.logs/mon-epi-raw-skills-revue1-*.log`.
Captures : `/home/user/KYW-test-restaurant/.shots-mon-epi-raw-skills-revue1/`.
Audit : `.logs/mon-epi-raw-skills-revue1-audit.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/mon-epi/raw-skills/` | `.shots-mon-epi-raw-skills-revue1/home/` | `.shots-mon-epi-raw-skills-revue1/home/planche.png` |
| Carte `/mon-epi/raw-skills/carte/` | `.shots-mon-epi-raw-skills-revue1/mon-epi-item/` | `.shots-mon-epi-raw-skills-revue1/mon-epi-item/planche.png` |
| 404 (`__shoot-missing-page-…`) | `.shots-mon-epi-raw-skills-revue1/404/` | `.shots-mon-epi-raw-skills-revue1/404/planche.png` |

La page `/infos/` est explorée par l'audit (4 pages crawlées) mais n'a pas de dossier de captures.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) | 0 (0 grave) | 1 `color-contrast` grave, 2 nœuds (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contrastes à vérifier (axe) | 24 | 116 | 0 |
| CLS bureau / mobile | 0,005 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 136 (img) | 108 (img) | 28 (p) |
| LCP mobile (ms, 4G lent, CPU x4) | 1000 (img) | 996 (img) | 216 (p) |
| Chargement bureau / mobile (ms) | 60 / 1378 | 46 / 1451 | 16 / 402 |
| FPS défilement bureau (pire trame ms) | 60 (33) | 57 (33) | 60 (17) |
| FPS défilement mobile (pire trame ms) | 60 (17) | 60 (17) | 61 (17) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran / débordants | aucun | aucun | aucun |
| Cibles tactiles trop petites | aucune | aucune | « la page d'accueil » 128×20 (bureau et mobile) |
| WebGL actif | non | non | non |
| Animation au repos | non | non | non |
| Tabulation : arrêts | 12 | 12 | 3 |
| Tabulation : focus invisible | « Appeler pour commander » | « Appeler pour commander » | aucun |
| Tabulation : focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |

Note du rapport : les FPS bureau tournent en headless sur GPU logiciel (plancher, pas mesure matérielle) ; les chiffres mobiles (CPU x4) sont ceux qui comptent.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 6 WARN**.
- WARN (accueil) : titre de 71 caractères (limite 70) ; 1 tiret cadratin/demi-cadratin dans le texte visible.
- WARN (carte) : 7 tirets cadratin/demi-cadratin dans le texte visible.
- WARN (infos) : 1 tiret cadratin/demi-cadratin dans le texte visible.
- WARN (site) : pas de `robots.txt` ; pas de `sitemap`.
- Poids de la page la plus lourde (carte) : ~362 Ko ; HTML 6, JS 1 (gz), CSS 6 (gz), polices 25, images 324.
