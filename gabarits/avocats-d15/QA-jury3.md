# QA jury 3 — gabarits/avocats-d15

Build : `scripts/build-site.mjs gabarits/avocats-d15` terminé sans erreur (18 pages, journal `.logs/avocats-d15-jury3-build.log`). Serveur statique sur `dist`, port 4528, arrêté après les mesures.

Captures : `.shots-avocats-d15-jury3/<page>/` (report.json dans chaque dossier). Planches : `.shots-avocats-d15-jury3/<page>/planche.png`. Les planches ont été produites avec les options `--colonnes 4 --largeur 480` passées en fichiers : `scripts/planche.py` les a ignorées (« ignoré 4 », « ignoré 480 »), la planche sort en 1920 px de large, 5280 px de haut, 19 images.

Crawl : 17 pages explorées ; le shoot a capturé 3 dossiers (`home`, `gabarits-item` pour `/questions/`, `404`).

## Page d'accueil (`/gabarits/avocats-d15/`)

- Captures : `.shots-avocats-d15-jury3/home/` (d-00 à d-07, d-90 à d-92, h-01 à h-07, k-01 à k-04, m-01 à m-06, r-01, r-02)
- Planche : `.shots-avocats-d15-jury3/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; contraste à vérifier : 0
- CLS bureau 0,001 ; CLS mobile 0,011
- LCP bureau 104 ms (élément `p`) ; LCP mobile 3144 ms (élément `img`)
- Chargement : bureau 165 ms ; mobile 3105 ms
- Hauteur de page bureau : 6955 px
- Débordement horizontal : aucun (bureau et mobile)
- Éléments cachés contenant du texte : 0
- Fluidité de défilement : bureau 60 img/s ; mobile 46 img/s (pire trame 50 ms)
- Clavier : aucun focus non visible, aucun focus invisible, pas de piège ; pas de lien d'évitement en premier (`skipLinkFirst` : false)
- Survol : 1 cible sans changement ; 3 cibles changent uniquement par la couleur
- Cibles tactiles petites sur mobile : 0
- Mouvement réduit : pas de mouvement, 0 texte caché

## Page questions (`/gabarits/avocats-d15/questions/`, dossier `gabarits-item`)

- Captures : `.shots-avocats-d15-jury3/gabarits-item/` (d-00 à d-07, d-90 à d-92, h-01 à h-06, k-01 à k-04, m-01 à m-06, r-01, r-02)
- Planche : `.shots-avocats-d15-jury3/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation grave ; contraste à vérifier : 4
- CLS bureau 0 ; CLS mobile 0
- LCP bureau 104 ms (élément `p.chapeau`) ; LCP mobile 1060 ms (élément `p.chapeau`)
- Chargement : bureau 133 ms ; mobile 2787 ms
- Hauteur de page bureau : 6062 px
- Débordement horizontal : aucun
- Éléments cachés contenant du texte : 0
- Fluidité de défilement : bureau 60 img/s ; mobile 60 img/s
- Clavier : aucun focus non visible, aucun focus invisible, pas de piège
- Survol : 2 cibles sans changement ; 3 cibles changent uniquement par la couleur
- Cibles tactiles petites sur mobile : 0
- Mouvement réduit : pas de mouvement, 0 texte caché

## Page 404 (`/__shoot-missing-page-…`, dossier `404`)

- Captures : `.shots-avocats-d15-jury3/404/` (d-00 à d-07, d-90 à d-92, h-01, h-02, k-01, k-02, m-01 à m-06, r-01, r-02)
- Planche : `.shots-avocats-d15-jury3/404/planche.png`
- Titre : « Page introuvable · KYW », H1 « Page introuvable »
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation grave, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 pour 4,5:1 requis)
- CLS bureau 0 ; CLS mobile 0
- LCP bureau 56 ms ; LCP mobile 240 ms (élément `p`)
- Chargement : bureau 28 ms ; mobile 418 ms
- Débordement horizontal : aucun
- Cibles tactiles petites sur mobile : 1 (lien « la page d'accueil », 128×20)
- Survol : 2 cibles sans changement
- Clavier : aucun focus non visible, aucun focus invisible ; le focus quitte la page après le dernier lien

## Audit (`scripts/audit`, racine `/gabarits/avocats-d15/`)

- FAIL : 0
- WARN : 7
  - Phrase répétée 4× sur `/avocats/` : « Bail, voisinage et dégâts de gibier »
  - Phrase répétée 2× sur `/avocats/` : « Titulaire d’un master en droit de l’UCL »
  - Phrase répétée 2× sur `/avocats/` : « Prestation de serment au Barreau de Namur »
  - Phrase répétée 2× sur `/avocats/` : « Collaboratrice au sein du cabinet depuis 2026 »
  - Phrase répétée 2× sur `/matieres/circulation/` : « Comment gérer les responsabilités après un accident de la circulation »
  - Pas de `robots.txt` (site)
  - Pas de `sitemap` (site)
- Poids : page la plus lourde `/gabarits/avocats-d15/` ≈ 179 Ko ; html 14, JS 5 (gz), CSS 5 (gz), polices 92, images 63
- 17 pages explorées

## Remarques sur les mesures

- Les FPS de bureau sont ceux d'un GPU logiciel headless : valeur plancher.
- Mobile : CPU ralenti ×4, 4G lente.
- Le serveur ne couvre que `dist/gabarits/avocats-d15/` ; aucune source modifiée.
