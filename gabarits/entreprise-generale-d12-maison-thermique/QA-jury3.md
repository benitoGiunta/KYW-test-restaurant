# QA jury 3 : entreprise-generale-d12-maison-thermique

Build : `scripts/q.sh entreprise-generale-d12-maison-thermique-jury3-build` exit 0 (6 pages : 404, devis, index, postes, realisations, tva-et-demarches). Serveur local port 4522 arrêté (PID 15632).

Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d12-maison-thermique-jury3/`
Shoot : 3 pages photographiées (home, gabarits-item, 404) sur 5 pages crawlées.

## Par page

### home (`/gabarits/entreprise-generale-d12-maison-thermique/`)
- Captures : `.shots-entreprise-generale-d12-maison-thermique-jury3/home/` (d-00 à d-07, d-90 à d-92, h-01 à h-07, k-01 à k-04, m-01 à m-06, r-01, r-02, report.json)
- Planche : `.shots-entreprise-generale-d12-maison-thermique-jury3/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; contrasteNeedsReview 41 ; serious 0
- CLS : desktop 0 ; mobile 0
- LCP : desktop 92 ms (h1#outil-titre) ; mobile 1140 ms (p.lead)
- FPS scroll : desktop 58 (worst 50 ms) ; mobile 60 (worst 33 ms)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : glHidden vide ; smallTargets vide ; offenders vide ; reduced.hiddenText 0
- Clavier : stuck true ; invisibleFocus sur 3 champs `input` (sans focus visible) ; noVisibleFocus vide
- Hover : 7 cibles, toutes réagissent (`moves`)

### gabarits-item (`/gabarits/entreprise-generale-d12-maison-thermique/postes/`)
- Captures : `.shots-entreprise-generale-d12-maison-thermique-jury3/gabarits-item/` (d-00 à d-07, d-90 à d-92, h-01 à h-07, k-01 à k-04, m-01 à m-06, r-01, r-02, report.json)
- Planche : `.shots-entreprise-generale-d12-maison-thermique-jury3/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; contrasteNeedsReview 13 ; serious 0
- CLS : desktop 0 ; mobile 0
- LCP : desktop 136 ms (h1.titre) ; mobile 1508 ms (img)
- FPS scroll : desktop 60 (worst 17 ms) ; mobile 60 (worst 33 ms)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : glHidden vide ; smallTargets vide ; offenders vide
- Clavier : stuck true ; invisibleFocus vide ; noVisibleFocus vide
- Hover : 7 cibles ; h-04 (a « Les postes ») sans changement (`none`), les 6 autres réagissent

### 404 (`/__shoot-missing-page-*`, page 404)
- Captures : `.shots-entreprise-generale-d12-maison-thermique-jury3/404/` (d-00 à d-07, d-90 à d-92, h-01, h-02, k-01, k-02, m-01 à m-06, r-01, r-02, report.json)
- Planche : `.shots-entreprise-generale-d12-maison-thermique-jury3/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 36 ms (p) ; mobile 236 ms (p)
- FPS scroll : desktop 60 ; mobile 61
- Débordement horizontal : non
- Éléments cachés : smallTargets « la page d'accueil » 128x20 (desktop et mobile)
- Clavier : stuck false ; invisibleFocus vide ; noVisibleFocus vide
- Hover : h-01 et h-02 sans changement

## Audit (`audit.mjs`, racine http://127.0.0.1:4522/gabarits/entreprise-generale-d12-maison-thermique/)
- Résultat : 0 FAIL, 2 WARN
- WARN site : no robots.txt
- WARN site : no sitemap
- Pages crawlées : 5 ; page la plus lourde : `/realisations/` (~2411 KB)

## Faits d'exécution
- `scripts/planche.py` : les options `--colonnes 4 --largeur 480` ont été lues comme fichiers (« ignoré 4 », « ignoré 480 »). Les trois planches ont été produites en 1920 x 5280 px, 19 images chacune.
