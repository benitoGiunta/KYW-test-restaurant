# QA build : ne5t / raw-skills

Faits seulement (capture, mesure, audit). Source : serveur local `dist/ne5t/raw-skills/` sur 127.0.0.1:4504, build du jour.

## Build

- `node scripts/build-site.mjs sites/ne5t-raw-skills` : exit 0, 5 pages construites, sitemap créé.
- Journal : `/home/user/KYW-test-restaurant/.logs/ne5t-raw-skills-build-build.log`

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/ne5t/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-build/home/planche.png` |
| Carte `/ne5t/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-build/ne5t-item/` | `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-build/ne5t-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-build/404/planche.png` |

Rapport global : `/home/user/KYW-test-restaurant/.shots-ne5t-raw-skills-build/summary.json`

## Mesures par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 |
| Texte caché (réduit mouvement) | 0 | 0 | 0 |
| Mouvement (réduit mouvement) | non | non | non |
| Axe : violations sérieuses | 1 (color-contrast x2) | 0 | 1 (color-contrast x2) |
| Axe : contraste à vérifier | n.c. | 11 | n.c. |
| CLS mobile | 0 | 0 | 0 |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms) | 1104 (img) | 972 (img) | 236 (p) |
| LCP desktop (ms) | 84 (img) | 72 (img) | 32 (p) |
| FPS desktop / mobile | 60 / 61 | 61 / 61 | 60 / 60 |
| Hero stabilisé (ms, desktop) | 2718 | 2497 | 2156 |
| Lien d'évitement en premier | non | non | non |
| Focus visible absent | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | 0 | 0 | 2 |
| Information par couleur seule | 3 | 1 | 0 |
| Mouvement au repos | non | non | non |

Détail des violations axe :

- Accueil : `.mur__p--2 > .mur__gravure[aria-hidden="true"]` (#7a5a32 sur #bcac91, 2,83:1, seuil 4,5:1) et `.mur__p--3 > .mur__gravure[aria-hidden="true"]`.
- 404 : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).

Clavier (accueil) : premier arrêt « Aller au contenu », puis le lien du logo, « La carte », « La maison », « Venir », « Réserver une table », « Réserver par téléphone ». Le rapport indique `skipLinkFirst: false` alors que le premier arrêt est le lien « Aller au contenu » ; à vérifier.

## Audit (`audit.mjs`)

- Journal : `/home/user/KYW-test-restaurant/.logs/ne5t-raw-skills-build-audit.log`
- Résultat : 0 FAIL, 4 WARN.
- WARN relevé : `site  no sitemap` (le sitemap est pourtant créé par le build : à vérifier côté audit).
- Poids de la page la plus lourde : environ 641 Ko ; 585 images, 44 polices, 6 CSS (gz), 1 JS (gz).

## Planches

Les trois planches ont été produites par `scripts/planche.py` avec les options par défaut de fait (le script traite la valeur de `--colonnes` et `--largeur` comme des images : avertissements « ignoré » sans effet sur la sortie, 1920 px de large). Chaque planche contient 19 vignettes.
