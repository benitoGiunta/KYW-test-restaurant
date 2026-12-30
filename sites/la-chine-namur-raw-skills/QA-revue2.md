# QA revue 2 : la-chine-namur / raw-skills

Build : `pnpm build:site` via `scripts/build-site.mjs`, exit 0, sortie `dist/la-chine-namur/raw-skills/`.
Serveur local : port 4504, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| / (accueil) | `.shots-la-chine-namur-raw-skills-revue2/home/` | `.shots-la-chine-namur-raw-skills-revue2/home/planche.png` |
| /carte/ | `.shots-la-chine-namur-raw-skills-revue2/la-chine-namur-item/` | `.shots-la-chine-namur-raw-skills-revue2/la-chine-namur-item/planche.png` |
| 404 | `.shots-la-chine-namur-raw-skills-revue2/404/` | `.shots-la-chine-namur-raw-skills-revue2/404/planche.png` |

Le script `shoot.mjs` n'a capturé que ces 3 pages. /maison/ et /infos/ ne sont couvertes que par l'audit.
Les planches ont été produites avec `planche.py --colonnes 4 --largeur 480` ; le script ignore ces options et affiche « ignoré 4 / 480 » sur la sortie, sans effet sur l'image (1920 px de large, 19 vignettes).

## Chiffres par page (report.json)

| Indicateur | / (accueil) | /carte/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 92 / 1028 | 88 / 1100 | 48 / 236 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments débordants | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments cachés (glHidden) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites | 0 / 1 (3 dim sum 83x23) | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Tabulations (arrêts clavier) | 12 | 12 | 3 |
| FPS scroll desktop (headless) | 61 | n.d. | n.d. |

Axe : aucune autre violation ; 35 nœuds `contrastNeedsReview` sur la page d'accueil (non relu ici).
Titre accueil : « La Chine · restaurant chinois de la famille Chen à Namur ». H1 accueil : « La Chine ».

## Audit (audit.mjs)

Résultat : **0 FAIL, 9 WARN**. Aucune ligne FAIL.

WARN :
1. / : 2 tirets em/en dans le texte visible.
2. / : phrase répétée 2 fois, « 74 Canard laqué à l’orange 18,00 € ».
3. / : phrase répétée 2 fois, « 75 Canard laqué spécial de Pékin 19,00 € ».
4. /carte/ : 2 tirets em/en.
5. /carte/ : phrase répétée 2 fois, « 93 Nid croquant garni aux coquilles Saint-Jacques 25,00 € ».
6. /maison/ : 2 tirets em/en.
7. /infos/ : 16 tirets em/en.
8. site : pas de robots.txt.
9. site : pas de sitemap.

Note audit : poids le plus lourd /maison/ ~726 Ko ; 656 Ko d'images, 57 polices.

## Notes du run

- Les FPS desktop sont mesurés en headless sur GPU logiciel : plancher, pas une mesure matérielle (note du rapport).
- Mobile : CPU ralenti x4, 4G lente.
- Aucun fichier source modifié, aucun commit.
