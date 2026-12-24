# QA jury 1 : entreprise-generale-d08-piece-par-piece

Build : OK (6 pages, `scripts/build-site.mjs`, journal `.logs/entreprise-generale-d08-piece-par-piece-jury1-build.log`).
Serveur local : port 4514, arrêté après les mesures.
Captures : `.shots-entreprise-generale-d08-piece-par-piece-jury1/`.
Crawl : 5 pages détectées ; captures effectuées pour 3 dossiers seulement (voir Limites).

## Pages

### home (`/gabarits/entreprise-generale-d08-piece-par-piece/`)
- Captures : `.shots-entreprise-generale-d08-piece-par-piece-jury1/home/` (d-00 à d-07, d-90 à d-92, h-01 à h-02 rest/hover, k-01 à k-02, m-01 à m-06, r-01 à r-02) ; rapport `home/report.json`.
- Planche : `.shots-entreprise-generale-d08-piece-par-piece-jury1/home/planche.png` (19 images, 1920 x 5280).
- Erreurs console : 0 ; requêtes en échec : 0.
- Axe : 0 violation (0 serious), 10 contrastes à vérifier manuellement.
- CLS : desktop 0 ; mobile 0.
- LCP : desktop 416 ms (img) ; mobile 996 ms (img).
- Débordement horizontal : non (desktop et mobile).
- Éléments cachés : glHidden vide ; texte caché en mouvement réduit : 0.
- Clavier : 12 arrêts de focus ; focus visible présent sur tous ; piège : non.
- Cibles tactiles petites : « ENTREPRISE DEPASSE » (177 x 23 desktop, 148 x 19 mobile).
- FPS défilement : desktop 54 ; mobile 60.
- Survol : 7 cibles testées, mouvement détecté sur les cibles.

### gabarits-item (`/gabarits/entreprise-generale-d08-piece-par-piece/services/`)
- Captures : `.shots-entreprise-generale-d08-piece-par-piece-jury1/gabarits-item/` (d-00 à d-07, d-90 à d-92, h-01 à h-07 rest/hover, k-01 à k-04, m-01 à m-06, r-01 à r-02) ; rapport `gabarits-item/report.json`.
- Planche : `.shots-entreprise-generale-d08-piece-par-piece-jury1/gabarits-item/planche.png` (19 images, 1920 x 5280).
- Erreurs console : 0 ; requêtes en échec : 0.
- Axe : 0 violation (0 serious), 11 contrastes à vérifier manuellement.
- CLS : desktop 0 ; mobile 0.
- LCP : desktop 88 ms (h1.titre-mega) ; mobile 920 ms (h1.titre-mega).
- Débordement horizontal : non.
- Éléments cachés : glHidden vide ; texte caché : 0.
- Clavier : 12 arrêts de focus ; focus visible présent ; piège : non.
- Cibles tactiles petites : « ENTREPRISE DEPASSE » (177 x 23 desktop, 148 x 19 mobile).
- FPS défilement : desktop 60 ; mobile 60.
- Survol : 7 cibles testées, 6 avec mouvement, 1 avec changement de pixels seulement (« Construction neuve et gros œuvre »).

### 404 (sonde `/__shoot-missing-page-*`, page 404 KYW)
- Captures : `.shots-entreprise-generale-d08-piece-par-piece-jury1/404/` ; rapport `404/report.json`.
- Planche : `.shots-entreprise-generale-d08-piece-par-piece-jury1/404/planche.png` (19 images, 1920 x 5280).
- Erreurs console : 0 ; requêtes en échec : 0.
- Axe : 1 violation serious, `color-contrast` (2 nœuds, `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).
- CLS : desktop 0 ; mobile 0.
- LCP : desktop 64 ms (p) ; mobile 224 ms (p).
- Débordement horizontal : non.
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par ») puis sortie du document.

## Audit (`audit.mjs`)
- FAIL : 0.
- WARN : 6.
  - `/services/` : phrase répétée 5x « Parties de maisons où il intervient ».
  - `/services/` : phrase répétée 5x « Exemple : services associés d'après les photos. »
  - `/services/` : phrase répétée 2x « La salle de bain sous toiture ».
  - `/realisations/` : phrase répétée 9x « Demander un devis pour un chantier de ce type ».
  - site : pas de robots.txt.
  - site : pas de sitemap (le build crée pourtant `sitemap-index.xml` dans `dist`).
- Crawl : 5 pages ; page la plus lourde `/realisations/` (~2372 Ko ; images 2303 Ko ; 54 polices).

## Limites
- Le script de capture a produit 3 dossiers (home, services, 404 de sonde) pour 5 pages crawlées. Les pages `/realisations/`, `/entreprise/` et `/devis/` n'ont pas de captures ni de rapport `report.json`.
- Le dossier `404` correspond à la sonde de page introuvable du script, pas à une page du gabarit.
- Les planches ont été générées avec la commande demandée (`--colonnes 4 --largeur 480`) ; `scripts/planche.py` a écrit « ignoré 4 » et « ignoré 480 » (ces options ne sont pas prises en compte) et a traité ces valeurs comme des fichiers. Les planches existent et contiennent les 19 captures de chaque dossier.
- Mesures FPS desktop faites en headless sur GPU logiciel (plancher, non représentatif).
- Aucune source modifiée.
