# QA final : installation-electrique-d01

Build : `scripts/q.sh installation-electrique-d01-final-build` exit 0 (11 pages, sortie `dist/gabarits/installation-electrique-d01/`). Journal : `.logs/installation-electrique-d01-final-build.log`.
Serveur local : `dist` sur le port 4500, arrêté après les captures (PID 12845).
Captures : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d01-final/`.
Audit : `.logs/installation-electrique-d01-final-audit.log`.

Note : `shoot.mjs --crawl` a produit 3 dossiers de page (404, gabarits-item, home). L'audit a crawlé 10 pages.

## Page : home (`/gabarits/installation-electrique-d01/`)

- Captures : `.shots-installation-electrique-d01-final/home/` (d-*.png, m-*.png, h-*.png, k-*.png, r-*.png, report.json)
- Planche : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d01-final/home/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (serious 0 ; 8 contrastes à vérifier)
- CLS : desktop 0, mobile 0
- LCP : desktop 124 ms (img), mobile 1088 ms (img)
- Débordements horizontaux : aucun (desktop, mobile)
- Éléments cachés (`glHidden`) : 0
- Cibles tactiles petites : 0 (desktop et mobile)
- Clavier : pas de focus invisible, pas de piège, lien d'évitement présent ; `skipLinkFirst` false (premier arrêt = « Aller au contenu »)
- Texte masqué en mouvement réduit : 1 (`hiddenText`), `moving` false
- Survol : 7 cibles ; 1 réaction de type `moves` (filter, textDecorationLine) sur le bouton « Couper le courant » ; autres cibles sans changement détecté

## Page : gabarits-item (`/gabarits/installation-electrique-d01/depannage/`)

- Captures : `.shots-installation-electrique-d01-final/gabarits-item/` (d-*.png, m-*.png, h-*.png, k-*.png, r-*.png, report.json)
- Planche : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d01-final/gabarits-item/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (serious 0 ; 8 contrastes à vérifier)
- CLS : desktop 0, mobile 0
- LCP : desktop 100 ms (img), mobile 1728 ms (img)
- Débordements horizontaux : aucun
- Éléments cachés : 0
- Cibles tactiles petites : 0
- Clavier : pas de focus invisible, pas de piège ; `skipLinkFirst` false
- Texte masqué en mouvement réduit : 0, `moving` false

## Page : 404 (`/__shoot-missing-page-1798019132891`, page « Page introuvable »)

- Captures : `.shots-installation-electrique-d01-final/404/` (d-*.png, m-*.png, h-*.png, k-*.png, r-*.png, report.json)
- Planche : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d01-final/404/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 1 serious (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour un seuil de 4,5:1)
- CLS : desktop 0, mobile 0
- LCP : desktop 52 ms (p), mobile 256 ms (p)
- Débordements horizontaux : aucun
- Éléments cachés : 0
- Cibles tactiles petites : 1 (desktop et mobile) : « la page d'accueil », 128x20
- Clavier : pas de focus invisible, pas de piège ; arrêts : « la page d'accueil », « Réalisé par », puis sortie de la page

## Audit (`scripts/q.sh installation-electrique-d01-final-audit`)

- FAIL : 0
- WARN : 3
  - `/gabarits/installation-electrique-d01/services/` : phrase répétée 2 fois, « à partir de 55 € HTVA »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Crawl : 10 pages ; page la plus lourde `/gabarits/installation-electrique-d01/realisations/` (~2168 Ko ; images 2064 Ko)

## Source

Aucune source modifiée.
