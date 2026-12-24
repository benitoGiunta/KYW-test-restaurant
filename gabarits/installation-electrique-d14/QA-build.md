# QA build : installation-electrique-d14

Source : `gabarits/installation-electrique-d14/` · build via `scripts/build-site.mjs` · serveur local `dist/` sur le port 4526 (arrêté après la passe).

## Build

- `scripts/build-site.mjs` : succès (exit 0), 13 pages construites en 2,52 s, `sitemap-index.xml` créé.
- Journal : `.logs/installation-electrique-d14-build-build.log`.

## Pages captées (crawl + nav)

Le crawl a trouvé 12 pages ; le shoot a produit 3 dossiers de captures, un par type de page.

### home (`/gabarits/installation-electrique-d14/`)

- Captures : `.shots-installation-electrique-d14-build/home/` (d-*, h-*, k-*, m-*, r-*)
- Planche : `.shots-installation-electrique-d14-build/home/planche.png`
- report.json : `.shots-installation-electrique-d14-build/home/report.json`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation
- LCP : desktop 2140 ms · mobile 5596 ms
- CLS : desktop 0,004 · mobile 0,002
- Débordement horizontal : non (desktop et mobile) · éléments débordants : 0
- Cibles tactiles petites : 0
- H1 : « Votre tableau électrique, ouvert. »
- Clavier : 12 arrêts de focus, aucun focus invisible, aucun focus sans indicateur visible, pas de piège, pas de lien d'évitement en premier
- Survol : 3 cibles sans changement au survol
- Mouvement réduit : texte masqué 0 ; écran encore en mouvement 1,5 s après chargement (`moving: true`)

### gabarits-item (`/gabarits/installation-electrique-d14/remplacement-tableau/`)

- Captures : `.shots-installation-electrique-d14-build/gabarits-item/`
- Planche : `.shots-installation-electrique-d14-build/gabarits-item/planche.png`
- report.json : `.shots-installation-electrique-d14-build/gabarits-item/report.json`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation
- LCP : desktop 156 ms · mobile 6240 ms
- CLS : desktop 0,004 · mobile 0,002
- Débordement horizontal : non · éléments débordants : 0
- Cibles tactiles petites : 0
- H1 : « Remplacer son tableau »
- Clavier : 12 arrêts de focus, aucun focus invisible ni sans indicateur, pas de piège
- Survol : 3 cibles sans changement au survol
- Mouvement réduit : texte masqué 0 ; écran encore en mouvement 1,5 s après chargement (`moving: true`)

### 404 (`/__shoot-missing-page-…`, page introuvable volontaire)

- Captures : `.shots-installation-electrique-d14-build/404/`
- Planche : `.shots-installation-electrique-d14-build/404/planche.png`
- report.json : `.shots-installation-electrique-d14-build/404/report.json`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 2 violations `color-contrast` (sérieuse, 2 nœuds) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 pour un seuil de 4,5:1
- LCP : desktop 48 ms · mobile 272 ms
- CLS : 0 · 0
- Débordement horizontal : non · éléments débordants : 0
- Cibles tactiles petites : 1 (« la page d'accueil », 128×20 px)
- H1 : « Page introuvable »
- Clavier : 3 arrêts de focus, sans anomalie
- Survol : 2 cibles sans changement au survol
- Mouvement réduit : texte masqué 0 ; `moving: false`

## Audit (`scripts/audit`, racine `http://127.0.0.1:4526/gabarits/installation-electrique-d14/`)

- Bilan : 0 FAIL, 3 WARN
- WARN 1 : `/gabarits/installation-electrique-d14/tarifs/` · phrase répétée 2 fois : « à partir de 55 € HTVA »
- WARN 2 : site · pas de `robots.txt`
- WARN 3 : site · pas de `sitemap`
- Note : le sitemap est pourtant généré par le build (`sitemap-index.xml`) ; le contrôle de l'audit ne le détecte pas.
- Page la plus lourde : `/gabarits/installation-electrique-d14/realisations/`, ~1553 Ko (images 1455 Ko, fontes 83 Ko, JS 5 Ko gz, CSS 5 Ko gz)
- 12 pages explorées au total.

## Divers

- Planches : le script `scripts/planche.py` a ignoré les options `--colonnes 4 --largeur 480` (traitées comme des fichiers, « ignoré 4 » / « ignoré 480 »). Les planches sont donc sorties à la largeur par défaut : 1920 × 5280 px, 19 images chacune.
- Journaux : `.logs/installation-electrique-d14-build-shoot.log`, `.logs/installation-electrique-d14-build-audit.log`, `.logs/planche-installation-electrique-d14.log`.
- Serveur local arrêté (PID 6634, journal `.logs/serve-installation-electrique-d14.log`).
- Aucune source modifiée.
