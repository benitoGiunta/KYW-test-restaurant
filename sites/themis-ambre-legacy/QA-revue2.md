# QA revue 2 : themis-ambre-legacy (avocat-v1)

Build : `sites/themis-ambre-legacy` → `dist/themis-ambre/legacy/` (14 pages, exit 0).
Serveur local : port 4503, arrêté après les captures.
Audit global (`audit.mjs`) : 13 pages explorées (crawl), 0 FAIL, 148 WARN. Poids le plus lourd : `/themis-ambre/legacy/` ~607 KB.

## Pages capturées (3)

| Page | Dossier captures | Planche | Fichiers |
|---|---|---|---|
| Accueil `/themis-ambre/legacy/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-revue2/home/planche.png` | 28 fichiers, report.json |
| Cabinet `/themis-ambre/legacy/cabinet/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-revue2/themis-ambre-item/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-revue2/themis-ambre-item/planche.png` | 36 fichiers, report.json |
| 404 `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-revue2/404/planche.png` | 36 fichiers, report.json |

Remarque : les planches ont été produites avec 19 images chacune (d-*.png + m-*.png) ; `planche.py` n'a pas reconnu `--colonnes` et `--largeur` (« ignoré 4 », « ignoré 480 »), la largeur de sortie est donc celle par défaut (1920 px).

## Chiffres par page

| Métrique | Accueil | Cabinet | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious : `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0,015 / 0,036 | 0,002 / 0,001 | 0 / 0 |
| LCP desktop / mobile (ms) | 348 / 632 | 320 / 616 | 28 / 212 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments hors écran (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| Éléments GL cachés | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non | non |
| Mouvement avec réduction de mouvement / texte caché | non / 0 | non / 0 | non / 0 |
| FPS défilement (desktop) | 61 | 60 | 61 |

Notes : le lien « Aller au contenu » est présent sur l'accueil et le cabinet, mais le rapport indique `skipLinkFirst: false` sur les trois pages.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 148

## Lignes FAIL

Aucune.
