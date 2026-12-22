# QA build — entreprise-generale-d04-registre-des-chantiers

Faits issus du build, des captures (`shoot.mjs --crawl --nav`), de l'audit (`audit.mjs`) et des `report.json`. Dossier des captures : `.shots-entreprise-generale-d04-registre-des-chantiers-build/`.

## Build

- `scripts/build-site.mjs gabarits/entreprise-generale-d04-registre-des-chantiers` : exit 0, 12 pages construites en 1,83 s, `sitemap-index.xml` créé. Journal : `.logs/entreprise-generale-d04-registre-des-chantiers-build-build.log`.
- Serveur statique (`serve.mjs dist --port 4506`) : répond HTTP 200. Arrêté après contrôle.

## Pages capturées

Le `shoot.mjs --crawl` a listé 11 pages (audit) mais n'a capturé que 3 dossiers.

### home (`/gabarits/entreprise-generale-d04-registre-des-chantiers/`)
- Captures : `.shots-entreprise-generale-d04-registre-des-chantiers-build/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d04-registre-des-chantiers-build/home/planche.png`
- Erreurs console : 0 · Requêtes en échec : 0
- Axe : 0 violation (0 serious, 0 à vérifier)
- CLS : bureau 0 · mobile 0
- LCP : bureau 128 ms (h1.tete__titre) · mobile 1312 ms (img)
- Débordement horizontal : non (bureau et mobile) · éléments cachés : 0 · cibles tactiles petites : 0
- Clavier : pas de lien d'évitement en premier · focus invisible : 0 · focus bloqué : non
- Survol : 2 cibles sans changement, 4 changements de couleur seule
- Mouvement réduit : pas de mouvement persistant
- FPS : bureau 60 · mobile 57

### gabarits-item (`/gabarits/entreprise-generale-d04-registre-des-chantiers/services/`)
- Captures : `.shots-entreprise-generale-d04-registre-des-chantiers-build/gabarits-item/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d04-registre-des-chantiers-build/gabarits-item/planche.png`
- Erreurs console : 0 · Requêtes en échec : 0
- Axe : 0 violation (0 serious, 1 contraste à vérifier)
- CLS : bureau 0 · mobile 0
- LCP : bureau 60 ms (h1.tete__titre) · mobile 968 ms (li)
- Débordement horizontal : non · éléments cachés : 0 · cibles tactiles petites : 0
- Clavier : pas de lien d'évitement en premier · focus invisible : 0 · focus bloqué : non
- Survol : 0 cible sans changement, 5 changements de couleur seule
- Mouvement réduit : pas de mouvement persistant
- FPS : bureau 60 · mobile 55

### 404 (`/__shoot-missing-page-…`, page d'erreur)
- Captures : `.shots-entreprise-generale-d04-registre-des-chantiers-build/404/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d04-registre-des-chantiers-build/404/planche.png`
- Erreurs console : 0 · Requêtes en échec : 0
- Axe : 2 violations `color-contrast` (serious) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- CLS : bureau 0 · mobile 0
- LCP : bureau 128 ms (p) · mobile 292 ms (p)
- Débordement horizontal : non · éléments cachés : 0 · cibles tactiles petites : 1 (lien « la page d'accueil », 128x20)
- Clavier : focus invisible : 0 · focus bloqué : non
- Survol : 2 cibles sans changement
- FPS : bureau 60 · mobile 60

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 6 WARN
- WARN `services/` : phrase répétée 3 fois, « Annexe bardée de bois et terrasse »
- WARN `realisations/annexe-bois-terrasse/` : meta description de 192 caractères (cible 50-160)
- WARN `realisations/maison-brique-baie-cintree/` : meta description de 181 caractères
- WARN `realisations/batiment-en-pierre/` : meta description de 171 caractères
- WARN site : pas de robots.txt
- WARN site : pas de sitemap (l'audit ne voit pas `sitemap-index.xml` du build)
- Page la plus lourde : `realisations/maison-brique-baie-cintree/`, ~938 KB (html 3, JS 5 gz, CSS 5 gz, polices 55, images 871)

## Planches

- Les trois planches ont été produites, mais `planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Chaque planche est donc sur la disposition par défaut : 1920 × 5280 px, 19 images.
