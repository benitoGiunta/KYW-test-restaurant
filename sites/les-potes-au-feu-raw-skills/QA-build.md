# QA build : les-potes-au-feu / raw-skills

Faits extraits des `report.json` (captures `shoot.mjs --crawl --nav`, serveur local `dist/` sur le port 4504). Aucune analyse de design.

## Build

- `scripts/build-site.mjs sites/les-potes-au-feu-raw-skills` : exit 0, 5 pages construites en 771 ms, sitemap-index généré.
- Sortie : `dist/les-potes-au-feu/raw-skills/`.

## Captures et planches

Pages shootées (3 dossiers, 13 captures desktop `d-*.png` et 6 mobiles `m-*.png` par page) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/les-potes-au-feu/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-build/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-build/les-potes-au-feu-item/` | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-build/les-potes-au-feu-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-build/404/planche.png` |

Note : le shoot indique 3 pages shootées. L'audit a crawlé 4 pages (accueil, carte, `les-potes/`, `infos/`) ; `les-potes/` et `infos/` n'ont pas de dossier de captures. Les planches ont été produites avec `scripts/planche.py` en positionnel : les options `--colonnes` et `--largeur` ne sont pas lues par ce script (elles sont prises pour des fichiers, d'où des messages « ignoré »), la planche est donc en largeur par défaut (1920 x 5280 px, 19 images).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations serious | 0 | 0 | 1 (color-contrast, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : contrastNeedsReview | 28 | 21 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 1272 (h1#titre-accueil) | 60 | 28 |
| LCP mobile (ms) | 2060 (img) | 976 | 216 |
| Débordement horizontal mobile (overflowX) | non | non | non |
| Éléments débordants mobile (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop | 1 (« voir les formules » 111x23) | 0 | 1 (« la page d'accueil » 128x20) |
| Cibles tactiles trop petites mobile | 1 | 0 | 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : blocage (stuck) | non | non | non ; le focus quitte la page après « Réalisé par » |
| Clavier : lien « Aller au contenu » en premier | false (le lien est bien le premier arrêt) | false | false |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Notes du rapport : le FPS desktop est mesuré sur GPU logiciel (plancher, pas une mesure matérielle) ; les chiffres mobiles sont à 4x de ralentissement CPU, connexion 4G lente.

## Audit (`audit.mjs`)

- **0 FAIL, 6 WARN**, 4 pages crawlées.
- WARN em/en dash dans le texte visible : accueil 2, carte 2, `les-potes/` 2, `infos/` 12.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
