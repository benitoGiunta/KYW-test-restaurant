# QA final — gabarits/avocats-d02

Build : `scripts/build-site.mjs gabarits/avocats-d02` : exit 0, 22 pages, sitemap créé dans `gabarits/avocats-d02/dist`. Journal : `.logs/avocats-d02-final-build.log`.
Serveur : `serve.mjs dist --port 4502` (PID 3217, arrêté après QA). URL testée : `http://127.0.0.1:4502/gabarits/avocats-d02/`.
Captures : `.shots-avocats-d02-final/` (journal `.logs/avocats-d02-final-shoot.log`). Audit : `.logs/avocats-d02-final-audit.log`.

## Pages

### home — `/gabarits/avocats-d02/`
- Captures : `.shots-avocats-d02-final/home/` (d-*, m-*, h-*, k-*, r-*), planche `.shots-avocats-d02-final/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0
- CLS : bureau 0,004 ; mobile 0
- LCP : bureau 132 ms ; mobile 1064 ms
- Débordement horizontal : non (bureau et mobile) ; éléments hors écran : 0 ; texte caché (réduit) : 0
- Cibles tactiles petites : 0
- Clavier : 12 arrêts, pas de lien d'évitement en premier, 0 focus invisible, 0 focus bloqué
- Survol : 0 cible sans changement ; 6 indications de couleur seule (colorOnly)
- Mouvement réduit : 0 élément en mouvement ; idleMotion : non
- FPS : bureau 60 (rendu logiciel), mobile 60

### gabarits-item — `/gabarits/avocats-d02/matieres/`
- Captures : `.shots-avocats-d02-final/gabarits-item/`, planche `.shots-avocats-d02-final/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0
- CLS : bureau 0,01 ; mobile 0
- LCP : bureau 112 ms ; mobile 1056 ms
- Débordement horizontal : non ; éléments hors écran : 0 ; texte caché (réduit) : 0
- Cibles tactiles petites : 0
- Clavier : 12 arrêts, pas de lien d'évitement en premier, 0 focus invisible, 0 focus bloqué
- Survol : 2 cibles sans changement ; 1 indication de couleur seule
- idleMotion : oui (mouvement au repos)
- FPS : bureau 60 (rendu logiciel), mobile 60

### 404 — `/__shoot-missing-page-…` (page « Page introuvable »)
- Captures : `.shots-avocats-d02-final/404/`, planche `.shots-avocats-d02-final/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1 (serious) `color-contrast` x2 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 64 ms ; mobile 240 ms
- Débordement horizontal : non ; éléments hors écran : 0
- Cibles tactiles petites : 1 (« la page d'accueil », 128x20)
- Clavier : 3 arrêts, 0 focus invisible, 0 focus bloqué
- Survol : 2 cibles sans changement

Remarque : la page 404 est atteinte par le crawl sur une URL inexistante ; elle est servie par le site (titre « Page introuvable · KYW »).

## Audit (`audit.mjs`)
- 0 FAIL, 9 WARN
- WARN (répétition de phrase, 2x) : `/matieres/circulation/` « Vous avez été impliqué dans un accident de la circulation ? » ; `/matieres/responsabilite-medicale/` « Vous avez été victime d’une faute médicale ? » ; `/matieres/bail-voisinage/` « Bail, voisinage et dégâts de gibier » et « Qu’est-ce qu’un contrat de bail ? » ; `/matieres/penal/` « Quelles sont les compétences de la Chambre du Conseil ? » ; `/matieres/entreprises/` « Obligations professionnelles : créances et contrats » ; `/avocats/pierard/` « Bail, voisinage et dégâts de gibier »
- WARN site : pas de robots.txt ; pas de sitemap (le sitemap est pourtant généré dans `dist/`, voir build)
- Crawl : 21 pages ; poids de la page la plus lourde (`/gabarits/avocats-d02/`) : ~275 KB

## Notes de méthode
- La planche a été lancée avec `--colonnes 4 --largeur 480`, mais ces options n'ont pas été reconnues par `scripts/planche.py` (lues comme fichiers, « ignoré 4 », « ignoré 480 »). Les planches ont été produites quand même : 19 images, 1920 x 5280 px chacune.
- `shoot.mjs` a produit 3 dossiers de page (home, gabarits-item, 404), pas une capture par page du crawl.
- Les FPS bureau sont mesurés en rendu logiciel headless : valeur plancher seulement.
