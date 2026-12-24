# QA jury 1 : entreprise-generale-d05-parcelle-aux-cles

Build : `scripts/q.sh entreprise-generale-d05-parcelle-aux-cles-jury1-build` exit 0 (7 pages, journal `.logs/entreprise-generale-d05-parcelle-aux-cles-jury1-build.log`).
Serveur : `dist` sur port 4508 (PID 32693, arrêté en fin de run). Captures : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury1/`.
Audit : 6 pages explorées, 0 FAIL, 2 WARN (site : pas de robots.txt, pas de sitemap).

## Page : home (`/gabarits/entreprise-generale-d05-parcelle-aux-cles/`)

- Captures : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury1/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury1/home/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (0 serious, 0 à revoir).
- CLS : desktop 0 / mobile 0.
- LCP : desktop 236 ms (img) / mobile 1648 ms (img).
- Débordement horizontal : non (desktop et mobile).
- Éléments cachés : 0 texte réduit ; cibles tactiles trop petites : 0.
- Clavier : focus visible ok, focus invisible 0, piège 0, skip link en premier : non. Arrêts : "Aller au contenu", logo, nav, CTA, téléphone, liens d'étapes.
- Hover : 7 cibles ; 1 sans changement ("Visite"), 3 changements de couleur seulement (Rendez-vous, téléphone x2), 1 déplacement, 2 pixels, 0 couvert.
- Mouvement réduit : pas de mouvement résiduel. Mouvement inactif : non.
- FPS : desktop 59 (scroll) / mobile 51.
- Hauteur : desktop 11955 px / mobile 8206 px.

## Page : gabarits-item (`/gabarits/entreprise-generale-d05-parcelle-aux-cles/les-etapes/`)

- Captures : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury1/gabarits-item/`
- Planche : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury1/gabarits-item/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (0 serious, 0 à revoir).
- CLS : desktop 0 / mobile 0.
- LCP : desktop 176 ms (h1) / mobile 1168 ms (p.lead).
- Débordement horizontal : non.
- Éléments cachés : 0 ; cibles tactiles trop petites : 0.
- Clavier : focus visible ok, focus invisible 0, piège 0. Arrêts : skip link, logo, nav, puis 01 à 05 (étapes).
- Hover : 7 cibles ; 2 sans changement (logo, nav "Les étapes"), 2 couleur seulement (01 Terrassement, téléphone), 2 pixels, 1 sans effet.
- Mouvement réduit : pas de mouvement résiduel.
- FPS : desktop 57 / mobile 56.
- Hauteur : desktop 10257 px / mobile 8569 px.

## Page : 404 (`/__shoot-missing-page-*`, page d'erreur)

- Captures : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury1/404/`
- Planche : `.shots-entreprise-generale-d05-parcelle-aux-cles-jury1/404/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation serious, `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4.36:1, seuil 4.5:1.
- CLS : desktop 0 / mobile 0.
- LCP : desktop 92 ms (p) / mobile 384 ms (p).
- Débordement horizontal : non.
- Éléments cachés : 0 ; cibles tactiles trop petites : 1 (lien "la page d'accueil", 128x20).
- Clavier : focus visible ok, focus invisible 0 ; 2 arrêts puis sortie du document.
- Hover : 2 cibles, aucun changement.
- FPS : desktop 61 / mobile 61.

## Audit (`scripts/q.sh entreprise-generale-d05-parcelle-aux-cles-jury1-audit`)

- 0 FAIL, 2 WARN :
  - WARN site : no robots.txt
  - WARN site : no sitemap
- Page la plus lourde : `/gabarits/entreprise-generale-d05-parcelle-aux-cles/realisations/`, environ 2814 KB (images 2681 KB).
- Journal : `.logs/entreprise-generale-d05-parcelle-aux-cles-jury1-audit.log`.

## Remarques factuelles

- Le sitemap est généré par le build (`sitemap-index.xml` dans `dist/`), mais l'audit signale son absence à la racine du site servi.
- Les FPS desktop sont mesurés en rendu logiciel headless (plancher, non représentatif).
