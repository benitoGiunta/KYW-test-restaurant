# QA jury 1 — installation-electrique-d05

Build : `node scripts/build-site.mjs gabarits/installation-electrique-d05` : OK (24 pages, 5,37 s). Sortie : `dist/gabarits/installation-electrique-d05/`.
Serveur local : `dist` sur `http://127.0.0.1:4508/` (arrêté après les captures).
Crawl : 23 pages (audit). Captures : `.shots-installation-electrique-d05-jury1/`.

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 5 WARN.
- WARN : phrase répétée « à partir de 55 € HTVA » (4x, `/services/`) ; « à partir de 75 € HTVA » (2x, `/services/`) ; « à partir de 150 € HTVA » (2x, `/services/`) ; pas de `robots.txt` ; pas de sitemap.
- Poids de la page la plus lourde (`/`) : ~2352 Ko.

## Pages

### Accueil (`/gabarits/installation-electrique-d05/`)

- Captures : `.shots-installation-electrique-d05-jury1/home/` (d-*, m-*, h-*, k-*, r-*, report.json).
- Planche : `.shots-installation-electrique-d05-jury1/home/planche.png`.
- Erreurs console : 0. Requêtes en échec : 0.
- Axe (violations sérieuses) : 0.
- CLS : bureau 0,001 ; mobile 0.
- LCP : bureau 176 ms ; mobile 1692 ms.
- FPS : bureau 37 ; mobile 27.
- Débordement horizontal : non. Texte masqué : 0. Cibles tactiles petites : 0.
- Clavier : 0 focus invisible, 0 focus sans indicateur visible. Arrêts de tabulation relevés.
- Survol : 1 élément sans changement au survol. Couleur seule : 2.

### Page gabarit / fiche (`/gabarits/installation-electrique-d05/eclairage/`)

- Captures : `.shots-installation-electrique-d05-jury1/gabarits-item/`.
- Planche : `.shots-installation-electrique-d05-jury1/gabarits-item/planche.png`.
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0.
- CLS : bureau 0 ; mobile 0.
- LCP : bureau 168 ms ; mobile 1176 ms.
- FPS : bureau 57 ; mobile 26.
- Débordement horizontal : non. Texte masqué : 0. Cibles tactiles petites : 0.
- Clavier : 0 focus invisible, 0 focus sans indicateur visible.
- Survol : 1 élément sans changement. Couleur seule : 1.

### 404 (`/__shoot-missing-page-*`)

- Captures : `.shots-installation-electrique-d05-jury1/404/`.
- Planche : `.shots-installation-electrique-d05-jury1/404/planche.png`.
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds).
- CLS : bureau 0 ; mobile 0.
- LCP : bureau 84 ms ; mobile 376 ms.
- FPS : bureau 60 ; mobile 61.
- Débordement horizontal : non. Texte masqué : 0. Cibles tactiles petites : 1.
- Clavier : 0 focus invisible, 0 focus sans indicateur visible.
- Survol : 2 éléments sans changement. Couleur seule : 0.

## Notes d'exécution

- `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») : les planches ont été produites avec les réglages par défaut (1920 × 5280, 19 images chacune).
- La commande de capture et d'audit a dépassé 120 s et a été exécutée en arrière-plan ; elle s'est terminée avec le code 0.
