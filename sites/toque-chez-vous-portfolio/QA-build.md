# QA build : toque-chez-vous / portfolio (phase test, passe build)

Statut : **incomplet**. Build OK ; captures partielles (page d'accueil complète, page menus interrompue) ; audit en échec (serveur non joignable au moment du lancement initial) ; planches non produites.

## Build
- `scripts/build-site.mjs sites/toque-chez-vous-portfolio` : exit 0, 8 pages, sortie `dist/toque-chez-vous/portfolio/`.
- Journal : `.logs/toque-chez-vous-portfolio-build-build.log`.

## Captures
Dossier : `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-portfolio-build/`
- `home/` : complet (`report.json`, 40 fichiers). Planche : non produite.
- `toque-chez-vous-item/` (menus) : interrompu après 10 fichiers, pas de `report.json`.
- `404/` : dossier vide (capture non aboutie).
- Journal : `.logs/toque-chez-vous-portfolio-build-shoot.log`. Le premier lancement a échoué (serveur non démarré, `ERR_CONNECTION_REFUSED`).

## Faits, page d'accueil (`home/report.json`)
- Erreurs console : 0 ; requêtes en échec : 0.
- Axe : 1 violation, `color-contrast` (impact serious, 1 nœud) ; 2 éléments à revoir (`contrastNeedsReview`).
- LCP desktop 152 ms (img), mobile 1008 ms (img) ; CLS desktop 0, mobile 0.
- Temps de chargement : desktop 110 ms, mobile 2128 ms.
- Débordement horizontal : non (desktop et mobile).
- Éléments hors-cible (`smallTargets`) : 0 desktop, 0 mobile ; `offenders` : 0 desktop, 0 mobile.
- Clavier : 12 arrêts de tabulation ; premier arrêt « Aller au contenu » (lien d'évitement) ; `skipLinkFirst` = false ; focus visible absent : 0 ; focus invisible : 0 ; blocage : non.
- Non mesuré : FPS de défilement et versions réduites des mesures (présents dans le rapport, non extraits).

## Audit (`scripts/q.sh … audit.mjs`)
- Le lancement de l'audit a été fait avant le démarrage du serveur : échec (2 FAIL, 0 WARN, 0 page crawlée). Il n'a pas été relancé : résultat non disponible.

## Reste à faire
1. Relancer `serve.mjs dist --port 4501`, puis la capture de la page menus et de la page 404 (`shoot.mjs --out`).
2. Relancer `audit.mjs http://127.0.0.1:4501/toque-chez-vous/portfolio/` et noter FAIL et nombre de WARN.
3. Produire les planches (`scripts/planche.py`) par dossier.
