# QA build : sabai-sabai / legacy (passe build, phase test)

Source : `dist/sabai-sabai/legacy/`, servi sur `http://127.0.0.1:4503/sabai-sabai/legacy/` (serveur arrêté après la capture).
Build : exit 0 (3 pages, journal `.logs/sabai-sabai-legacy-build-build.log`).
Captures : `.shots-sabai-sabai-legacy-build/<page>/` (report.json + PNG). Planches : `.shots-sabai-sabai-legacy-build/<page>/planche.png`.

## Pages

| Page | Captures | Planche |
|---|---|---|
| `/sabai-sabai/legacy/` (accueil) | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-legacy-build/home/planche.png` |
| `/sabai-sabai/legacy/carte/` | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-legacy-build/sabai-sabai-item/` | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-legacy-build/sabai-sabai-item/planche.png` |
| 404 (`__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-sabai-sabai-legacy-build/404/planche.png` |

Résumé global : `/home/user/KYW-test-restaurant/.shots-sabai-sabai-legacy-build/summary.json`.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 règle `color-contrast` (serious), 2 nœuds (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe : needs review (contraste) | 68 | 0 | 0 |
| CLS desktop / mobile | 0,059 / 0,113 | 0,017 / 0,003 | 0 / 0 |
| LCP desktop / mobile (ms) | 396 / 1324 | 336 / 792 | 36 / 228 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px desktop / mobile | 8 / 0 | 8 / 0 | 1 / 1 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus sans indicateur visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège de focus | non | non | non |
| Clavier : lien d'évitement en premier arrêt | non (1er arrêt : « Aller au contenu ») | non (idem) | non |
| Survol : cibles testées / sans changement | 4 / 0 | 5 / 0 | 2 / 2 |
| Mouvement réduit : texte caché / animations en mouvement | 0 / non | 0 / non | 0 / non |
| WebGL | absent | absent | absent |

Hauteur de page : accueil 5971 px ; carte 10524 px ; 404 900 px.

## Audit (`scripts/audit`, journal `.logs/sabai-sabai-legacy-build-audit.log`)

- FAIL : 0
- WARN : 15 (dont `fonts 455 KB (fewer weights, variable font, subset)` sur `/carte/`, et les autres WARN listés dans le journal)
- Poids de la page la plus lourde : `/sabai-sabai/legacy/` ~1365 KB (HTML 6, JS 1 gz, CSS 5 gz, polices 455 KB, images 898 KB).

## Notes de capture

- La capture a été lancée une fois (`shoot.mjs --crawl --nav`) ; les dossiers `404/` et `home/` ont été réécrits par cette passe. Les captures de `404/` datées du matin (10:10) étaient d'une passe précédente, remplacées.
- `scripts/planche.py` imprime « ignoré 4 » et « ignoré 480 » : ce sont les valeurs de `--colonnes` et `--largeur`, comptées à tort comme fichiers. Les options sont bien appliquées (planches 1920 px de large = 4 colonnes × 480 px, 19 vignettes chacune).
- Aucun fichier source modifié, aucun commit.
