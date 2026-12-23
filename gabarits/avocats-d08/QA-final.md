# QA final — gabarits/avocats-d08

Build : `scripts/q.sh avocats-d08-final-build node scripts/build-site.mjs gabarits/avocats-d08` → exit 0, 16 pages, journal `.logs/avocats-d08-final-build.log`. Sitemap créé.
Serveur : `serve.mjs dist --port 4514` (PID 32173), arrêté après les captures.
Captures : `scripts/q.sh avocats-d08-final-shoot` (exit 0) ; audit : `avocats-d08-final-audit` (exit 0).
Dossier des captures : `/home/user/KYW-test-restaurant/.shots-avocats-d08-final/`

## Pages capturées (3 dossiers)

Le crawl a trouvé 15 pages, mais `shoot.mjs` n'a produit de dossier que pour 3 : accueil, `avocats/` (gabarits-item) et une URL inexistante (404).

### home — `/gabarits/avocats-d08/`
- Captures : `.shots-avocats-d08-final/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-avocats-d08-final/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1 sérieuse (`label-content-name-mismatch`, `.bandeau__marque`) ; 57 contrastes à vérifier (contrastNeedsReview)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 100 ms (h1.q__haut) ; mobile 1004 ms (p.reponse)
- FPS défilement : bureau 60 ; mobile 61
- Débordement horizontal : non
- Éléments cachés (texte masqué en mouvement réduit) : 0
- Mouvement réduit : pas de mouvement
- Cibles tactiles petites : 1 (mobile, « HEGER » 82x19)
- Clavier : 12 arrêts de focus ; focus invisible 0 ; focus bloqué non ; lien d'évitement en premier non
- Survol : 1 cible sans changement (summary), 3 à changement de couleur seule

### gabarits-item — `/gabarits/avocats-d08/avocats/`
- Captures : `.shots-avocats-d08-final/gabarits-item/`
- Planche : `.shots-avocats-d08-final/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1 sérieuse (`label-content-name-mismatch`, `.bandeau__marque`) ; 35 contrastes à vérifier
- CLS : bureau 0 ; mobile 0
- LCP : bureau 96 ms (h1.q__haut) ; mobile 1248 ms (img)
- FPS défilement : bureau 60 ; mobile 60
- Débordement horizontal : non
- Éléments cachés : 0 ; mouvement réduit : pas de mouvement
- Cibles tactiles petites : 1 (mobile, « HEGER » 82x19)
- Clavier : 12 arrêts de focus ; focus invisible 0 ; focus bloqué non
- Survol : 0 cible sans changement, 2 à changement de couleur seule

### 404 — `/__shoot-missing-page-…` (page 404 du site)
- Captures : `.shots-avocats-d08-final/404/`
- Planche : `.shots-avocats-d08-final/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1 sérieuse (`color-contrast` x2 : `.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 56 ms (p) ; mobile 252 ms (p)
- FPS défilement : bureau 60 ; mobile 60
- Débordement horizontal : non
- Clavier : 2 arrêts de focus ; focus invisible 0
- Survol : 2 cibles sans changement
- Cibles tactiles petites : 1 (mobile, « la page d'accueil » 128x20)

## Audit (`audit.mjs`)
- Résultat : 0 FAIL, 53 WARN
- Crawl : 15 pages, poids le plus lourd `/gabarits/avocats-d08/` ~111 KB
- WARN site : pas de `robots.txt` ; pas de `sitemap` (le build génère `sitemap-index.xml`, non détecté par l'audit)
- WARN « phrase répétée » : 51 (accueil non concerné ; `matieres/bail-voisinage/` 4, `matieres/famille/` 6, `matieres/entreprises/` 4 — parmi les lignes affichées ; le total de 53 WARN inclut les 2 WARN site)

## Notes d'outil
- `planche.py` a traité `--colonnes 4 --largeur 480` comme des chemins de fichiers (« ignoré 4 », « ignoré 480 ») : les 3 planches ont été produites avec la mise en page par défaut, 1920 x 5280 px, 19 images chacune.
