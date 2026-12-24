# QA build : installation-electrique-d03

Build : `node scripts/build-site.mjs gabarits/installation-electrique-d03` : exit 0, 23 pages, sitemap créé. `build_ok` vrai.
Serveur de test : `serve.mjs dist --port 4504` (arrêté ensuite). Journal : `.logs/serve-installation-electrique-d03.log`.
Audit global : 22 pages crawlées, page la plus lourde `/gabarits/installation-electrique-d03/realisations/` (~2086 KB).

## Pages capturées

Trois dossiers de page (captures + planche) sous `.shots-installation-electrique-d03-build/`.

### Accueil : `/gabarits/installation-electrique-d03/`
- Dossier : `.shots-installation-electrique-d03-build/home/` (report : `home/report.json`)
- Planche : `.shots-installation-electrique-d03-build/home/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (0 serious). Contrastes à vérifier manuellement : 42.
- CLS : desktop 0, mobile 0.
- LCP : desktop 292 ms (img), mobile 1352 ms (img).
- Débordement horizontal : aucun (desktop et mobile). Éléments hors écran : aucun.
- Éléments cachés : 0 texte masqué en mouvement réduit.
- Petites cibles : 0.
- Clavier : 12 arrêts, aucun focus invisible, aucun piège. Pas de lien d'évitement en premier (`skipLinkFirst` faux ; le premier arrêt est « Aller au contenu »).
- Survol : 4 cibles testées. Sans changement : « Dyvelec » (h-03). Éléments recouverts au survol : « Réparation et rénovation », « Je veux ça chez moi », « Voir la réalisation ».
- Défilement mobile : 23 FPS, pire frame 117 ms (desktop 51 FPS, pire frame 83 ms).

### Services : `/gabarits/installation-electrique-d03/services/`
- Dossier : `.shots-installation-electrique-d03-build/gabarits-item/` (report : `gabarits-item/report.json`)
- Planche : `.shots-installation-electrique-d03-build/gabarits-item/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation. Contrastes à vérifier manuellement : 22.
- CLS : desktop 0, mobile 0.
- LCP : desktop 128 ms (img), mobile 1360 ms (img).
- Débordement horizontal : aucun. Éléments hors écran : aucun. Texte masqué en mouvement réduit : 0.
- Petites cibles : 0.
- Clavier : 12 arrêts, aucun focus invisible, aucun piège. `skipLinkFirst` faux.
- Survol : 7 cibles testées ; 6 réagissent (`backgroundSize`, couleur pour « Devis »), « Dyvelec » sans changement (h-04). Curseur suiveur détecté.
- Défilement mobile : 60 FPS, pire frame 33 ms (desktop 60 FPS, pire frame 17 ms).

### Page 404 : `/__shoot-missing-page-…` (titre « Page introuvable · KYW »)
- Dossier : `.shots-installation-electrique-d03-build/404/` (report : `404/report.json`)
- Planche : `.shots-installation-electrique-d03-build/404/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 pour 4,5:1 requis.
- CLS : desktop 0, mobile 0.
- LCP : desktop 76 ms (p), mobile 348 ms (p).
- Débordement horizontal : aucun. Éléments hors écran : aucun.
- Petites cibles : 1 (« la page d'accueil », 128×20 px).
- Clavier : 3 arrêts, aucun focus invisible.
- Survol : 2 cibles, sans changement (h-01, h-02).
- Défilement mobile : 61 FPS, pire frame 17 ms (desktop 61 FPS).

## Audit (`scripts/audit`, `audit.mjs`)

- Résultat : 0 FAIL, 6 WARN.
- WARN `/services/` : phrase répétée 2 fois, « à partir de 55 € HTVA ».
- WARN `/realisations/tableau-electrique/` : meta description de 47 caractères (cible 50-160).
- WARN `/realisations/tableau-domotique/` : meta description de 46 caractères.
- WARN `/realisations/rack-informatique/` : meta description de 46 caractères.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`. (Le build a pourtant créé `sitemap-index.xml` dans `gabarits/installation-electrique-d03/dist`, à vérifier au niveau du dossier servi.)

## Incidents d'outillage

- `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») et a généré les planches avec ses valeurs par défaut : 1920 px de large, 19 images chacune. Les planches existent ; la mise en page demandée n'a pas été appliquée.
- `shoot.mjs` a crawlé 22 pages mais n'a capturé que 3 dossiers (accueil, services, 404).
