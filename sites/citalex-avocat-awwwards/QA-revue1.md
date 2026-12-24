# QA revue1 — citalex-avocat-awwwards (faits, sans analyse de design)

Serveur : `dist/` sur http://127.0.0.1:4502/citalex-avocat/awwwards/ (arrêté après la passe).
Build : `scripts/build-site.mjs` exit 0, 7 pages construites (journal `.logs/citalex-avocat-awwwards-revue1-build.log`).

## Captures et planches

Le shoot annonce 3 pages capturées ; l'audit crawle 6 pages (voir plus bas).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/citalex-avocat/awwwards/` | `.shots-citalex-avocat-awwwards-revue1/home/` | `.shots-citalex-avocat-awwwards-revue1/home/planche.png` |
| `/matieres/` | `.shots-citalex-avocat-awwwards-revue1/citalex-avocat-item/` | `.shots-citalex-avocat-awwwards-revue1/citalex-avocat-item/planche.png` |
| Page 404 (`/__shoot-missing-page-…`) | `.shots-citalex-avocat-awwwards-revue1/404/` | `.shots-citalex-avocat-awwwards-revue1/404/planche.png` |

Note : `planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré »), donc les planches ont été produites avec la mise en page par défaut (1920 × 5280 px, 19 images chacune).

Pages crawlées par l'audit sans capture : `/matieres/`, `/cabinet/`, `/honoraires/`, `/rendez-vous/`, `/mentions/` (l'accueil et `/matieres/` sont capturés, les autres non).

## Chiffres par page (report.json)

| Mesure | Accueil | /matieres/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| LCP desktop (ms) | 44 (img) | 64 (p.grand) | 36 (p) |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (ms, throttled) | 1328 (img) | 896 (p.chapo) | 224 (p) |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil 128x20 ») |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Mouvement en réduit | false | false | false |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | false | false | false |
| Clavier : `skipLinkFirst` | false | false | false |
| Survol : cibles / sans changement | 7 / 0 | 7 / 0 | 2 / 2 |

Remarques factuelles :
- Premier arrêt clavier de l'accueil et de `/matieres/` : lien « Aller au contenu ». Le champ `skipLinkFirst` vaut pourtant `false` sur ces deux pages.
- Page 404 : les 2 cibles de survol ne réagissent pas (`react: none`).

## Audit (audit.mjs)

- Crawl : 6 pages ; page la plus lourde `/cabinet/` (~592 KB, images 450 KB, polices 73 KB, JS 60 KB gz, CSS 5 KB gz).
- Résultat : **0 FAIL, 16 WARN**.
- WARN répétitions de phrases (14) :
  - « 10 h 30 à 12 h et 14 h à 17 h » : accueil (3x), `/matieres/` (3x), `/cabinet/` (3x), `/honoraires/` (3x), `/rendez-vous/` (6x), `/mentions/` (3x).
  - « 10 h 30 à 12 h » : accueil (2x), `/matieres/` (2x), `/cabinet/` (2x), `/honoraires/` (2x), `/rendez-vous/` (4x), `/mentions/` (2x).
  - « Droit commercial, des sociétés et contrats » : `/matieres/` (2x).
  - « Durant les vacances scolaires, le cabinet travaille à bureau fermé les » : `/rendez-vous/` (2x).
- WARN site : absence de `robots.txt` et de `sitemap`.

## Fichiers

Aucun fichier source modifié. Aucun commit.
