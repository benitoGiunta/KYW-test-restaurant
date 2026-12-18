# QA revue 1 : le-darville / legacy (faits, sans analyse de design)

Build : `sites/le-darville-legacy` → `dist/le-darville/legacy/` (9 pages, exit 0, journal `.logs/le-darville-legacy-revue1-build.log`).
Serveur de contrôle : `dist` sur `http://127.0.0.1:4503/le-darville/legacy/` (arrêté).
Captures : crawl `--crawl --nav` = 3 pages capturées sur 9 construites (`summary.json` : `/accueil`, `/menus-et-carte/`, page 404).
Journal audit : `.logs/le-darville-legacy-revue1-audit.log`. Résumé global : `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue1/summary.json`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/le-darville/legacy/`) | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue1/home/planche.png` |
| Menus et carte (`/menus-et-carte/`) | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue1/le-darville-item/` | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue1/le-darville-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-revue1/404/planche.png` |

Note planche : `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers (les valeurs `4` et `480` sont ignorées avec « ignoré »), donc les planches ont été faites aux valeurs par défaut : 3 colonnes, 640 px, image 1920 × 5280 px, 19 vignettes chacune.

## Chiffres (report.json / summary.json)

| Mesure | Accueil | Menus et carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 exigé) |
| LCP desktop (ms) | 368 (img) | 552 (h1) | 48 (p) |
| LCP mobile (ms, throttled) | 1080 (img) | 728 (span.desc) | 228 (p) |
| CLS desktop | 0,001 | 0,004 | 0 |
| CLS mobile | 0,001 | 0,015 | 0 |
| Débordement horizontal | non | non | non |
| Cibles tactiles < 24 px (desktop / mobile) | 8 / 0 | 8 / 0 | 1 / 1 |
| Éléments cachés (texte masqué sous reduced motion) | 0 | 0 | 0 |
| Mouvement en reduced motion | non | non | non |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Lien d'évitement en premier (drapeau `skipLinkFirst`) | non | non | non (le premier arrêt est pourtant « Aller au contenu ») |
| Hover sans changement | 2 | 1 | 2 |
| Changement de couleur seul (hover) | 4 | 4 | 0 |
| FPS desktop / mobile (headless, logiciel) | 61 / 61 | 61 / 60 | 60 / 61 |

Note : les FPS desktop sont mesurés en rendu logiciel headless (plancher, pas une mesure matérielle). Les LCP et CLS mobiles sont ceux retenus par le rapport (4x CPU, 4G lente).

Ordre de tabulation (accueil) : lien « Aller au contenu », « Le D’Arville », Menus et carte, Noël/Nouvel An, Photos, Séminaires, Nos chambres, Chèque cadeau, Réservation et contact, Réserver, Réserver une table, Voir la carte. Pas de piège clavier.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 83

## Lignes FAIL

Aucune.

## Points relevés

- 404 : une violation axe `color-contrast` (sérieuse) sur le pied de page KYW (`.kyw-footer__note`, `span`) : 4,36:1 au lieu de 4,5:1.
- Accueil et Menus : 8 cibles tactiles de moins de 24 px en desktop (liens de contact, liens de navigation), 0 en mobile.
