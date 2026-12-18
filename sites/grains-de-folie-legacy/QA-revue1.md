# QA revue 1 — grains-de-folie / legacy (faits)

Build : `dist/grains-de-folie/legacy/` (8 pages construites, exit 0). Serveur local 127.0.0.1:4503, arrêté après capture.
Captures : `/home/user/KYW-test-restaurant/.shots-grains-de-folie-legacy-revue1/` (summary.json à la racine).
Audit : `scripts/q.sh` journal `.logs/grains-de-folie-legacy-revue1-audit.log` ; 7 pages explorées, **0 FAIL, 73 WARN**.
Pages capturées par `shoot.mjs --crawl --nav` : 3 (home, a-propos, page 404 de contrôle).

Note planche : `scripts/planche.py` a ignoré `--colonnes` et `--largeur` (traités comme fichiers). Planches produites en 1920 px de large, 19 images chacune.

## Page : home (`/grains-de-folie/legacy/`)
- Dossier : `.shots-grains-de-folie-legacy-revue1/home/`
- Planche : `.shots-grains-de-folie-legacy-revue1/home/planche.png`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation sérieuse, 0 violation, 13 contrastes à vérifier
- CLS bureau 0,095 · CLS mobile 0,239
- LCP bureau 704 ms · LCP mobile 752 ms (élément : img sur mobile, span.fit sur bureau)
- Débordement horizontal : aucun (bureau et mobile)
- Hauteur page : bureau 5198 px · mobile 6629 px
- Cibles tactiles petites : bureau 2 (téléphone 102x22, e-mail 143x22) · mobile 1 (marque 207x20)
- Éléments cachés : texte masqué réduit 0 ; mouvement en réduit : non
- FPS défilement : bureau 61 · mobile 61 (headless, logiciel : plancher, pas une mesure matérielle)
- Clavier : lien « Aller au contenu » en premier tabulation ; aucun focus sans indication visible ; aucun focus invisible ; pas de blocage
- Survol : changements visibles sur les cibles primaires

## Page : a-propos (`/grains-de-folie/legacy/a-propos/`)
- Dossier : `.shots-grains-de-folie-legacy-revue1/grains-de-folie-item/`
- Planche : `.shots-grains-de-folie-legacy-revue1/grains-de-folie-item/planche.png`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation sérieuse, 0 violation, 13 contrastes à vérifier
- CLS bureau 0,072 · CLS mobile 0,114
- LCP bureau 368 ms · LCP mobile 616 ms (élément : img bureau, p mobile)
- Débordement horizontal : aucun
- Hauteur page : bureau 3096 px · mobile 3536 px
- Cibles tactiles petites : bureau 2 (téléphone, e-mail) · mobile 1 (marque)
- Texte masqué réduit 0 ; mouvement en réduit : non
- FPS défilement : bureau 60 · mobile 60
- Clavier : aucun focus invisible, aucun blocage ; lien d'évitement présent

## Page : 404 de contrôle (`/__shoot-missing-page-…`, non publiée)
- Dossier : `.shots-grains-de-folie-legacy-revue1/404/`
- Planche : `.shots-grains-de-folie-legacy-revue1/404/planche.png`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds : `.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1 contre 4,5:1 requis) · 0 contraste à vérifier
- CLS 0 bureau et mobile · LCP 24 ms bureau / 208 ms mobile
- Débordement : aucun · cibles petites : 1 (bureau et mobile)

## Audit (`audit.mjs`)
- FAIL : 0
- WARN : 73 (exemple : `missing og:title`, `missing og:description`, `missing og:image` sur `/grains-de-folie/legacy/`)

## Lignes FAIL
Aucune.
