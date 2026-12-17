# QA build : zorba-jambes / awwwards (passe build, phase test)

Faits seuls, extraits des `report.json` et de l'audit. Serveur local : `dist/` servi sur `http://127.0.0.1:4502/zorba-jambes/awwwards/` (arrêté ensuite).

Build : `scripts/build-site.mjs sites/zorba-jambes-awwwards` exit 0, 5 pages construites, `dist/zorba-jambes/awwwards/`.

Captures : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-build/`
Note : le crawl de capture a produit 3 dossiers (`home`, `zorba-jambes-item`, `404`). L'audit a crawlé 4 pages (dont `/histoire/` et `/reservation/`) sans dossier de capture.

## Page `home` (`/zorba-jambes/awwwards/`)

- Dossier : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-build/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation (`color-contrast`, impact serious, 2 nœuds) ; contrast à revoir (needs review) : 27
- LCP desktop : 64 ms (`h1.enseigne`) ; CLS desktop : 0
- LCP mobile : 1344 ms (`img`) ; CLS mobile : 0.014 (throttled)
- Débordement horizontal : non (desktop et mobile)
- Éléments hors écran / offenders : 0 (desktop et mobile)
- Petites cibles tactiles : desktop 1 (« Lire l'histoire de la ma », 209x23) ; mobile 1
- Clavier : 12 arrêts de focus ; focus invisible : 0 ; sans focus visible : 0 ; lien d'évitement en premier : non ; blocage : non
- Survol : éléments couverts : 0 ; sans changement au survol : 0 ; couleur seule : 1 (`h-07`, « 081 30 31 98 »)
- Mouvement réduit : mouvement actif : non ; texte caché : 0
- Notes du rapport : 4 (FPS desktop headless = plancher ; mobile à 4x CPU et 4G lente)

## Page `zorba-jambes-item` (`/zorba-jambes/awwwards/carte/`)

- Dossier : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-build/zorba-jambes-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-build/zorba-jambes-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; contrast à revoir : 245
- LCP desktop : 60 ms (`h1.t-mega`) ; CLS desktop : 0
- LCP mobile : 900 ms (`p.lede`) ; CLS mobile : 0
- Débordement horizontal : non (desktop et mobile)
- Éléments hors écran / offenders : 0 (desktop et mobile)
- Petites cibles tactiles : desktop 0 ; mobile 0
- Clavier : 12 arrêts de focus ; focus invisible : 0 ; sans focus visible : 0 ; lien d'évitement en premier : non ; blocage : non
- Survol : éléments couverts : 0 ; sans changement au survol : 0 ; couleur seule : 1
- Mouvement réduit : mouvement actif : non ; texte caché : 0

## Page 404

- Dossier : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-build/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-awwwards-build/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation (`color-contrast`, impact serious, 2 nœuds) ; contrast à revoir : 0
- LCP desktop : 40 ms (`p`) ; CLS desktop : 0
- LCP mobile : 208 ms (`p`) ; CLS mobile : 0
- Débordement horizontal : non (desktop et mobile)
- Éléments hors écran / offenders : 0 (desktop et mobile)
- Petites cibles tactiles : desktop 1 (« la page d'accueil », 128x20) ; mobile 1
- Clavier : 3 arrêts de focus ; focus invisible : 0 ; sans focus visible : 0 ; lien d'évitement en premier : non ; blocage : non
- Survol : sans changement au survol : 2 ; couverts : 0 ; couleur seule : 0
- Mouvement réduit : mouvement actif : non ; texte caché : 0

## Audit (`audit.mjs`, 4 pages crawlées)

- FAIL : 0
- WARN : 5
  - `/zorba-jambes/awwwards/` : phrase répétée 2x, « Tous les plats sont à emporter. »
  - `/zorba-jambes/awwwards/histoire/` : même phrase répétée 2x
  - `/zorba-jambes/awwwards/reservation/` : même phrase répétée 2x
  - site : pas de `robots.txt`
  - site : pas de sitemap (le journal de build indique la création de `sitemap-index.xml` dans `sites/zorba-jambes-awwwards/dist`, non vérifié dans `dist/zorba-jambes/awwwards/`)
- Poids de la page la plus lourde : `/zorba-jambes/awwwards/`, environ 1427 KB (HTML 5, JS 61 gz, CSS 6 gz, polices 54, images 1300)

Journaux : `/home/user/KYW-test-restaurant/.logs/zorba-jambes-awwwards-build-*.log`
