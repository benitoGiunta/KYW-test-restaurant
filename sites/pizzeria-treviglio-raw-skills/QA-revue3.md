# QA revue 3 : pizzeria-treviglio, variante raw-skills

Faits mesurés (build, captures, audit). Aucune analyse de design.

Build : `dist/pizzeria-treviglio/raw-skills/`, sortie 0, 5 pages construites (journal `.logs/pizzeria-treviglio-raw-skills-revue3-build.log`).
Serveur de test : port 4504, arrêté après les captures.
Captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue3/`

## Pages

### Accueil (`/pizzeria-treviglio/raw-skills/`)
- Dossier de captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue3/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue3/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 40 contrastNeedsReview (à vérifier, non comptés comme violations)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 72 ms (img) ; mobile 1032 ms (img)
- FPS défilement : bureau 61 ; mobile 61
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés (glHidden) : 0 bureau ; 0 mobile
- Petites cibles tactiles : 0 bureau ; 0 mobile
- Clavier : aucun focus invisible, aucun focus sans indicateur visible, pas bloqué, pas de lien d'évitement en premier
- Hauteur de page : bureau 3659 px ; mobile 4224 px

### Carte (`/pizzeria-treviglio/raw-skills/carte/`)
- Dossier de captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue3/pizzeria-treviglio-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue3/pizzeria-treviglio-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 127 contrastNeedsReview (à vérifier)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 64 ms (h1#titre) ; mobile 884 ms (img)
- FPS défilement : bureau 60 ; mobile 61
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés (glHidden) : 0 bureau ; 0 mobile
- Petites cibles tactiles : 0 bureau ; 0 mobile
- Clavier : aucun focus invisible, aucun focus sans indicateur visible ; **focus bloqué signalé (kbStuck = true)**
- Hauteur de page : bureau 4340 px ; mobile 5453 px

### 404 (`/__shoot-missing-page-…`)
- Dossier de captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue3/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue3/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : **1 violation serious, color-contrast** (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) ; 0 contrastNeedsReview
- CLS : bureau 0 ; mobile 0
- LCP : bureau 44 ms (p) ; mobile 216 ms (p)
- FPS défilement : bureau 60 ; mobile 61
- Débordement horizontal : non
- Petites cibles tactiles : lien « la page d'accueil » 128x20 (bureau et mobile)
- Clavier : aucun focus invisible ; le focus quitte la page après « Réalisé par »

## Audit (`audit.mjs`)
- Journal : `.logs/pizzeria-treviglio-raw-skills-revue3-audit.log`
- Pages explorées : 4 ; page la plus lourde : `/pizzeria-treviglio/raw-skills/four/` (~430 KB)
- Lignes FAIL : aucune (0 FAIL)
- WARN : 7
  - `/pizzeria-treviglio/raw-skills/` : 2 tirets em/en dans le texte visible
  - `/pizzeria-treviglio/raw-skills/carte/` : 2 tirets em/en dans le texte visible
  - `/pizzeria-treviglio/raw-skills/four/` : 2 tirets em/en dans le texte visible
  - `/pizzeria-treviglio/raw-skills/four/` : phrase répétée 2 fois, « Avis relevé sur le site du restaurant »
  - `/pizzeria-treviglio/raw-skills/infos/` : 12 tirets em/en dans le texte visible
  - site : pas de robots.txt
  - site : pas de sitemap

## Points à vérifier (faits seulement)
- Page carte : `kbStuck = true` dans le rapport clavier (journal des rapports : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue3/pizzeria-treviglio-item/report.json`).
- Page 404 : 1 violation axe color-contrast (texte du pied de page).
- Page 404 : lien « la page d'accueil » sous la taille minimale de cible (128x20).
- Mesures FPS : bureau en rendu logiciel headless, seule la valeur mobile compte selon les notes du rapport.
