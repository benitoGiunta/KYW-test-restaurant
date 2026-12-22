# QA jury 1 : entreprise-generale-d01-coupe-de-mur

Build : `scripts/q.sh entreprise-generale-d01-coupe-de-mur-jury1-build` : exit 0, 13 pages (journal `.logs/entreprise-generale-d01-coupe-de-mur-jury1-build.log`).
Serveur : `dist` sur port 4500 (arrêté après la mesure).
Crawl : 12 pages (`--crawl --nav`), audit : 0 FAIL, 2 WARN.

Capture : `.shots-entreprise-generale-d01-coupe-de-mur-jury1/summary.json`.

## Page accueil

- Dossier : `.shots-entreprise-generale-d01-coupe-de-mur-jury1/home/`
- Planche : `.shots-entreprise-generale-d01-coupe-de-mur-jury1/home/planche.png` (1920 x 5280, 19 images)
- Rapport : `.shots-entreprise-generale-d01-coupe-de-mur-jury1/home/report.json`
- URL : `/gabarits/entreprise-generale-d01-coupe-de-mur/`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 0 serious ; 10 contrastNeedsReview
- LCP desktop : 100 ms (élément h1) ; LCP mobile : 1980 ms (élément p.lead)
- CLS desktop : 0 ; CLS mobile : 0
- Débordement horizontal : non (desktop et mobile) ; éléments hors écran (offenders) : 0
- Cibles tactiles trop petites : 0 (desktop et mobile)
- Éléments cachés (glHidden) : 0 ; texte caché (reduced) : 0 ; mouvement en reduced-motion : non
- Clavier : 12 arrêts de focus ; lien d'évitement en premier : non ; focus visible manquant : 0 ; focus invisible : 0 ; focus bloqué : non
- Hover : 2 cibles mesurées ; réaction constatée sur « Demander un devis »

## Page services

- Dossier : `.shots-entreprise-generale-d01-coupe-de-mur-jury1/gabarits-item/`
- Planche : `.shots-entreprise-generale-d01-coupe-de-mur-jury1/gabarits-item/planche.png` (1920 x 5280, 19 images)
- Rapport : `.shots-entreprise-generale-d01-coupe-de-mur-jury1/gabarits-item/report.json`
- URL : `/gabarits/entreprise-generale-d01-coupe-de-mur/services/`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 0 serious ; 3 contrastNeedsReview
- LCP desktop : 144 ms ; LCP mobile : 992 ms
- CLS desktop : 0 ; CLS mobile : 0
- Débordement horizontal : non ; offenders : 0 ; cibles tactiles trop petites : 0
- Éléments cachés : 0 ; texte caché : 0 ; mouvement en reduced-motion : non
- Clavier : 9 arrêts de focus ; focus visible manquant : 0 ; focus invisible : 0 ; focus bloqué (stuck) : oui
- Hover : 7 cibles mesurées

## Page 404

- Dossier : `.shots-entreprise-generale-d01-coupe-de-mur-jury1/404/` (URL absente volontairement, `__shoot-missing-page-*`)
- Planche : `.shots-entreprise-generale-d01-coupe-de-mur-jury1/404/planche.png` (1920 x 5280, 19 images)
- Rapport : `.shots-entreprise-generale-d01-coupe-de-mur-jury1/404/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast`, 2 noeuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- LCP desktop : 36 ms ; LCP mobile : 240 ms
- CLS desktop : 0 ; CLS mobile : 0
- Débordement horizontal : non ; offenders : 0
- Cibles tactiles trop petites : 1 (desktop et mobile) : « la page d'accueil » 128 x 20
- Clavier : 2 arrêts de focus ; focus visible manquant : 0 ; focus bloqué : non
- Hover : 2 cibles mesurées, aucune réaction

## Audit (`audit.mjs`, 12 pages crawlées)

- WARN site : pas de robots.txt
- WARN site : pas de sitemap
- FAIL : 0
- Poids de la page la plus lourde (`/gabarits/entreprise-generale-d01-coupe-de-mur/`) : ~1314 Ko ; HTML 7, JS 61 (gz), CSS 5 (gz), polices 71, images 1169

## Notes de mesure

- Planches : `scripts/planche.py` n'accepte pas `--colonnes` ni `--largeur` ; ces options sont lues comme fichiers (« ignoré », journal `.logs/planche-entreprise-generale-d01-coupe-de-mur.log`). Les planches ont été produites avec les colonnes par défaut.
- Les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, non représentatif). Les valeurs mobiles sont en CPU x4 et 4G lente.
- Aucune source modifiée.
