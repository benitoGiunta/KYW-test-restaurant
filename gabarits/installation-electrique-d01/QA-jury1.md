# QA jury 1 : installation-electrique-d01

Build : `scripts/build-site.mjs gabarits/installation-electrique-d01` exit 0 (11 pages, sortie `dist/gabarits/installation-electrique-d01/`). Serveur local `dist` sur le port 4500, arrêté après les captures.

Captures : `shoot.mjs --crawl --nav` a écrit 3 dossiers de pages dans `/home/user/KYW-test-restaurant/.shots-installation-electrique-d01-jury1/` (crawl de 10 pages, 3 seulement capturées : `home`, `gabarits-item`, `404`).

## Pages

### home (`/gabarits/installation-electrique-d01/`)
- Captures : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d01-jury1/home/` (d-*, m-*, h-*, k-*, r-* et report.json)
- Planche : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d01-jury1/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : desktop 0 ; mobile 0
- LCP : desktop 136 ms (img) ; mobile 1168 ms (img)
- Débordement horizontal : non (desktop et mobile)
- Éléments hors écran : 0
- Texte masqué en mouvement réduit : 1
- Clavier : pas de blocage ; 0 focus invisible ; 0 focus sans indicateur visible
- Survol : 1 cible sans changement, 4 cibles avec changement de couleur seul
- Mouvement d'arrière-plan à l'inactivité : non

### gabarits-item (`/gabarits/installation-electrique-d01/depannage/`)
- Captures : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d01-jury1/gabarits-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d01-jury1/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : desktop 0 ; mobile 0
- LCP : desktop 140 ms (img) ; mobile 1712 ms (img)
- Débordement horizontal : non (desktop et mobile)
- Éléments hors écran : 0
- Texte masqué en mouvement réduit : 0
- Clavier : pas de blocage ; 0 focus invisible ; 0 focus sans indicateur visible
- Survol : 2 cibles sans changement, 3 cibles avec changement de couleur seul

### 404 (`/__shoot-missing-page-*`, page introuvable)
- Captures : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d01-jury1/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d01-jury1/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 au lieu de 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 116 ms (p) ; mobile 260 ms (p)
- Débordement horizontal : non
- Cible tactile trop petite (desktop) : 1 (lien « la page d'accueil », 128x20)
- Clavier : 0 focus invisible ; 0 focus sans indicateur visible
- Survol : 2 cibles sans changement

## Audit (`audit.mjs`)
- Résultat : 0 FAIL, 3 WARN
- WARN `/gabarits/installation-electrique-d01/services/` : phrase répétée 2 fois, « à partir de 55 € HTVA »
- WARN site : « no robots.txt »
- WARN site : « no sitemap »
- Note : `dist/gabarits/installation-electrique-d01/` contient `robots.txt`, `sitemap-index.xml` et `sitemap-0.xml`. L'audit ne les trouve pas à la racine servie ici.
- Poids de la page la plus lourde : `/gabarits/installation-electrique-d01/realisations/`, environ 2168 KB (images 2064 KB)

## Limites observées
- Planches : `scripts/planche.py` ne lit pas `--colonnes` ni `--largeur` (ils sont traités comme des fichiers, « ignoré 4 », « ignoré 480 »). Les planches sont sorties en 1920 px, 19 images chacune, avec les valeurs par défaut.
- Chiffres FPS desktop : rendu logiciel headless, à prendre comme plancher.
