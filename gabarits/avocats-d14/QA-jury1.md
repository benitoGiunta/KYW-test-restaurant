# QA jury 1 — gabarits/avocats-d14

Faits mesurés, sans analyse. Serveur local : `http://127.0.0.1:4526/gabarits/avocats-d14/` (dist/ servi par `serve.mjs`, arrêté après les mesures).

## Build

- `scripts/build-site.mjs gabarits/avocats-d14` : succès (exit 0), 17 pages, sortie `dist/gabarits/avocats-d14/`. Journal : `.logs/avocats-d14-jury1-build.log`.

## Captures

- Dossier racine : `/home/user/KYW-test-restaurant/.shots-avocats-d14-jury1/` (`summary.json` à la racine).
- Pages shootées : `home`, `gabarits-item` (`/matieres/famille/`), `404` (`/__shoot-missing-page-*`).
- Planches (`scripts/planche.py`, 19 images chacune, 1920 × 5280 px) :
  - `/home/user/KYW-test-restaurant/.shots-avocats-d14-jury1/home/planche.png`
  - `/home/user/KYW-test-restaurant/.shots-avocats-d14-jury1/gabarits-item/planche.png`
  - `/home/user/KYW-test-restaurant/.shots-avocats-d14-jury1/404/planche.png`
- Note : `planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les flags n'ont pas été appliqués.

## Mesures par page (report.json)

| Mesure | home | gabarits-item (/matieres/famille/) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast ×2 : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| contrastNeedsReview | 33 | 32 | 0 |
| CLS desktop | 0 | 0,002 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 148 (h1.fourche__titre) | 176 (h1.route__titre) | 44 (p) |
| LCP mobile (ms, throttled) | 1092 (p) | 1028 (p) | 264 (p) |
| Débordement horizontal | non (desktop et mobile) | non (desktop et mobile) | non |
| Cibles tactiles petites | desktop 0 ; mobile 1 (« Heger Association » 141×22) | desktop 0 ; mobile 1 (« Heger Association » 141×22) | 1 (« la page d'accueil » 128×20) |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 40 | 60 / 54 | 61 / 60 |
| Hauteur page desktop / mobile (px) | 6687 / 7485 | 5381 / 5413 | 900 / 844 |
| Titre (h1) | « Comment divorcer ? » | « Droit de la famille » | « Page introuvable » |

Mouvement au repos : `idleMotion` false sur les trois pages. `movingReduced` false sur les trois pages.

## Clavier

- **home** : skip link présent en premier (`skipLinkFirst` false, premier arrêt « Aller au contenu » dans la liste d'arrêts, mais la mesure `skipLinkFirst` vaut false). Focus non visible : 2 (`a "#voie-accord"`, `a "#voie-juge"`). Focus invisible : 0. Piège clavier : non.
- **gabarits-item** : focus non visible 0, focus invisible 0. Piège clavier : non.
- **404** : focus non visible 0, focus invisible 0. Focus sort de la page après « Réalisé par » (`body`). Piège clavier : non.

## Survol (hover)

- **home** : 7 cibles ; sans changement au survol : 2 (`button "Divorce"`, `a "Heger Association"`) ; changement couleur seule : 2 (`a "Exposer ma situation"`, `a "Par consentement mutuel"`) ; déplacement : 3.
- **gabarits-item** : 7 cibles ; sans changement : 2 (`a "Me Inès Pierard"`, `a "Heger Association"`) ; couleur seule : 2 (`a "Droit de la circulation routière"`, `a "Lire la réponse à « Comment divorcer par"`) ; déplacement : 3. Curseur suiveur détecté : oui.
- **404** : 2 cibles, sans changement au survol : 2 (`a "la page d'accueil"`, `a "Réalisé par"`).

## Audit (scripts/audit.mjs)

- Résultat : **0 FAIL, 60 WARN**. Journal : `.logs/avocats-d14-jury1-audit.log`.
- WARN de site : pas de `robots.txt` ; pas de `sitemap`.
- WARN « phrase répétée 2× » : 16 lignes listées dans le journal, sur les pages `/matieres/construction/`, `/matieres/bail-voisinage/`, `/matieres/penal/`, `/matieres/entreprises/` (exemples : « Ils ne doivent pas donner de motif pour cette décision. », « Comment se déroule une Cour d’assise ? »).
- Page la plus lourde : `/gabarits/avocats-d14/avocats/`, ~169 KB (HTML 5, JS 5 gz, CSS 6 gz, polices 114, images 39).
- Crawl : 16 pages.

## Fichiers produits

- `/home/user/KYW-test-restaurant/gabarits/avocats-d14/QA-jury1.md` (ce fichier)
- Journaux : `/home/user/KYW-test-restaurant/.logs/avocats-d14-jury1-*.log`, `/home/user/KYW-test-restaurant/.logs/serve-avocats-d14.log`, `/home/user/KYW-test-restaurant/.logs/planche-avocats-d14-*.log`
- Aucune source modifiée.
