# QA revue 2 : oh-happy-food / awwwards (faits)

Build : `scripts/q.sh oh-happy-food-awwwards-revue2-build` exit 0, 5 pages construites.
Serveur : `dist/` sur http://127.0.0.1:4502/ (arrêté après les captures).
Captures : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-revue2/`
Journaux : `/home/user/KYW-test-restaurant/.logs/oh-happy-food-awwwards-revue2-*.log`

## Pages

### home (/oh-happy-food/awwwards/)
- Dossier : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-revue2/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-revue2/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious), 8 contrastes « à vérifier »
- Desktop : LCP 548 ms, CLS 0.003, défilement 60 fps (pire trame 17 ms), débordement X : non, cibles tactiles < 24 px : 0, éléments cachés : 0
- Mobile (throttlé) : LCP 3084 ms, CLS 0, débordement X : non, cibles < 24 px : 0, défilement 60 fps (pire trame 17 ms)
- Clavier : 12 arrêts ; lien d'évitement en premier arrêt : « Aller au contenu » (drapeau skipLinkFirst = false) ; focus invisible : 0 ; focus sans indicateur visible : 0 ; piège : non
- Survol : 7 cibles testées, 0 sans changement signalé
- Mouvement réduit : texte caché 0, animation active : non

### oh-happy-food-item (/oh-happy-food/awwwards/ateliers/)
- Dossier : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-revue2/oh-happy-food-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-revue2/oh-happy-food-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious), 10 contrastes « à vérifier »
- Desktop : LCP 392 ms, CLS 0, défilement 60 fps (pire trame 17 ms), débordement X : non, cibles < 24 px : 0, éléments cachés : 0
- Mobile (throttlé) : LCP 2608 ms (élément : img), CLS 0, débordement X : non, cibles < 24 px : 0, défilement 60 fps
- Clavier : 8 arrêts ; focus invisible : 0 ; focus sans indicateur visible : 0 ; drapeau « bloqué » (stuck) : true ; skipLinkFirst = false
- Survol : 7 cibles testées, 0 sans changement signalé
- Mouvement réduit : texte caché 0, animation active : non

### 404 (page introuvable)
- Dossier : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-revue2/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-oh-happy-food-awwwards-revue2/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1)
- Desktop : LCP 40 ms, CLS 0, débordement X : non, cibles < 24 px : 1 (« la page d'accueil » 128x20)
- Mobile (throttlé) : LCP 240 ms, CLS 0, débordement X : non, cibles < 24 px : 1 (même lien)
- Clavier : 3 arrêts, dont « (body: focus left the page) » ; focus invisible : 0 ; sans indicateur visible : 0
- Survol : 2 cibles testées

## Audit (`audit.mjs`, `scripts/q.sh oh-happy-food-awwwards-revue2-audit`)
- 0 FAIL, 2 WARN
- WARN site : « no robots.txt » ; WARN site : « no sitemap »
- 4 pages explorées ; page la plus lourde : /oh-happy-food/awwwards/, ~1073 Ko (HTML 5, JS 60 gz, CSS 6 gz, polices 136, images 865)

## Notes sur les outils
- `planche.py` ignore les options `--colonnes 4 --largeur 480` (lues comme fichiers, « ignoré ») : planches générées avec la mise en page par défaut, 1920 px de large, 19 vignettes chacune.
- Le shoot n'a produit que 3 dossiers de pages (home, oh-happy-food-item, 404) ; les dossiers ne contiennent pas de capture de la page « ateliers » en plus de l'item.
