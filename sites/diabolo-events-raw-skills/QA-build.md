# QA build : diabolo-events / raw-skills

Build : `scripts/build-site.mjs sites/diabolo-events-raw-skills` : exit 0, 5 pages construites, dist dans `dist/diabolo-events/raw-skills/`.
Serveur de test : port 4504 (arrete apres les captures).
Audit : 0 FAIL, 4 WARN. Journal : `.logs/diabolo-events-raw-skills-build-audit.log`.

## Pages

| Page | URL testee | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | `/diabolo-events/raw-skills/` | `.shots-diabolo-events-raw-skills-build/home/` | `.shots-diabolo-events-raw-skills-build/home/planche.png` |
| Carte | `/diabolo-events/raw-skills/carte/` | `.shots-diabolo-events-raw-skills-build/diabolo-events-item/` | `.shots-diabolo-events-raw-skills-build/diabolo-events-item/planche.png` |
| 404 | `/__shoot-missing-page-*` | `.shots-diabolo-events-raw-skills-build/404/` | `.shots-diabolo-events-raw-skills-build/404/planche.png` |

Note : `scripts/planche.py` a traite `--colonnes 4 --largeur 480` comme des fichiers (avertissements `ignoré`). Les trois planches ont tout de meme ete produites, en 1920 px de large, 19 images chacune.

## Chiffres par page

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requetes en echec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`, 2 noeuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 120 (img) | 80 (span) | 40 (p) |
| LCP mobile (ms) | 992 (img) | 744 (span) | 260 (p) |
| Debordement horizontal desktop / mobile | non / non | non / non | non / non |
| Elements cibles trop petits desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (`la page d'accueil 128x20`) |
| Elements cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus invisible / sans focus visible / bloque / lien d'evitement en premier | 0 / 0 / non / non | 0 / 0 / non / non | 0 / 0 / non / non |

Le 404 ne comporte pas de `skipLinkFirst` ni de `stuck` positif. Les FPS desktop sont mesures en headless (GPU logiciel) : plancher seulement. Le mobile est a 4x de ralentissement CPU, slow 4G.

## Lignes FAIL de l'audit

Aucune.

## WARN de l'audit (4)

1. `/diabolo-events/raw-skills/` : 3 tirets em/en dans le texte visible.
2. `/diabolo-events/raw-skills/carte/` : 3 tirets em/en dans le texte visible.
3. `site` : pas de `robots.txt`.
4. `site` : pas de `sitemap`.

Le sitemap-index.xml est pourtant cree par le build (`dist/`). Le WARN semble donc venir du controle de l'audit sur le serveur de test, pas du build.

## Faits bruts sur le 404

- Titre h1 : « Page introuvable ».
- Violation `color-contrast` (serious), 2 noeuds.
- Cible trop petite : le lien/bloc « la page d'accueil », 128x20 px, desktop et mobile.
