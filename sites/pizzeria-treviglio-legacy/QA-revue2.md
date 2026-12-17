# QA revue 2 : pizzeria-treviglio, variante legacy

Faits extraits des `report.json` et de l'audit. Aucune analyse de design.

Serveur : `dist/` servi sur `http://127.0.0.1:4503/pizzeria-treviglio/legacy/` (arrêté après les captures).
Crawl : 4 pages trouvées (dont `/contact/`, page la plus lourde, ~509 KB). Captures : 3 dossiers (home, pizzeria-treviglio-item, 404).

## Pages

### home (`/pizzeria-treviglio/legacy/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue2/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue2/home/planche.png`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation (0 serious, 0 à vérifier)
- CLS : bureau 0,002 · mobile 0,007
- LCP : bureau 364 ms (h1#titre) · mobile 692 ms (h1#titre)
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés (glHidden) : aucun · offenders : aucun
- Cibles tactiles petites (bureau) : 8 (téléphone, courriel, liens de navigation, Facebook), 0 sur mobile
- Clavier : 0 focus invisible, 0 focus non visible, pas bloqué
- Mouvement réduit : 0 texte caché, pas d'animation
- Fichiers publiés : 39
- Hauteur de page : bureau 4244 px · mobile 5991 px

### pizzeria-treviglio-item (`/pizzeria-treviglio/legacy/menu/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue2/pizzeria-treviglio-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue2/pizzeria-treviglio-item/planche.png`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation (0 serious, 0 à vérifier)
- CLS : bureau 0,003 · mobile 0,002
- LCP : bureau 364 ms (img) · mobile 1532 ms (img)
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés (glHidden) : aucun · offenders : aucun
- Cibles tactiles petites (bureau) : 8, 0 sur mobile
- Clavier : 0 focus invisible, 0 focus non visible, pas bloqué
- Mouvement réduit : 0 texte caché, pas d'animation
- Fichiers publiés : 39
- Hauteur de page : bureau 9711 px · mobile 12920 px

### 404 (`/__shoot-missing-page-…`, page d'erreur)
- Dossier : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue2/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-legacy-revue2/404/planche.png`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1)
- CLS : bureau 0 · mobile 0
- LCP : bureau 32 ms (p) · mobile 216 ms (p)
- Débordement horizontal : non
- Éléments cachés : aucun
- Cibles tactiles petites : 1 (« la page d'accueil », 128x20 px en bureau)
- Clavier : 0 focus invisible, pas bloqué ; le focus quitte la page après « Réalisé par »
- Fichiers publiés : 27
- Hauteur de page : bureau 900 px · mobile 844 px

## Audit (`audit.mjs`)
- Résultat : 0 FAIL, 48 WARN
- Journal : `/home/user/KYW-test-restaurant/.logs/pizzeria-treviglio-legacy-revue2-audit.log`

## Notes techniques
- `planche.py` n'accepte pas `--colonnes` ni `--largeur` : ces options sont lues comme des fichiers (« ignoré ») et la planche est faite avec ses valeurs par défaut (1920 px de large, 19 images par planche).
- Les captures des dossiers contiennent aussi des fichiers `h-*`, `k-*`, `r-*` et `d-90`/`d-91`/`d-92` qui ne sont pas dans les planches (seuls `d-*` et `m-*` ont été pris).
- Le FPS bureau est mesuré en navigateur headless sur GPU logiciel (plancher, pas une mesure réelle).
