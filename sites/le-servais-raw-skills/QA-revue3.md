# QA revue 3 : le-servais / raw-skills

Faits mesurés sur le build courant (`dist/le-servais/raw-skills/`, servi sur 127.0.0.1:4504). Pas d'analyse de design.

Commandes : build `scripts/build-site.mjs` (exit 0, 5 pages) ; capture `shoot.mjs --crawl --nav` (4 pages explorées, 3 dossiers de captures) ; `audit.mjs` (0 FAIL, 2 WARN).

## Pages

### home (/le-servais/raw-skills/)
- Captures : `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue3/home/` (40 fichiers, dont `report.json`)
- Planche : `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue3/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 0 violation ; serious 0 ; contrastNeedsReview 18
- CLS : desktop 0 ; mobile 0
- LCP : desktop 168 ms (img) ; mobile 1184 ms (img), mobile throttlé
- Débordement horizontal : aucun (desktop et mobile)
- Éléments hors cadre (offenders) : 0 desktop, 0 mobile
- Cibles tactiles < 24 px : 8 desktop, 8 mobile (liens « 081 73 65 52 », « hello@leservais.be », « Réserver en ligne », Instagram, Facebook, Accueil, La carte, Le lieu)
- Clavier : 12 arrêts de focus ; aucun focus invisible ; aucun focus sans indicateur visible ; piège : non ; `skipLinkFirst` = false
- Survol : 2 cibles primaires testées (réaction « moves » et « color ») ; `noHoverChange` présent (voir report.json)

### le-servais-item (/le-servais/raw-skills/ fiche de carte ou pages article, 2e page du crawl)
- Captures : `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue3/le-servais-item/` (40 fichiers)
- Planche : `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue3/le-servais-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 0 violation ; serious 0 ; contrastNeedsReview 1
- CLS : desktop 0 ; mobile 0,023
- LCP : desktop 156 ms (img.assiette__img) ; mobile 1108 ms (img.assiette__img)
- Débordement horizontal : aucun (desktop et mobile)
- Éléments hors cadre (offenders) : 0 desktop, 0 mobile
- Cibles tactiles < 24 px : 8 desktop, 8 mobile
- Clavier : 12 arrêts de focus ; aucun focus invisible ; aucun focus sans indicateur visible ; `skipLinkFirst` = false
- Survol : 2 cibles primaires testées (réactions « color » et « moves »)

### 404
- Captures : `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue3/404/` (28 fichiers)
- Planche : `/home/user/KYW-test-restaurant/.shots-le-servais-raw-skills-revue3/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- axe : 1 violation `color-contrast` (serious, 2 nœuds) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (minimum 4,5:1) ; contrastNeedsReview 0
- CLS : desktop 0 ; mobile 0
- LCP : desktop 56 ms (p) ; mobile 336 ms (p)
- Débordement horizontal : aucun (desktop et mobile)
- Éléments hors cadre : 0 desktop, 0 mobile
- Cibles tactiles < 24 px : 1 desktop, 1 mobile
- Clavier : 2 arrêts de focus (« la page d'accueil », « Réalisé par ») puis sortie du document ; aucun focus invisible ; `skipLinkFirst` = false
- Survol : aucun changement de style sur les 2 cibles testées

## Audit (audit.mjs)

- FAIL : aucun (0)
- WARN (2) :
  - `site` : no robots.txt
  - `site` : no sitemap

Journal complet : `/home/user/KYW-test-restaurant/.logs/le-servais-raw-skills-revue3-audit.log`.

## Contrôles d'exécution

- Serveur statique (port 4504) arrêté par `kill` du PID 25012.
- Planches générées par `scripts/planche.py`. Les options `--colonnes 4 --largeur 480` ne sont pas lues par le script (il traite `4` et `480` comme fichiers, avertissement ignoré) : les planches sortent en 1920 px de large, 19 images chacune, soit les valeurs attendues par défaut.
- Journaux : `/home/user/KYW-test-restaurant/.logs/le-servais-raw-skills-revue3-*.log`.
