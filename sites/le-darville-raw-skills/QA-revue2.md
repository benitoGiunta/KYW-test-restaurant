# QA revue 2 — le-darville / raw-skills

Faits uniquement (pas d'analyse de design). Build, captures, audit exécutés le jour de la passe.

## Build
- `node scripts/build-site.mjs sites/le-darville-raw-skills` : exit 0, 5 pages, sortie `dist/le-darville/raw-skills/`.

## Captures et planches
Dossiers de captures (`d-*` bureau, `m-*` mobile, `h-*` survol, `k-*` clavier, `r-*` réduit) et planches (`planche.png`) :

| Page | Dossier | Planche |
|---|---|---|
| Accueil (`/le-darville/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-le-darville-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-le-darville-raw-skills-revue2/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-le-darville-raw-skills-revue2/le-darville-item/` | `/home/user/KYW-test-restaurant/.shots-le-darville-raw-skills-revue2/le-darville-item/planche.png` |
| Page 404 (URL inexistante, shoot) | `/home/user/KYW-test-restaurant/.shots-le-darville-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-le-darville-raw-skills-revue2/404/planche.png` |

Note : `scripts/planche.py` lit `--colonnes` et `--largeur` de façon erronée (les valeurs sont traitées comme des fichiers) ; les planches ont été produites avec les valeurs par défaut (3 colonnes, 640 px). Chaque planche fait 1920 px de large, 19 images.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (gravité sérieuse) | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 104 | 120 | 44 |
| LCP mobile (ms) | 1880 | 868 | 228 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles < 24 px (bureau) | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Texte caché (réduction) | 0 | 0 | — |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |

Autres chiffres : accueil, FPS défilement bureau 60 / mobile 61 ; carte, LCP mobile 868 ms ; accueil, règle `axeViolations` vide, `contrastNeedsReview` 29 (à vérifier manuellement, non compté comme violation).

## Audit (audit.mjs, 4 pages explorées)
- Résultat : **0 FAIL, 3 WARN**.
- WARN : `/le-darville/raw-skills/` — phrase répétée 2 fois : « Congés 2027 : 1er au 6 janvier, 26 avril au 5 mai, 16 août au 1er sept ».
- WARN : site — pas de `robots.txt`.
- WARN : site — pas de `sitemap`.
- Poids de la page la plus lourde : environ 651 Ko (5 HTML, 1 JS gz, 5 CSS gz, 52 polices, 588 images).

## Lignes FAIL
Aucune.
