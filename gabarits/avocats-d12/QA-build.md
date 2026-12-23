# QA build : gabarits/avocats-d12

Build : `scripts/q.sh avocats-d12-build-build node scripts/build-site.mjs gabarits/avocats-d12` : exit 0, 14 pages construites (journal `.logs/avocats-d12-build-build.log`). Sortie `dist/gabarits/avocats-d12/`.
Serveur : `serve.mjs dist --port 4522`, PID 30993 (journal `.logs/serve-avocats-d12.log`). Réponse HTTP 200 sur `/gabarits/avocats-d12/`.
Build : `build_ok` = true.

Captures : `.shots-avocats-d12-build/<page>/` (report.json, d-*.png bureau, m-*.png mobile, h-*.png survol, k-*.png clavier, r-*.png réduit). Synthèse : `.shots-avocats-d12-build/summary.json`.
Journaux : `.logs/avocats-d12-shoot.log` non produit, voir `.logs/avocats-d12-build-shoot.log` ; audit : `.logs/avocats-d12-build-audit.log`.

Note : le journal de capture indique « 3 pages shot » (3 gabarits : accueil, page-gabarit `matieres`, 404). Le crawl a visité 13 pages (audit).

## Pages

### home : `http://127.0.0.1:4522/gabarits/avocats-d12/`
- Planche : `.shots-avocats-d12-build/home/planche.png` (1920 × 5280, 19 vignettes)
- Captures : `.shots-avocats-d12-build/home/`
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation (0 sérieuse), 4 contrastes à vérifier (`contrastNeedsReview` 4).
- CLS : bureau 0 ; mobile 0.
- LCP : bureau 128 ms (h1) ; mobile 1112 ms (h1).
- Débordement horizontal : non (bureau et mobile).
- Éléments cachés : `glHidden` vide ; texte masqué en mouvement réduit 0.
- Cibles tactiles petites : 1 (« Aller au contenu » 125×22 bureau, 117×20 mobile).
- Clavier : 12 arrêts ; focus visible absent : 0 ; focus invisible : 0 ; piège : non. Premier arrêt : lien « Aller au contenu » (`skipLinkFirst` false).
- Survol : 4 cibles sans changement, 4 cibles avec changement de couleur seule.
- FPS défilement : bureau 60 ; mobile 59.

### gabarits-item (page-gabarit `matieres`) : `http://127.0.0.1:4522/gabarits/avocats-d12/matieres/`
- Planche : `.shots-avocats-d12-build/gabarits-item/planche.png` (1920 × 5280, 19 vignettes)
- Captures : `.shots-avocats-d12-build/gabarits-item/`
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation, 0 à vérifier.
- CLS : bureau 0 ; mobile 0.001.
- LCP : bureau 128 ms (h1) ; mobile 1160 ms (`p.lead`).
- Débordement horizontal : non.
- Éléments cachés : `glHidden` vide ; texte masqué en mouvement réduit 0.
- Cibles tactiles petites : 1 (« Aller au contenu »).
- Clavier : 12 arrêts ; focus visible absent : 0 ; focus invisible : 0 ; piège : non.
- Survol : 2 cibles sans changement, 3 avec changement de couleur seule.
- FPS défilement : bureau 60 ; mobile 60.

### 404 : `http://127.0.0.1:4522/__shoot-missing-page-1797995304982`
- Planche : `.shots-avocats-d12-build/404/planche.png` (1920 × 5280, 19 vignettes)
- Captures : `.shots-avocats-d12-build/404/`
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 1 violation sérieuse `color-contrast` (2 nœuds, pied de page : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).
- CLS : bureau 0 ; mobile 0.
- LCP : bureau 56 ms (p) ; mobile 256 ms (p).
- Débordement horizontal : non.
- Éléments cachés : texte masqué en mouvement réduit 0.
- Cibles tactiles petites : 1 (« la page d'accueil » 128×20).
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par ») puis sortie de la page ; focus visible absent : 0 ; focus invisible : 0.
- Survol : 2 cibles sans changement.
- FPS défilement : bureau 60 ; mobile 60.

## Audit (`audit.mjs`, 13 pages crawlées)
- FAIL : 0
- WARN : 24
- Poids : page la plus lourde `/gabarits/avocats-d12/` ~253 Ko (HTML 8, JS 78 gz, CSS 4 gz, polices 119, images 44).
- WARN récurrents : tirets cadratins ou demi-cadratins dans le texte visible (1 à 3 par page, sur accueil, contact, rendez-vous, mentions, honoraires et six pages `situations/*`) ; phrase répétée 3 fois sur `rendez-vous` (« Exemple, à confirmer par le cabinet ») ; site sans `robots.txt` ; site sans sitemap.
