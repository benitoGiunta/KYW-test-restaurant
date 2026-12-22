# QA jury 1 : entreprise-generale-d12-maison-thermique

Build : `scripts/build-site.mjs` exit 0, 6 pages (404, devis, index, postes, realisations, tva-et-demarches). Serveur local `serve.mjs dist` port 4522, arrêté après capture.

Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d12-maison-thermique-jury1/<dossier>/` (report.json dans chaque dossier).

## Page d'accueil (`home/`)

- URL : `http://127.0.0.1:4522/gabarits/entreprise-generale-d12-maison-thermique/`
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d12-maison-thermique-jury1/home/planche.png`
- Captures : 40 fichiers (d-*, m-*, h-*, k-*, r-*, transitions)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- LCP desktop : 152 ms (`h1#outil-titre.outil__titre`) ; LCP mobile : 988 ms (`p.lead`)
- CLS desktop 0 ; CLS mobile 0
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : 0 (desktop et mobile) ; texte caché en mouvement réduit : 0
- Éléments cibles petits : 0 (desktop et mobile)
- Clavier : 10 arrêts ; focus invisible : 3 ; focus non visible : 0 ; piège clavier (`stuck`) : oui ; lien d'évitement en premier : non
- Survol : 0 sans changement ; 1 changement de couleur seul

## Page postes (`gabarits-item/`)

- URL : `http://127.0.0.1:4522/gabarits/entreprise-generale-d12-maison-thermique/postes/`
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d12-maison-thermique-jury1/gabarits-item/planche.png`
- Captures : 40 fichiers
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- LCP desktop : 68 ms (`h1.titre`) ; LCP mobile : 920 ms (`p.lead`)
- CLS desktop 0 ; CLS mobile 0
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : 0 ; texte caché en mouvement réduit : 0
- Éléments cibles petits : 0 (desktop et mobile)
- Clavier : 10 arrêts ; focus invisible : 0 ; focus non visible : 0 ; piège clavier (`stuck`) : oui ; lien d'évitement en premier : non
- Survol : 1 sans changement ; 0 changement de couleur seul

## Page 404 (`404/`)

- URL testée : `http://127.0.0.1:4522/__shoot-missing-page-1797974329845` (page introuvable, servie par le serveur)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d12-maison-thermique-jury1/404/planche.png`
- Captures : 28 fichiers
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` x2 : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
- LCP desktop : 44 ms (`p`) ; LCP mobile : 224 ms (`p`)
- CLS desktop 0 ; CLS mobile 0
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : 0 ; éléments cibles petits : 1 (`la page d'accueil` 128x20, desktop et mobile)
- Clavier : 3 arrêts ; focus invisible : 0 ; focus non visible : 0 ; piège clavier : non
- Survol : 2 sans changement

## Audit (`audit.mjs`)

- 5 pages explorées depuis la racine
- FAIL : 0
- WARN : 3
  - `/gabarits/entreprise-generale-d12-maison-thermique/realisations/` : phrase répétée 2 fois, « Postes visibles : murs et bardage. »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Page la plus lourde : `/gabarits/entreprise-generale-d12-maison-thermique/`, environ 365 KB ; HTML 5, JS 10 (gz), CSS 6 (gz), polices 44, images 300

## Journaux

- Build : `.logs/entreprise-generale-d12-maison-thermique-jury1-build.log`
- Capture : `.logs/entreprise-generale-d12-maison-thermique-jury1-shoot.log`
- Audit : `.logs/entreprise-generale-d12-maison-thermique-jury1-audit.log`
- Serveur : `.logs/serve-entreprise-generale-d12-maison-thermique.log`
