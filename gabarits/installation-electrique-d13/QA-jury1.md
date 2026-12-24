# QA jury 1 : installation-electrique-d13

Build : `scripts/build-site.mjs gabarits/installation-electrique-d13` : exit 0, 12 pages construites dans `gabarits/installation-electrique-d13/dist/` (journal `.logs/installation-electrique-d13-jury1-build.log`).
Serveur local : `dist` sur le port 4524, PID 5558, arrêté après la capture.
Captures : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d13-jury1/<page>/` (`report.json` dans chaque dossier).
Journaux : `.logs/installation-electrique-d13-jury1-shoot.log`, `.logs/installation-electrique-d13-jury1-audit.log`, `.logs/planche-installation-electrique-d13.log`.

Le crawl de capture (`shoot.mjs --crawl --nav`) a retenu 3 types de page. L'audit (`audit.mjs`) a crawlé 11 pages.

## Page d'accueil (`/gabarits/installation-electrique-d13/`), dossier `home/`

- Planche : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d13-jury1/home/planche.png` (1920 x 5280, 19 images)
- Titre : « Dyvelec | Électricien à Boninne (Namur) » ; H1 : « DU TABLEAU À LA BORNE. »
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : bureau 0 ; mobile 0
- LCP : bureau 176 ms ; mobile 1372 ms
- Débordement horizontal : non (bureau et mobile) ; éléments débordants : 0
- Petites cibles : aucune
- Texte caché (mouvement réduit) : 0
- Clavier : 12 arrêts de focus ; focus non visible 0 ; focus invisible 0 ; blocage non
- Survol : 3 cibles sans changement au survol ; 3 cibles changent seulement la couleur

## Page bornes particuliers (`.../bornes-particuliers/`), dossier `gabarits-item/`

- Planche : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d13-jury1/gabarits-item/planche.png` (1920 x 5280, 19 images)
- Titre : « Bornes de recharge pour particuliers | Dyvelec » ; H1 : « UNE BORNE CHEZ VOUS »
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : bureau 0,022 ; mobile 0
- LCP : bureau 112 ms ; mobile 1796 ms
- Débordement horizontal : non (bureau et mobile) ; éléments débordants : 0
- Petites cibles : aucune
- Texte caché (mouvement réduit) : 0
- Clavier : 12 arrêts de focus ; focus non visible 0 ; focus invisible 0 ; blocage non
- Survol : 3 cibles sans changement au survol ; 3 cibles changent seulement la couleur

## Page 404 (`/__shoot-missing-page-…`), dossier `404/`

- Planche : `/home/user/KYW-test-restaurant/.shots-installation-electrique-d13-jury1/404/planche.png` (1920 x 5280, 19 images)
- Titre : « Page introuvable · KYW » ; H1 : « Page introuvable »
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 48 ms ; mobile 340 ms
- Débordement horizontal : non ; éléments débordants : 0
- Petites cibles : « la page d'accueil » 128 x 20
- Clavier : 3 arrêts de focus ; focus non visible 0 ; focus invisible 0
- Survol : 2 cibles sans changement au survol

## Audit (`audit.mjs`), 11 pages crawlées

- Résultat : 0 FAIL, 4 WARN
- WARN : phrase répétée 2 fois, « Accès par badge RFID et facturation des recharges. » sur `/gabarits/installation-electrique-d13/`
- WARN : phrase répétée 2 fois, la même, sur `/gabarits/installation-electrique-d13/bornes-entreprises/`
- WARN : pas de `robots.txt`
- WARN : pas de `sitemap`
- Page la plus lourde : `/gabarits/installation-electrique-d13/realisations/`, environ 2245 Ko (images 2130 Ko)

## Remarques sur l'outillage

- `scripts/planche.py` a ignoré `--colonnes 4` et `--largeur 480` (les valeurs ont été lues comme fichiers : « ignoré 4 », « ignoré 480 »). Les trois planches ont été produites malgré tout, à 1920 px de large, sans ces options.
- Les rapports de bureau pour FPS sont issus d'un rendu logiciel headless : seuls les chiffres mobiles comptent.
