# QA build — installation-electrique-d05

Build : `node scripts/build-site.mjs gabarits/installation-electrique-d05` : exit 0, 24 pages, `dist/gabarits/installation-electrique-d05/`. Serveur local : `serve.mjs dist --port 4508` (arrêté après contrôle).

Captures : `.shots-installation-electrique-d05-build/<page>/` (dossiers `home`, `404`, `gabarits-item`, avec `report.json`). Planches : `.shots-installation-electrique-d05-build/<page>/planche.png` (1920×5280, 19 images chacune).

## Pages photographiées (3)

### home — http://127.0.0.1:4508/gabarits/installation-electrique-d05/
- Planche : `.shots-installation-electrique-d05-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` ×1 (`.pied__mot`, #24211d sur #0b0b0a, 1.22:1, seuil 3:1) ; 8 contrastes « à vérifier »
- CLS : bureau 0.001 ; mobile 0
- LCP : bureau 128 ms (img) ; mobile 2732 ms (img)
- Débordement horizontal : non (bureau et mobile)
- Éléments cachés : `glHidden` vide ; texte masqué (reduced) : 0 ; cibles tactiles trop petites : aucune
- Clavier : 12 arrêts de focus, focus visible partout, pas de focus invisible, pas de piège, lien d'évitement absent en premier arrêt (`skipLinkFirst` false)
- Survol : 7 cibles ; 3 changent seulement la couleur (`h-01` « Envoyer la demande », `h-04`, `h-06`) ; 0 sans changement
- Mouvement : pas de mouvement au repos ; réduction de mouvement : pas de mouvement
- FPS défilement : bureau 50 (pire trame 83 ms) ; mobile 41 (pire trame 67 ms)
- Curseur personnalisé : présent

### 404 — http://127.0.0.1:4508/__shoot-missing-page-…
- Planche : `.shots-installation-electrique-d05-build/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 2 nœuds `color-contrast` sérieux (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4.36:1, seuil 4.5:1)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 56 ms (p) ; mobile 356 ms (p)
- Débordement horizontal : non ; éléments cachés : aucun ; texte masqué : 0
- Clavier : 2 arrêts (lien « la page d'accueil », « Réalisé par »), puis sortie du document ; focus visible ; pas de piège
- Survol : 2 cibles, aucun changement (`noHoverChange`)
- FPS défilement : bureau 60 ; mobile 61

### gabarits-item — http://127.0.0.1:4508/gabarits/installation-electrique-d05/eclairage/
- Planche : `.shots-installation-electrique-d05-build/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` ×1 (`.pied__mot`, #24211d sur #0b0b0a, 1.22:1, seuil 3:1)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 72 ms (img) ; mobile 1092 ms (img)
- Débordement horizontal : non ; éléments cachés : aucun ; texte masqué : 0
- Clavier : 12 arrêts, focus visible, pas de focus invisible, pas de piège
- Survol : 7 cibles ; 1 change seulement la couleur (`h-03` « Dyvelec ») ; 1 avec mouvement (`h-02`, filter/color) ; 0 sans changement
- FPS défilement : bureau 60 (pire trame 33 ms) ; mobile 32 (pire trame 100 ms)

## Audit (`scripts/audit`) sur la racine
- Résultat : 0 FAIL, 15 WARN, 23 pages explorées
- WARN méta-description : 9 pages trop courtes (18 à 42 caractères, cible 50 à 160), `zone/` à 178 caractères
- WARN répétitions : `services/` répète « à partir de 55 € HTVA » (4×), « à partir de 75 € HTVA » (2×), « à partir de 150 € HTVA » (2×)
- WARN site : pas de `robots.txt`, pas de `sitemap` (le sitemap est pourtant généré dans `dist/` par `@astrojs/sitemap` ; le contrôle interroge la racine du domaine, non le sous-chemin du gabarit)
- Poids page la plus lourde : `/gabarits/installation-electrique-d05/`, ~2352 Ko (images 2223 Ko, polices 112 Ko, JS 7 Ko gz, CSS 5 Ko gz)
- Mobile (audit) : LCP 356 ms, CLS 0 sur la page de capture 404 ; sur les pages de capture, voir chiffres ci-dessus

## Lignes FAIL
Aucune.
