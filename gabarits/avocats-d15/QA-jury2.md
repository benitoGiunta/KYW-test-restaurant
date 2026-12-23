# QA jury 2 — gabarits/avocats-d15

Build : `scripts/q.sh avocats-d15-jury2-build` exit 0 (18 pages, journal `.logs/avocats-d15-jury2-build.log`), build_ok true.
Serveur local : `serve.mjs dist --port 4528`, HTTP 200 sur `/gabarits/avocats-d15/`, arrêté après usage (aucun processus restant).
Captures : `.shots-avocats-d15-jury2/` (une dossier par page shootée). Le crawl a trouvé 17 pages, le shoot n'en a shooté que 3 (`home`, `gabarits-item` = /questions/, `404`).
Audit : `scripts/q.sh avocats-d15-jury2-audit` exit 0, **0 FAIL, 54 WARN**, 17 pages crawlées, page la plus lourde `/gabarits/avocats-d15/` ~179 KB.

## Planches

- home : `.shots-avocats-d15-jury2/home/planche.png` (1920×5280, 19 images)
- gabarits-item : `.shots-avocats-d15-jury2/gabarits-item/planche.png` (1920×5280, 19 images)
- 404 : `.shots-avocats-d15-jury2/404/planche.png` (1920×5280, 19 images)

Note : `scripts/planche.py` n'a pas reçu `--colonnes 4 --largeur 480` (ces valeurs ont été lues comme des fichiers, « ignoré »). Les planches sont donc faites avec les valeurs par défaut du script.

## Chiffres par page (report.json)

| Page | Console | Requêtes en échec | Axe (violations / sérieuses) | CLS desk / mob | LCP desk / mob (ms) | Débordement X | Éléments cachés (desk / mob) | Clavier |
|---|---|---|---|---|---|---|---|---|
| home `/gabarits/avocats-d15/` | 0 erreur | 0 | 0 / 0 (contraste à vérifier : 0) | 0.001 / 0.019 | 176 (p) / 1568 (img) | non / non | 0 / 0 | 12 arrêts, skip link non premier, pas de focus visible absent, pas de focus invisible, pas bloqué |
| questions `/gabarits/avocats-d15/questions/` | 0 erreur | 0 | 0 / 0 (contraste à vérifier : 5) | 0 / 0 | 248 (p.chapeau) / 1184 (p.chapeau) | non / non | 0 / 0 | 12 arrêts, skip link non premier, pas de focus visible absent, pas de focus invisible, pas bloqué |
| 404 `…/__shoot-missing-page…` | 0 erreur | 0 | 1 / 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4.36:1 pour 4.5:1 requis) | 0 / 0 | 100 (p) / 316 (p) | non / non | 0 / 0 | 2 arrêts puis le focus quitte la page, skip link non premier |

Cibles tactiles trop petites (mobile) : home 8 (liens `A` 161×21), questions 8 (même taille), 404 1 (« la page d'accueil » 128×20 ; desktop 1 aussi).
Mouvement : FPS scroll desk/mob home 60/40 (pire frame 67 ms en mobile), questions 60/57, 404 60/61. `idleMotion` false sur les trois pages.

## Survol (hover)

- home : 7 cibles ; sans changement : « Vous avez subi des dommages? », « Quel est le taux d'alcoolémie… », « Prendre rendez-vous » ; changement de couleur seul : 3 cibles (h-02, h-05, h-06) ; mouvement : 1 (h-03, « Grégory de Fauconval », filter + backgroundColor). Curseur suiveur : présent. Le lien « Le mémo entier sur avocatsheger.be » est couvert (`covered`).
- questions : 6 cibles ; sans changement : bouton « Toutes », « Heger Association », « Questions » ; changement de couleur seul : 3 (h-02, h-03, h-06). Curseur suiveur : présent.
- 404 : 2 cibles, sans changement sur les deux. Pas de curseur suiveur.

## Audit (scripts/audit.mjs) : 0 FAIL, 54 WARN

- Phrases répétées 2× à 5× sur les pages de matière (`/matieres/famille/`, `/matieres/penal/`, `/matieres/entreprises/`) : environ 50 avertissements, dont le « Le mémo entier sur avocatsheger.be ↗ Une question proche ? » répété 4 à 5 fois par page.
- `site` : pas de `robots.txt`, pas de `sitemap` (2 WARN).

## Journaux

- build : `.logs/avocats-d15-jury2-build.log`
- shoot : `.logs/avocats-d15-jury2-shoot.log`
- audit : `.logs/avocats-d15-jury2-audit.log`
- planches : `.logs/planche-avocats-d15-{home,gabarits-item,404}.log`
- serveur : `.logs/serve-avocats-d15.log`
