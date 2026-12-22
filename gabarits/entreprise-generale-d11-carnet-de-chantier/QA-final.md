# QA final : entreprise-generale-d11-carnet-de-chantier

Build : OK (11 pages, journal `.logs/entreprise-generale-d11-carnet-de-chantier-final-build.log`).
Serveur local : port 4520, PID 30595 (arrêté après les captures).
Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-final/<page>/`.
Journaux : `.logs/entreprise-generale-d11-carnet-de-chantier-final-shoot.log`, `.logs/entreprise-generale-d11-carnet-de-chantier-final-audit.log`.

## Page d'accueil (`/gabarits/entreprise-generale-d11-carnet-de-chantier/`)

- Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-final/home/`
- Planche : `.shots-entreprise-generale-d11-carnet-de-chantier-final/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (serious 0 ; contraste à vérifier : 25)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 228 ms (h1.couverture__titre) ; mobile 1772 ms (img)
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés (glHidden) : aucun ; cibles tactiles trop petites : 0
- Clavier : 12 arrêts, aucun focus invisible, aucun piège, pas de lien d'évitement en premier
- Survol : 8 cibles testées ; 1 sans changement (h-03, « 0479 25 26 16 »)
- Mouvement réduit : pas de mouvement persistant
- Fluidité défilement : bureau 59 fps (pire trame 50 ms) ; mobile 60 fps (pire trame 33 ms)
- Chargement : bureau 413 ms (load) ; mobile 3832 ms (load)

## Page albums (`/gabarits/entreprise-generale-d11-carnet-de-chantier/albums/`)

- Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-final/gabarits-item/`
- Planche : `.shots-entreprise-generale-d11-carnet-de-chantier-final/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (serious 0 ; contraste à vérifier : 8)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 88 ms (img) ; mobile 2112 ms (img)
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés (glHidden) : aucun ; cibles tactiles trop petites : 0
- Clavier : 12 arrêts, aucun focus invisible, aucun piège, pas de lien d'évitement en premier
- Survol : 7 cibles testées ; 1 sans changement (h-04, « Entreprise Depasse »)
- Mouvement réduit : pas de mouvement persistant
- Fluidité défilement : bureau 60 fps (pire trame 17 ms) ; mobile 60 fps (pire trame 17 ms)
- Chargement : bureau 145 ms (load) ; mobile 3256 ms (load)

## Page 404 (`/__shoot-missing-page-1797982077911`, URL volontairement absente)

- Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-final/404/`
- Planche : `.shots-entreprise-generale-d11-carnet-de-chantier-final/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1 règle, `color-contrast`, impact serious, 2 nœuds : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 56 ms (p) ; mobile 220 ms (p)
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés (glHidden) : aucun ; cibles tactiles trop petites : 1 (« la page d'accueil », 128x20 px)
- Clavier : 3 arrêts, aucun focus invisible, aucun piège
- Survol : 2 cibles sans changement (« la page d'accueil », « Réalisé par »)
- Mouvement réduit : pas de mouvement persistant
- Fluidité défilement : bureau 61 fps ; mobile 61 fps

## Audit (`audit.mjs`, 10 pages explorées)

- Résultat : 0 FAIL, 2 WARN
- WARN : site sans `robots.txt` ; site sans `sitemap`
- Poids de la page la plus lourde : environ 2510 Ko (images 2363 Ko, fontes 127 Ko)

## Remarques d'exécution

- `scripts/planche.py` ne reconnaît pas `--colonnes` ni `--largeur` : ces options sont traitées comme des fichiers et ignorées (« ignoré 4 », « ignoré 480 »). Les trois planches ont donc été produites avec les réglages par défaut : 1920 x 5280 px, 19 images chacune.
- Le crawl a visité une URL inexistante (`__shoot-missing-page-1797982077911`) qui est la page 404 ; elle figure dans le rapport.
- Aucune source n'a été modifiée.
