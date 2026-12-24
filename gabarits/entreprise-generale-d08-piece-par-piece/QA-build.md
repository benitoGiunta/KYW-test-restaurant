# QA build : entreprise-generale-d08-piece-par-piece

Build : `node scripts/build-site.mjs gabarits/entreprise-generale-d08-piece-par-piece` : OK, 6 pages (404, devis, entreprise, index, realisations, services), sitemap-index.xml créé. Sortie `dist/gabarits/entreprise-generale-d08-piece-par-piece/`. Journal : `.logs/entreprise-generale-d08-piece-par-piece-build-build.log` (aucune erreur).

Serveur : `serve.mjs dist --port 4514`, HTTP 200 sur `/gabarits/entreprise-generale-d08-piece-par-piece/`. Arrêté après usage.

Audit (`audit.mjs` sur l'URL d'accueil, crawl de 5 pages) : **0 FAIL, 8 WARN**.
- services/ : meta description 204 car. (cible 50-160) ; phrase « Parties de maisons où il intervient » répétée 5x ; « Exemple : services associés d'après les photos. » répétée 5x ; « La salle de bain sous toiture » répétée 2x.
- realisations/ : « Demander un devis pour un chantier de ce type » répétée 9x ; poids ~3591 KB (cible < 3 MB).
- site : pas de robots.txt ; pas de sitemap (le sitemap-index.xml du build n'est pas détecté par l'audit).

## Pages

### home (/gabarits/entreprise-generale-d08-piece-par-piece/)
- Captures : `.shots-entreprise-generale-d08-piece-par-piece-build/home/` (d-00 à d-07 scroll, d-90 transitions a/b/c, d-91 après nav, d-92 retour, h-01 à h-05 hover, k-01 à k-04 focus, m-01 à m-06 mobile, r-01/r-02 reduced-motion, report.json)
- Planche : `.shots-entreprise-generale-d08-piece-par-piece-build/home/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 10 contrastNeedsReview
- CLS : desktop 0 ; mobile 0
- LCP : desktop 604 ms (img) ; mobile 1052 ms (img)
- Débordement horizontal : non (desktop et mobile) ; éléments débordants : 0
- Éléments cachés (WebGL) : aucun
- Petites cibles tactiles : desktop « ENTREPRISE DEPASSE » 177x23, « Voir les chantiers » 294x18 ; mobile « ENTREPRISE DEPASSE » 148x19
- Clavier : 12 arrêts, pas de skip link en premier, 0 focus non visible, 0 focus invisible, pas de piège
- Scroll : 60 fps, pire frame 17 ms (desktop, runs headless)
- Mouvement réduit : 0 texte caché, pas de mouvement

### gabarits-item (/gabarits/entreprise-generale-d08-piece-par-piece/services/)
- Captures : `.shots-entreprise-generale-d08-piece-par-piece-build/gabarits-item/` (mêmes familles de fichiers que home)
- Planche : `.shots-entreprise-generale-d08-piece-par-piece-build/gabarits-item/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; 11 contrastNeedsReview
- CLS : desktop 0 ; mobile 0
- LCP : desktop 72 ms (h1.titre-mega) ; mobile 1244 ms (h1.titre-mega)
- Débordement horizontal : non ; éléments débordants : 0
- Éléments cachés (WebGL) : aucun
- Petites cibles tactiles : desktop « ENTREPRISE DEPASSE » 177x23 ; mobile « ENTREPRISE DEPASSE » 148x19
- Clavier : 12 arrêts, pas de skip link en premier, 0 focus non visible, 0 focus invisible, pas de piège
- Scroll : 60 fps, pire frame 17 ms ; animation de fond à l'arrêt : non
- Mouvement réduit : 0 texte caché, pas de mouvement

### 404
- Captures : `.shots-entreprise-generale-d08-piece-par-piece-build/404/` (rapport et captures produits)
- Planche : `.shots-entreprise-generale-d08-piece-par-piece-build/404/planche.png` (19 images)
- Erreurs console : 0 ; requêtes en échec : 0
- **Axe : 1 violation sérieuse, `color-contrast` (2 nœuds)** : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, ratio 4.36:1 (requis 4.5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 76 ms (p) ; mobile 272 ms (p)
- Débordement horizontal : non ; éléments débordants : 0
- Éléments cachés (WebGL) : aucun
- Petites cibles tactiles : « la page d'accueil » 128x20 (desktop et mobile)
- Clavier : 3 arrêts (« la page d'accueil », « Réalisé par », puis sortie de la page) ; pas de skip link en premier ; 0 focus non visible ; pas de piège
- Mouvement réduit : 0 texte caché, pas de mouvement

## Notes
- Planches : `scripts/planche.py` a reçu `--colonnes 4 --largeur 480` comme noms de fichiers (ignorés avec « No such file » dans le journal) ; les planches ont été produites avec les réglages par défaut, 1920 x 5280 px, 19 images chacune.
- Les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, non représentatif du matériel réel).
- Les 3 contrôles CLI (build, shoot, audit) ont été exécutés ; une commande shoot a dépassé 120 s et a été suivie en arrière-plan jusqu'à la fin (code 0).
