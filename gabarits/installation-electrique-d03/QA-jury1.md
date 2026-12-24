# QA jury 1 : installation-electrique-d03

Build : `scripts/build-site.mjs gabarits/installation-electrique-d03` : exit 0, 23 pages, journal `.logs/installation-electrique-d03-jury1-build.log`.
Serveur local : `dist` sur port 4504 (arrêté après contrôle).
Captures : `.shots-installation-electrique-d03-jury1/<page>/` (report.json par page). Synthèse : `.shots-installation-electrique-d03-jury1/summary.json`.
Audit : `.logs/installation-electrique-d03-jury1-audit.log` (22 pages explorées, plus lourde : `/realisations/`, ~2086 KB).

## Page home (`/gabarits/installation-electrique-d03/`)
- Captures : `.shots-installation-electrique-d03-jury1/home/` (33 fichiers). Planche : `.shots-installation-electrique-d03-jury1/home/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (sérieuse : 0). 42 contrastes à vérifier manuellement.
- CLS : bureau 0, mobile 0.
- LCP : bureau 260 ms (img), mobile 1248 ms (img).
- FPS défilement : bureau 55, mobile 29.
- Débordements horizontaux : aucun. Éléments cachés : 0. Cibles tactiles trop petites : 0.
- Clavier : ordre de focus présent, lien d'évitement « Aller au contenu » en premier. Focus visible : 0 absence. Focus invisible : 0.
- Survol : 1 cible sans changement détecté.
- Mouvement réduit : texte caché 0, mouvement 0.

## Page services (`/gabarits/installation-electrique-d03/services/`, capture type gabarits-item)
- Captures : `.shots-installation-electrique-d03-jury1/gabarits-item/` (39 fichiers). Planche : `.shots-installation-electrique-d03-jury1/gabarits-item/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation (sérieuse : 0). 22 contrastes à vérifier manuellement.
- CLS : bureau 0, mobile 0.
- LCP : bureau 96 ms, mobile 1304 ms.
- FPS défilement : bureau 60, mobile 57.
- Débordements horizontaux : aucun. Éléments cachés : 0. Cibles tactiles trop petites : 0.
- Clavier : focus visible et ordonné, pas de piège. Focus invisible : 0.
- Survol : 1 cible sans changement détecté (« 7h 00, Cuisine » : aucun changement de pixels).
- Mouvement réduit : texte caché 0, mouvement 0.

## Page 404 (`/__shoot-missing-page-*`)
- Captures : `.shots-installation-electrique-d03-jury1/404/` (27 fichiers). Planche : `.shots-installation-electrique-d03-jury1/404/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast` x2 : `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1) et un `span` de même couleur.
- CLS : bureau 0, mobile 0.
- LCP : bureau 80 ms, mobile 360 ms.
- FPS défilement : bureau 61, mobile 60.
- Débordements horizontaux : aucun. Cibles tactiles trop petites : 1.
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par »), puis le focus quitte la page. Focus visible et invisible : aucun problème relevé.
- Survol : 2 changements sans réaction visible sur les cibles testées.
- Mouvement réduit : texte caché 0, mouvement 0.

## Audit (`scripts/audit.mjs`)
- Lignes FAIL : 0.
- Lignes WARN : 3.
  - `/gabarits/installation-electrique-d03/services/` : phrase répétée 2 fois, « à partir de 55 € HTVA ».
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.
- Bilan : 0 FAIL, 3 WARN.

## Notes de méthode
- Captures et audit faits sur le serveur local (port 4504), donc sur les chemins `/gabarits/installation-electrique-d03/`.
- La planche a été générée sans les options `--colonnes 4 --largeur 480` : `planche.py` les a lues comme fichiers (« ignoré »). Les planches font 1920 x 5280 px, 19 images chacune.
- Le FPS bureau est mesuré sur GPU logiciel headless, donc une valeur plancher.
- Aucune source modifiée.
