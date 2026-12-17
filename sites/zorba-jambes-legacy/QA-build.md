# QA build : zorba-jambes / legacy

Faits seulement, mesurés sur le build local (`dist/zorba-jambes/legacy/`, servi sur http://127.0.0.1:4503/zorba-jambes/legacy/).

## Build

- Commande : `node scripts/build-site.mjs sites/zorba-jambes-legacy` : exit 0, 8 pages construites.
- Sortie : `dist/zorba-jambes/legacy/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-build/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-build/zorba-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-build/zorba-jambes-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-build/404/planche.png` |

- Le crawl a trouvé 7 pages ; le shoot a écrit 3 dossiers de pages (ceux ci-dessus). Résumé : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-build/summary.json`.
- Planches : `scripts/planche.py` appliqué avec `--colonnes 4 --largeur 480`. Le script a signalé `ignoré 4` et `ignoré 480` (ses options sont lues comme des fichiers), sans effet sur le résultat : image 1920 x 5280, 19 vignettes par planche.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 1 (`label-content-name-mismatch`, serious) | 1 (`label-content-name-mismatch`, serious) | 1 (`color-contrast`, serious) |
| Axe : contrastes à vérifier | 7 | 0 | 0 |
| LCP desktop | 388 ms (img) | 384 ms (img) | 24 ms (p) |
| LCP mobile | 780 ms (img) | 672 ms (p.lead) | 208 ms (p) |
| CLS desktop | 0,048 | 0,003 | 0 |
| CLS mobile | 0,002 | 0,004 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop | 1 (« Aller au contenu », 1x1) | 1 (« Aller au contenu », 1x1) | 1 (« la page d'accueil », 128x20) |
| Cibles tactiles petites mobile | 1 (« Aller au contenu », 1x1) | 1 (« Aller au contenu », 1x1) | 1 (« la page d'accueil », 128x20) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : arrêts de tabulation / focus bloqué | 12 / non | 12 / non | 3 / non |
| Réduction de mouvement : texte caché / animations | 0 / non | 0 / non | 0 / non |

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 38 WARN** (7 pages crawlées, page la plus lourde ~764 KB).
- Les WARN relevés sont tous `ttf/otf font shipped` (polices `.ttf` au lieu de `.woff2`) sur les pages entrées, plats, grillades et desserts (une ligne par police).

## Notes

- Le 404 est la page générée par le shoot (`__shoot-missing-page-…`), pas une page du site.
- Serveur local arrêté après les captures.
- Aucun fichier source modifié, aucun commit.
