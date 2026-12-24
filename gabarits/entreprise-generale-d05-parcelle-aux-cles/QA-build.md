# QA build : entreprise-generale-d05-parcelle-aux-cles

Build : `node scripts/build-site.mjs gabarits/entreprise-generale-d05-parcelle-aux-cles` exit 0 (journal `.logs/entreprise-generale-d05-parcelle-aux-cles-build-build.log`), 7 pages construites.
Serveur : `dist` sur le port 4508, PID 25480, arrêté après les captures.
Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-build/`
Audit : `.logs/entreprise-generale-d05-parcelle-aux-cles-build-audit.log`

## Par page

### home
- URL : `http://127.0.0.1:4508/gabarits/entreprise-generale-d05-parcelle-aux-cles/`
- Captures : `.shots-entreprise-generale-d05-parcelle-aux-cles-build/home/` (d-00 à d-07, d-90 a/b/c, d-91, d-92, h-01 à h-07 rest/hover, k-01 à k-04, m-01 à m-06, r-01, r-02, report.json)
- Planche : `.shots-entreprise-generale-d05-parcelle-aux-cles-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (serious 0)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 120 ms (img) ; mobile 1656 ms (img)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : texte caché réduit 0 ; cibles tactiles petites 0
- Clavier : skip link absent en premier (`skipLinkFirst` false) ; focus non visible 0 ; focus invisible 0 ; piège non
- Survol : h-01 « Visite » sans changement ; h-03, h-04, h-07 changement de couleur seulement
- Mouvement : hero stabilisé à 2689 ms ; mouvement réduit non ; mouvement d'inactivité non
- FPS : desktop 60 ; mobile 59
- Hauteur page : desktop 12125 px ; mobile 8282 px
- H1 : « Les étapes de nos chantiers »

### gabarits-item (les-etapes)
- URL : `http://127.0.0.1:4508/gabarits/entreprise-generale-d05-parcelle-aux-cles/les-etapes/`
- Captures : `.shots-entreprise-generale-d05-parcelle-aux-cles-build/gabarits-item/` (d-00 à d-07, d-90 a/b/c, d-91, d-92, h-01 à h-07 rest/hover, k-01 à k-04, m-01 à m-06, r-01, r-02, report.json)
- Planche : `.shots-entreprise-generale-d05-parcelle-aux-cles-build/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (serious 0)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 84 ms (h1) ; mobile 1064 ms (p.lead)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : texte caché réduit 0 ; cibles tactiles petites 0
- Clavier : skip link absent en premier ; focus non visible 0 ; focus invisible 0 ; piège non
- Survol : h-06 « Entreprise Depasse » et h-07 « Les étapes » sans changement ; h-02 et h-05 changement de couleur seulement
- Mouvement : hero stabilisé à 2366 ms ; mouvement réduit non ; mouvement d'inactivité non
- FPS : desktop 60 ; mobile 53 (worst frame 83 ms)
- Hauteur page : desktop 10406 px ; mobile 8624 px
- H1 : « Les étapes, une par une »

### 404
- URL capturée : `http://127.0.0.1:4508/__shoot-missing-page-1797972200030` (page introuvable)
- Captures : `.shots-entreprise-generale-d05-parcelle-aux-cles-build/404/` (d-00 à d-07, d-90 a/b/c, d-91, d-92, h-01 et h-02 rest/hover, k-01, k-02, m-01 à m-06, r-01, r-02, report.json)
- Planche : `.shots-entreprise-generale-d05-parcelle-aux-cles-build/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1 (serious 1) : color-contrast x2 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 124 ms (p) ; mobile 316 ms (p)
- Débordement horizontal : non
- Éléments cachés : texte caché réduit 0 ; cibles tactiles petites 1 (« la page d'accueil » 128x20 px)
- Clavier : focus non visible 0 ; focus invisible 0 ; focus sorti de la page après « Réalisé par »
- Survol : h-01 et h-02 sans changement
- FPS : desktop 60 ; mobile 60
- H1 : « Page introuvable »

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 4 WARN
- WARN : `/gabarits/entreprise-generale-d05-parcelle-aux-cles/` : phrase répétée 2x : « Terrassement et fouilles contre une maison Album Garage et piscine »
- WARN : site : pas de robots.txt
- WARN : site : pas de sitemap
- WARN : `/gabarits/entreprise-generale-d05-parcelle-aux-cles/realisations/` : poids de page ~3342 Ko (seuil < 3 Mo)
- Crawl : 6 pages ; page la plus lourde `/realisations/` (html 4, JS 6 gz, CSS 5 gz, polices 119, images 3209)

## Notes d'exécution

- Le shoot ne couvre que 3 pages (home, les-etapes, 404) alors que l'audit en crawle 6 ; `/realisations/`, `/services/`, `/devis/` et `/rendez-vous/` n'ont pas de dossier de capture.
- `scripts/planche.py` ignore les options `--colonnes` et `--largeur` (`opts` construit par zip sur argv, les valeurs sont lues comme fichiers : « ignoré 4 », « ignoré 480 »). Les planches sont sorties à 1920 px de large, 19 images chacune (13 d-*, 6 m-*).
