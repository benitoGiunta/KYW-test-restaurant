# QA jury 2 : gabarits/avocats-d06

Build : `scripts/q.sh avocats-d06-jury2-build node scripts/build-site.mjs gabarits/avocats-d06` : exit 0, 23 pages, sortie `dist/gabarits/avocats-d06/`. Journal : `.logs/avocats-d06-jury2-build.log`.

Serveur : `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4510`, PID 2798, arrêté après les contrôles. Journal : `.logs/serve-avocats-d06.log`. Réponse HTTP 200 sur `/gabarits/avocats-d06/`.

Captures : `.shots-avocats-d06-jury2/<page>/` (`report.json` dans chaque dossier, `summary.json` à la racine). Crawl de 22 pages, 3 pages photographiées : `home`, `gabarits-item` (`/matieres/`), `404`.

Planches (contact sheets) : `.shots-avocats-d06-jury2/home/planche.png`, `.shots-avocats-d06-jury2/gabarits-item/planche.png`, `.shots-avocats-d06-jury2/404/planche.png`. Chacune fait 1920 x 5280 px, 19 images. Note : `scripts/planche.py` ne lit pas les options `--colonnes` et `--largeur` (il les prend pour des fichiers, « ignoré 4 », « ignoré 480 »). Les planches ont donc été produites avec la mise en page par défaut.

## Chiffres par page

| Métrique | home | gabarits-item (/matieres/) | 404 |
|---|---|---|---|
| URL | `/gabarits/avocats-d06/` | `/gabarits/avocats-d06/matieres/` | `/__shoot-missing-page-…` |
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop | 192 ms | 164 ms | 44 ms |
| LCP mobile | 1232 ms | 968 ms | 244 ms |
| CLS desktop | 0,001 | 0 | 0 |
| CLS mobile | 0,026 | 0,017 | 0 |
| Débordement horizontal | non (desktop et mobile) | non | non |
| Éléments hors cadre (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites | 8 (desktop), 0 (mobile) | 0 | 1 |
| FPS desktop (scroll) | 59 | 60 | 61 |
| FPS mobile (scroll) | 60 | 60 | 61 |
| Violations axe (sérieuses) | 1 : `definition-list` (`.conditions`) | 0 | 1 : `color-contrast` x2 (`.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Hover sans changement | 0 | 1 | 2 |
| Mouvement au repos | non | non | non |
| Contraste à vérifier (axe needs-review) | 270 | 89 | non renseigné |
| Motif « color only » | 1 | 0 | 0 |

Cibles tactiles petites sur desktop, home : `§ 1` à `§ 7`, 17 x 22 px. Le dernier `§ 1` apparaît deux fois dans la liste.

Remarque : les FPS desktop sont mesurés en headless sur GPU logiciel ; le rapport les signale comme un plancher.

## Audit (`scripts/q.sh avocats-d06-jury2-audit`)

Résultat : **0 FAIL, 7 WARN**. Journal : `.logs/avocats-d06-jury2-audit.log`.

- WARN `/gabarits/avocats-d06/` : phrase répétée 7 fois, « § 1 § 2 § 3 § 4 § 5 § 6 § 7 ».
- WARN `/gabarits/avocats-d06/memos/` : « Vous avez été impliqué dans un accident de la circulation ? » (2 fois).
- WARN `/gabarits/avocats-d06/memos/` : « Vous avez été victime d’une faute médicale ? » (2 fois).
- WARN `/gabarits/avocats-d06/memos/` : « Qu’est-ce qu’un contrat de bail ? » (2 fois).
- WARN `/gabarits/avocats-d06/memos/` : « Quelles sont les compétences de la Chambre du Conseil ? » (2 fois).
- WARN site : pas de `robots.txt`.
- WARN site : pas de sitemap.

Audit : 22 pages crawlées ; page la plus lourde `/gabarits/avocats-d06/avocats/`, environ 219 Ko.

## Lignes FAIL

Aucune.
