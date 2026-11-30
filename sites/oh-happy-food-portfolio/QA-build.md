# QA build : oh-happy-food / portfolio

Faits extraits des captures et de l'audit (serveur local `dist/` sur 127.0.0.1:4501, arrêté ensuite). Aucune analyse de design.

Build : `scripts/build-site.mjs sites/oh-happy-food-portfolio` exit 0, 7 pages, sitemap créé.

Captures : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-build/`

## Pages

### home (`/oh-happy-food/portfolio/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-build/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (dont 0 serious) ; contraste à vérifier (contrastNeedsReview) : 43
- LCP desktop : 128 ms (élément img) ; LCP mobile : 3756 ms (élément img, mobile throttlé)
- CLS desktop : 0 ; CLS mobile : 0
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés / cibles trop petites : 0 (desktop et mobile)
- Chargement : desktop 224 ms, mobile 3691 ms
- Scroll FPS : desktop 60 (pire frame 33 ms), mobile 60 (pire frame 17 ms)
- Clavier : 12 arrêts de focus, pas de piège, focus invisible 0, focus sans indicateur visible 0, lien d'évitement en premier : non
- Survol : 7 cibles ; 2 sans changement au survol ; 1 changement de couleur seulement ; 0 couvertes ; suiveur de curseur présent
- Mouvement réduit : pas de mouvement actif, 0 texte caché

### 404 (`/__shoot-missing-page-…`, page 404 servie)
- Dossier : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-build/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-build/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1, impact serious, règle `color-contrast` (2 nœuds) ; contraste à vérifier : 0
- LCP desktop : 32 ms (élément p) ; LCP mobile : 220 ms (élément p)
- CLS desktop : 0 ; CLS mobile : 0
- Débordement horizontal : non
- Cibles trop petites : 1 sur desktop et mobile (« la page d'accueil », 128x20 px)
- Chargement : desktop 19 ms, mobile 404 ms
- Scroll FPS : desktop 61, mobile 61
- Clavier : 3 arrêts de focus, pas de piège, lien d'évitement en premier : non
- Survol : 2 cibles, 2 sans changement au survol
- Mouvement réduit : 0 texte caché

### oh-happy-food-item (`/oh-happy-food/portfolio/ateliers/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-build/oh-happy-food-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-portfolio-build/oh-happy-food-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (dont 0 serious) ; contraste à vérifier : 55
- LCP desktop : 220 ms (élément img) ; LCP mobile : 1208 ms (élément p.lead)
- CLS desktop : 0 ; CLS mobile : 0
- Débordement horizontal : non
- Cibles trop petites : 0
- Chargement : desktop 182 ms, mobile 4288 ms
- Scroll FPS : desktop 60, mobile 60
- Clavier : 12 arrêts de focus, pas de piège, lien d'évitement en premier : non
- Survol : 7 cibles ; 1 sans changement au survol ; 5 changements de couleur seulement ; 0 couvertes ; suiveur de curseur présent
- Mouvement réduit : pas de mouvement actif, 0 texte caché

## Audit (`audit.mjs`)

- 6 pages crawlées, page la plus lourde `/oh-happy-food/portfolio/` : ~2130 Ko (html 22, JS 61 gz, CSS 6 gz, polices 89, images 1952)
- Résultat : **0 FAIL, 2 WARN**
- WARN : `no robots.txt` ; `no sitemap` (le sitemap est pourtant généré par le build dans `dist/`, le contrôle de l'audit ne le trouve pas à l'URL testée)

## Notes de méthode

- Les planches ont été produites avec `scripts/planche.py` ; les options `--colonnes 4 --largeur 480` ont été lues comme fichiers d'entrée (message « ignoré »). Les planches font 1920 x 5280 px, 19 images chacune.
- La page 404 est celle servie pour une URL inexistante.
- Aucun fichier source modifié, aucun commit.
