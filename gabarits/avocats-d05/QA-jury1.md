# QA jury 1 : gabarits/avocats-d05

Build : OK (`scripts/build-site.mjs gabarits/avocats-d05`, 17 pages, journal `.logs/avocats-d05-jury1-build.log`).
Serveur local : `dist` sur 127.0.0.1:4508, arrêté après les captures.
Capture : `.shots-avocats-d05-jury1/` (3 dossiers de pages, `summary.json` à la racine).
Audit : `.logs/avocats-d05-jury1-audit.log`, 16 pages crawlées, 0 FAIL, 11 WARN.

## Page /gabarits/avocats-d05/ (home)
- Captures : `.shots-avocats-d05-jury1/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-avocats-d05-jury1/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; serious 0 ; contraste à vérifier manuellement : 122
- CLS desktop 0 ; LCP desktop 96 ms (h1) ; LCP mobile 1328 ms (p), CLS mobile 0
- Débordement horizontal : non (desktop et mobile) ; éléments hors écran : aucun
- Petites cibles tactiles : aucune
- Clavier : 12 arrêts de focus, lien d'évitement en premier : non ; focus visible : OK ; focus bloqué : non
- Hover : 7 cibles ; FPS scroll desktop 60, mobile 57
- Mouvement réduit : pas de mouvement, texte caché 0

## Page /gabarits/avocats-d05/matieres/
- Captures : `.shots-avocats-d05-jury1/gabarits-item/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-avocats-d05-jury1/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; serious 0 ; contraste à vérifier manuellement : 71
- CLS desktop 0 ; LCP desktop 124 ms (text) ; LCP mobile 1072 ms (p.lead), CLS mobile 0
- Débordement horizontal : non ; éléments hors écran : aucun ; petites cibles : aucune
- Clavier : 12 arrêts de focus ; focus visible : OK ; focus bloqué : non
- FPS scroll desktop 60, mobile 60

## Page 404 (__shoot-missing-page)
- Captures : `.shots-avocats-d05-jury1/404/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-avocats-d05-jury1/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast` sur 2 nœuds : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1)
- CLS desktop 0 ; LCP desktop 72 ms (p) ; LCP mobile 252 ms (p), CLS mobile 0
- Petite cible tactile mobile : « la page d'accueil » 128x20 px
- Clavier : 2 arrêts de focus puis focus sorti de la page ; focus visible : OK

## Audit (`.logs/avocats-d05-jury1-audit.log`)
- FAIL : 0
- WARN : 11
  - Phrases répétées (9) : « Ressort : Cour d'appel de Liège » (7x), « Quel est le juge compétent en cas d'accident de la route ? » (12x), « C'est le Tribunal de police qui est compétente... » (12x), « Bail, voisinage et dégâts de gibier » (12x sur /, 4x sur /avocats/), « Obligations professionnelles : créances et contrats » (12x), « Ressort : Cour d'appel de Bruxelles » (3x), « Ressort : Cour d'appel de Mons » (2x), « Titulaire d'un master en droit de l'UCL... » (2x sur /avocats/)
  - Site : pas de robots.txt ; pas de sitemap (le sitemap est pourtant généré par le build, `sitemap-index.xml` dans `gabarits/avocats-d05/dist`)

## Notes d'exécution
- `scripts/planche.py` ignore les options `--colonnes` et `--largeur` : elles sont lues comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont sorties à 1920 px de large, 19 images, 5280 px de haut.
- Le shoot n'a produit que 3 pages (home, matieres, 404) alors que l'audit crawle 16 pages.
- Aucun fichier source modifié.
