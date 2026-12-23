# QA jury 1 : installation-electrique-d07

Source : `gabarits/installation-electrique-d07/` (build sans erreur, 18 pages, `dist/gabarits/installation-electrique-d07/`).
Serveur statique : `dist`, port 4512 (arrêté après la passe).
Captures : `.shots-installation-electrique-d07-jury1/<page>/`. Journaux : `.logs/installation-electrique-d07-jury1-{build,shoot,audit}.log`.

## Build

- `scripts/build-site.mjs` : exit 0, 18 pages construites en 2,38 s, sitemap créé.

## Audit (`audit.mjs`)

- 17 pages explorées.
- Résultat : **0 FAIL, 9 WARN**.
- WARN « phrase répétée » : 7 (accueil : 5 phrases ; `services/` : 2 phrases).
- WARN `no robots.txt` : 1.
- WARN `no sitemap` : 1.
- Page la plus lourde : `/gabarits/installation-electrique-d07/realisations/`, ~2517 KB.

## Pages capturées (3 sur 17 explorées)

### Accueil `/gabarits/installation-electrique-d07/`

- Planche : `.shots-installation-electrique-d07-jury1/home/planche.png`
- Captures : `home/d-00` à `d-07`, `d-90-transition-a/b/c`, `d-91`, `d-92`, `h-01` à `h-07` (rest/hover), `k-01` à `k-04`, `m-01` à `m-06`, `r-01`, `r-02`.
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation. 2 points « contrast needs review ».
- CLS : 0 (bureau et mobile).
- LCP : bureau 164 ms (`span.titre__blanc`) ; mobile 1460 ms (`span.titre__blanc`).
- Chargement (`load`) : bureau 237 ms ; mobile 2462 ms.
- Hauteur : bureau 3357 px ; mobile 4023 px.
- Défilement FPS : bureau 60 (pire trame 17 ms) ; mobile 58 (pire trame 50 ms).
- Débordement horizontal : aucun. Éléments hors écran : aucun. Texte caché (reduced motion) : 0.
- Mouvement en veille : non. Mouvement en reduced motion : non.
- Clavier : pas de piège, pas de lien d'évitement en premier. Focus invisible : 1 (`input "INPUT"`). Focus non visible : 0.
- Survol : 7 cibles testées. Sans changement : 0. Changement de couleur seul : 1 (`h-03`, « Dyvelec »). Suiveur de curseur : oui.
- Petites cibles tactiles : 0.

### Dépannage `/gabarits/installation-electrique-d07/depannage/`

- Planche : `.shots-installation-electrique-d07-jury1/gabarits-item/planche.png`
- Captures : `gabarits-item/d-00` à `d-07`, `d-90-transition-a/b/c`, `d-91`, `d-92`, `h-01` à `h-07` (rest/hover), `k-01` à `k-04`, `m-01` à `m-06`, `r-01`, `r-02`.
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation. 2 points « contrast needs review ».
- CLS : 0 (bureau et mobile).
- LCP : bureau 180 ms (`img`) ; mobile 1328 ms (`p.lead`).
- Chargement (`load`) : bureau 280 ms ; mobile 2438 ms.
- Hauteur : bureau 1857 px ; mobile 2350 px.
- Défilement FPS : bureau 60 (pire trame 33 ms) ; mobile 53 (pire trame 67 ms).
- Débordement horizontal : aucun. Éléments hors écran : aucun. Texte caché : 0.
- Mouvement en veille : non. Mouvement en reduced motion : non.
- Clavier : 12 arrêts, pas de piège. Focus invisible : 0. Focus non visible : 0.
- Survol : 7 cibles testées. Sans changement : 0. Changement de couleur seul : 1 (`h-04`, « Dyvelec »). Suiveur de curseur : oui.
- Petites cibles tactiles : 0.

### Page 404 (URL inexistante, `__shoot-missing-page-…`)

- Planche : `.shots-installation-electrique-d07-jury1/404/planche.png`
- Captures : `404/d-00` à `d-07`, `d-90-transition-a/b/c`, `d-91`, `d-92`, `h-01`, `h-02` (rest/hover), `k-01`, `k-02`, `m-01` à `m-06`, `r-01`, `r-02`.
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : **1 violation sérieuse** : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1).
- CLS : 0 (bureau et mobile).
- LCP : bureau 148 ms (`p`) ; mobile 340 ms (`p`).
- Chargement (`load`) : bureau 113 ms ; mobile 510 ms.
- Hauteur : bureau 900 px ; mobile 844 px.
- Défilement FPS : bureau 61 ; mobile 61.
- Débordement horizontal : aucun. Éléments hors écran : aucun.
- Clavier : 3 arrêts (2 liens, puis sortie du document). Focus invisible : 0. Focus non visible : 0.
- Survol : 2 cibles testées, **sans changement visuel** (`h-01` « la page d'accueil », `h-02` « Réalisé par »).
- Petites cibles tactiles : 1 (« la page d'accueil », 128×20).

## Lignes FAIL de l'audit

- Aucune (0 FAIL).

## Notes sur la passe

- Le crawl a trouvé 17 pages, mais `shoot.mjs` n'a produit que 3 dossiers de captures (accueil, dépannage, 404). Les autres pages ne sont pas capturées.
- Les FPS bureau sont mesurés sur rendu logiciel sans GPU (plancher, pas une mesure réelle). Les chiffres mobiles font foi.
- Aucune source modifiée.
