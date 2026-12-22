# QA jury 2 — entreprise-generale-d03-nom-du-patron

Build : `gabarits/entreprise-generale-d03-nom-du-patron` → `dist/gabarits/entreprise-generale-d03-nom-du-patron/` : OK (13 pages, journal `/home/user/KYW-test-restaurant/.logs/entreprise-generale-d03-nom-du-patron-jury2-build.log`).

Serveur local : port 4504, arrêté après les captures.

## Page 1 : accueil (`/gabarits/entreprise-generale-d03-nom-du-patron/`)

- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-jury2/home/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-jury2/home/planche.png`
- report.json : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-jury2/home/report.json`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (serious 0 ; contraste à vérifier : 35)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 220 ms (span.c-nom__nom) ; mobile 1320 ms (img)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : cibles tactiles petites 0 ; éléments hors débordement 0 ; éléments WebGL masqués 0
- Clavier : 12 arrêts ; lien d'évitement en premier : non ; focus invisible : 0 ; focus bloqué : non
- Mouvement réduit : texte masqué 3 ; animation active : non
- Survol : 7 cibles

## Page 2 : fiche chantier (`/gabarits/entreprise-generale-d03-nom-du-patron/realisations/annexe-bois-terrasse/`)

- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-jury2/gabarits-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-jury2/gabarits-item/planche.png`
- report.json : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-jury2/gabarits-item/report.json`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (serious 0 ; contraste à vérifier : 8)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 100 ms (img) ; mobile 1108 ms (img)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : cibles tactiles petites 0 ; WebGL masqués 0
- Clavier : 12 arrêts ; lien d'évitement en premier : non ; focus invisible : 0 ; focus bloqué : non
- Mouvement réduit : texte masqué 0 ; animation active : non
- Survol : 6 cibles

## Page 3 : 404 (`/__shoot-missing-page-…`)

- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-jury2/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-jury2/404/planche.png`
- report.json : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-jury2/404/report.json`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 84 ms (p) ; mobile 284 ms (p)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : cibles tactiles petites 1 (desktop et mobile) ; WebGL masqués 0
- Clavier : 3 arrêts ; lien d'évitement en premier : non ; focus invisible : 0 ; focus bloqué : non
- Survol : 2 cibles

## Audit (`scripts/audit`, racine du site)

- Journal : `/home/user/KYW-test-restaurant/.logs/entreprise-generale-d03-nom-du-patron-jury2-audit.log`
- Résultat : 0 FAIL, 4 WARN
- Page la plus lourde : `/gabarits/entreprise-generale-d03-nom-du-patron/realisations/maison-brique-baie-cintree/` (~1015 Ko ; images 871 Ko)

## Notes

- La planche a été générée avec les options par défaut (3 colonnes, 640 px) : `scripts/planche.py` lit mal `--colonnes` et `--largeur` (les valeurs sont prises pour des fichiers et ignorées).
- Aucune source modifiée.
