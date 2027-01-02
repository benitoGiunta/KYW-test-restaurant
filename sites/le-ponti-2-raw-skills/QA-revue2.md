# QA revue 2 : le-ponti-2 / raw-skills

Faits uniquement (build, captures, audit). Serveur : dist sur 127.0.0.1:4504, arrêté après capture.

## Build

- `scripts/build-site.mjs sites/le-ponti-2-raw-skills` : exit 0, 5 pages construites, sortie dans `dist/le-ponti-2/raw-skills/`.
- Journal : `.logs/le-ponti-2-raw-skills-revue2-build.log`.

## Captures

Dossier de captures : `.shots-le-ponti-2-raw-skills-revue2/`

| Page | Dossier captures | Planche | Fichiers |
|---|---|---|---|
| accueil (`/le-ponti-2/raw-skills/`) | `.shots-le-ponti-2-raw-skills-revue2/home/` | `.shots-le-ponti-2-raw-skills-revue2/home/planche.png` | 40 fichiers dans le dossier |
| carte (`/le-ponti-2/raw-skills/carte/`) | `.shots-le-ponti-2-raw-skills-revue2/le-ponti-2-item/` | `.shots-le-ponti-2-raw-skills-revue2/le-ponti-2-item/planche.png` | 40 fichiers dans le dossier |
| 404 (URL inexistante, sonde) | `.shots-le-ponti-2-raw-skills-revue2/404/` | `.shots-le-ponti-2-raw-skills-revue2/404/planche.png` | 28 fichiers dans le dossier |

Planches : 1920 x 5280 px, 19 images chacune. Le script `planche.py` a lu `4` et `480` comme des fichiers (`ignoré 4`, `ignoré 480`) : les options `--colonnes` et `--largeur` n'ont pas été prises en compte, la disposition est celle par défaut. Journaux : `.logs/le-ponti-2-raw-skills-revue2-planche-*.log`.

Pages crawlées par l'audit (4) : accueil, carte, maison, infos. Le shoot n'a couvert que 3 dossiers (accueil, carte, 404) : `maison` et `infos` n'ont pas de capture.

## Chiffres report.json

| Mesure | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious) |
| axe needs-review (contraste) | 36 | 17 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 80 | 72 | 32 |
| LCP mobile (ms) | 1160 | 1064 | 236 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Clavier : lien d'évitement en premier | non | non | non |

Détail des violations et cibles relevées sur la 404 :
- color-contrast : `.kyw-footer__note` et `span`, `#6b787d` sur `#fbfaf8`, 4.36:1 (minimum 4.5:1), 2 nœuds.
- cible petite : lien « la page d'accueil », 128 x 20 px (desktop et mobile).

Remarque clavier : sur les trois pages, le premier arrêt de tabulation est « Aller au contenu » (accueil, carte) ou « a la page d'accueil » (404) ; le drapeau `skipLinkFirst` vaut false pour les trois. Sur la 404 le premier arrêt est le lien d'accueil, pas un lien d'évitement.

## Audit (`.claude/skills/awwwards/scripts/audit.mjs`)

Journal : `.logs/le-ponti-2-raw-skills-revue2-audit.log`

- Résultat : **0 FAIL, 7 WARN**.
- Poids de la page la plus lourde : environ 379 KB ; HTML 5, JS 1 (gz), CSS 7 (gz), polices 45, images 321.

WARN relevés :
1. `/le-ponti-2/raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/le-ponti-2/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
3. `/le-ponti-2/raw-skills/maison/` : 2 tirets em/en dans le texte visible.
4. `/le-ponti-2/raw-skills/infos/` : 14 tirets em/en dans le texte visible.
5. `/le-ponti-2/raw-skills/infos/` : phrase répétée 2 fois, « Avenue du Bourgmestre Jean Materne 87 5100 Jambes (Namur) ».
6. site : pas de `robots.txt`.
7. site : pas de `sitemap`.

Note : la sitemap est pourtant générée par le build (`sitemap-index.xml` dans `sites/le-ponti-2-raw-skills/dist`), le WARN porte sur la présence d'un `sitemap` dans le dossier servi par l'audit.
