# QA revue 1 : six-boulettes / raw-skills (faits seulement)

Build : `scripts/q.sh six-boulettes-raw-skills-revue1-build` exit 0 (5 pages, `dist/six-boulettes/raw-skills/`).
Serveur local : `dist` sur http://127.0.0.1:4504/ (PID 3419, arrêté en fin de tâche).
Journaux : `.logs/six-boulettes-raw-skills-revue1-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/six-boulettes/raw-skills/` | `.shots-six-boulettes-raw-skills-revue1/home/` | `.shots-six-boulettes-raw-skills-revue1/home/planche.png` |
| Carte `/carte/` | `.shots-six-boulettes-raw-skills-revue1/six-boulettes-item/` | `.shots-six-boulettes-raw-skills-revue1/six-boulettes-item/planche.png` |
| 404 | `.shots-six-boulettes-raw-skills-revue1/404/` | `.shots-six-boulettes-raw-skills-revue1/404/planche.png` |

Les pages `/maison/` et `/infos/` ne sont pas capturées (shoot `--crawl` en a fait 3) ; elles sont présentes dans l'audit.
La planche a été produite avec `--colonnes 4 --largeur 480`, mais `scripts/planche.py` affiche « ignoré 4 » et « ignoré 480 » (ses options sont lues comme fichiers ; sans effet sur le rendu, 19 images par planche).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 1 : `[desktop] pageerror: Transition was aborted because of invalid state. ViewTransition opt-in disabled` | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe : violations sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| axe : contrastNeedsReview | 10 | 4 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 360 | 204 | 68 |
| LCP mobile (ms, throttled) | 1376 | 1212 | 356 |
| FPS scroll desktop / mobile | 61 / 58 | 61 / 61 | 61 / 60 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (glHidden) | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Clavier : lien « Aller au contenu » en premier | non (1er arrêt : « Aller au contenu ») | idem | non |
| Hover : cibles sans changement | aucune (`noHoverChange` vide) | n.d. | 2 (« la page d'accueil », « Réalisé par ») |

Les lignes « Clavier : lien en premier » et « hover » sont tirées de `keyboard.stops[0]` et `hover.targets`/`hover.noHoverChange` ; sur l'accueil et la carte, le premier arrêt est bien le lien « Aller au contenu ».

Le rapport indique `notes` : FPS desktop mesuré en headless logiciel (plancher seulement) ; mobile à 4x CPU, slow 4G.

## Audit (`scripts/q.sh six-boulettes-raw-skills-revue1-audit`)

Résultat : **0 FAIL, 6 WARN** (4 pages crawlées).
WARN :
1. `/six-boulettes/raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/carte/` : 2 tirets em/en.
3. `/maison/` : 2 tirets em/en.
4. `/infos/` : 10 tirets em/en.
5. site : pas de `robots.txt`.
6. site : pas de sitemap.

Le dossier dist contient un sitemap-index.xml (créé par le build) ; le WARN « no sitemap » de l'audit ne le reconnaît pas.

## Fichiers modifiés

Aucun fichier source modifié, aucun commit. Écrits : ce fichier, `.shots-six-boulettes-raw-skills-revue1/` (captures, planches, report.json), `.logs/`.
