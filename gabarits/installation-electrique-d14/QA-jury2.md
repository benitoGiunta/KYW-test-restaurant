# QA jury 2 — installation-electrique-d14

Build : `scripts/build-site.mjs gabarits/installation-electrique-d14` : exit 0, 13 pages construites, sitemap créé. `build_ok` : true.
Serveur : `serve.mjs dist --port 4526`, arrêté après les captures.
Captures : `.shots-installation-electrique-d14-jury2/<dossier>/`. Planches : `planche.png` dans chaque dossier.
Audit : `audit.mjs http://127.0.0.1:4526/gabarits/installation-electrique-d14/` : 0 FAIL, 7 WARN, 12 pages explorées.

Note : `shoot.mjs --crawl --nav` a crawlé 12 pages mais n'a capturé que 3 dossiers (`home`, `gabarits-item`, `404`). Le dossier `404` est la sonde d'une URL inexistante, pas une page du site.

## Page d'accueil (`home`)

- URL : `/gabarits/installation-electrique-d14/`
- Captures : `.shots-installation-electrique-d14-jury2/home/` (d-*, m-*, h-*, k-*, r-*), planche : `.shots-installation-electrique-d14-jury2/home/planche.png` (1920×5280, 19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 13 `contrastNeedsReview` ; 0 sérieuse
- Bureau : LCP 1996 ms (img), CLS 0.004, débordement horizontal non, 0 élément hors écran, 0 cible trop petite, 0 élément GL caché
- Mobile (throttled) : LCP 1444 ms (img), CLS 0.002, débordement horizontal non, 0 élément hors écran, 0 cible trop petite
- FPS scroll : bureau 60, mobile 52 (pire trame 67 ms)
- Clavier : 12 arrêts, premier arrêt « Aller au contenu » (`skipLinkFirst` : false), 0 focus invisible, 0 focus bloqué
- Survol : 2 cibles sans changement visuel au survol ; autres cibles avec changement
- Mouvement réduit : `moving` true, `hiddenText` 0
- Hauteur : bureau 4763 px, mobile 6486 px

## Page remplacement de tableau (`gabarits-item`)

- URL : `/gabarits/installation-electrique-d14/remplacement-tableau/`
- Captures : `.shots-installation-electrique-d14-jury2/gabarits-item/`, planche : `.shots-installation-electrique-d14-jury2/gabarits-item/planche.png` (1920×5280, 19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 13 `contrastNeedsReview` ; 0 sérieuse
- Bureau : LCP 172 ms (img), CLS 0.004, débordement horizontal non, 0 élément hors écran, 0 cible trop petite
- Mobile (throttled) : LCP 1612 ms (img), CLS 0.002, débordement horizontal non, 0 élément hors écran, 0 cible trop petite
- FPS scroll : bureau 60, mobile 57 (pire trame 83 ms)
- Clavier : 12 arrêts, premier arrêt « Aller au contenu » (`skipLinkFirst` : false), 0 focus invisible, 0 focus bloqué
- Mouvement réduit : `moving` true, `hiddenText` 0
- Hauteur : bureau 2172 px, mobile 2838 px

## Sonde page inexistante (`404`)

- URL testée : `/__shoot-missing-page-1798017277471` (titre « Page introuvable · KYW »)
- Captures : `.shots-installation-electrique-d14-jury2/404/`, planche : `.shots-installation-electrique-d14-jury2/404/planche.png` (1920×5280, 19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis)
- Bureau : LCP 144 ms (p), CLS 0, 1 cible trop petite (« la page d'accueil » 128×20)
- Mobile (throttled) : LCP 272 ms (p), CLS 0, 1 cible trop petite
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par »), puis focus sorti de la page ; 0 focus invisible
- Survol : 2 cibles sans changement au survol
- Mouvement réduit : `moving` false

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 7
  1. `/realisations/` : phrase répétée 11 fois, « Commune et année non publiées sur le site de l’entreprise »
  2. `/tarifs/` : phrase répétée 2 fois, « à partir de 55 € HTVA »
  3. site : pas de `robots.txt`
  4. site : pas de `sitemap`
  5. `/domotique/` : image 649 KB `photos/tableau-domotique-1800.we…` (compression AVIF/WebP possible)
  6. `/travaux/` : même image 649 KB
  7. `/realisations/` : même image 649 KB
- Page la plus lourde : `/realisations/`, environ 1951 KB (images 1853 KB)

Remarque : l'audit signale « no sitemap » et « no robots.txt » alors que le build a créé `sitemap-index.xml` dans `gabarits/installation-electrique-d14/dist`. Cela ne concerne que le chemin de build du gabarit, pas la racine servie ici.
