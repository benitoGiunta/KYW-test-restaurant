# QA jury 3 : entreprise-generale-d09-agrandir-a-la-main

Build : `build_ok` vrai (6 pages, sortie `dist/gabarits/entreprise-generale-d09-agrandir-a-la-main/`, journal `.logs/entreprise-generale-d09-agrandir-a-la-main-jury3-build.log`).
Serveur local : `http://127.0.0.1:4516/gabarits/entreprise-generale-d09-agrandir-a-la-main/` (arrêté après les captures).
Captures : `.shots-entreprise-generale-d09-agrandir-a-la-main-jury3/<page>/` (rapports `report.json` dans chaque dossier, `summary.json` à la racine).

## Par page

### Accueil (`home`)
- Captures : `.shots-entreprise-generale-d09-agrandir-a-la-main-jury3/home/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-entreprise-generale-d09-agrandir-a-la-main-jury3/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (serious 0, contrast à vérifier 0)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 96 ms ; mobile 1380 ms
- Chargement (load) : bureau 173 ms ; mobile 2519 ms
- Débordement horizontal : aucun (bureau et mobile)
- Éléments cachés (GL masqué) : aucun
- Cibles tactiles trop petites : aucune
- Clavier : aucun focus invisible, aucun blocage ; 12 arrêts de tabulation, pas de lien d'évitement en premier
- Hover : aucune cible de hover signalée
- H1 : « Agrandir, à la main »

### Page agrandissements (`gabarits-item`, `/agrandissements/`)
- Captures : `.shots-entreprise-generale-d09-agrandir-a-la-main-jury3/gabarits-item/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-entreprise-generale-d09-agrandir-a-la-main-jury3/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (serious 0, contrast à vérifier 0)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 132 ms ; mobile 920 ms
- Chargement (load) : bureau 116 ms ; mobile 1957 ms
- Débordement horizontal : aucun
- Éléments cachés : aucun
- Cibles tactiles trop petites : aucune
- Clavier : aucun focus invisible, aucun blocage ; 12 arrêts de tabulation
- H1 : « Agrandir la maison »

### Page 404 (`404`, URL de sonde `/__shoot-missing-page-*`)
- Captures : `.shots-entreprise-generale-d09-agrandir-a-la-main-jury3/404/`
- Planche : `.shots-entreprise-generale-d09-agrandir-a-la-main-jury3/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1 règle, `color-contrast`, 2 nœuds (gravité serious) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 88 ms ; mobile 344 ms
- Chargement (load) : bureau 54 ms ; mobile 485 ms
- Débordement horizontal : aucun
- Cibles tactiles trop petites : « la page d'accueil » 128x20 (bureau et mobile)
- Hover : 2 cibles sans changement au survol (h-01 « la page d'accueil », h-02 « Réalisé par »)
- Clavier : aucun focus invisible ; le focus quitte la page après « Réalisé par »
- H1 : « Page introuvable »

## Audit (`scripts/audit.mjs`, 5 pages explorées)
- Lignes FAIL : 0
- Nombre de WARN : 10
  - Phrases répétées : « Une pièce de plus, contre la maison… » (2x, page d'accueil) ; « Maçonnerie en blocs, briques, pierre, pierre bleue » (3x, accueil, et 2x, agrandissements) ; « La voiture à l'abri, accolée au pignon. » (2x) ; « Un abri ouvert sur poteaux pour la voiture ou les vélos. » (2x) ; « Dehors, de plain-pied avec la maison. » (2x) ; « Terrasse en pierre, klinkers ou bois » (2x)
  - Site : pas de `robots.txt`, pas de `sitemap`
  - Page `/realisations/` : poids d'environ 3488 Ko (cible < 3 Mo) ; HTML 6, JS 6 (gz), CSS 6 (gz), polices 53, images 3417 Ko
- Journal : `.logs/entreprise-generale-d09-agrandir-a-la-main-jury3-audit.log`

## Notes de méthode
- Les FPS de bureau sont mesurés sur rendu logiciel headless ; seuls les chiffres mobiles font foi.
- La planche a été générée sans les options `--colonnes 4 --largeur 480` : le script les a lues comme fichiers d'entrée (« ignoré ») et a produit une planche 1920 x 5280 px avec 19 images. Journal : `.logs/planche-entreprise-generale-d09-agrandir-a-la-main.log`.
- Aucune source modifiée.
