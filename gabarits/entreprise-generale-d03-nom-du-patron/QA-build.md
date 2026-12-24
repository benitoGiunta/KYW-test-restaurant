# QA build — entreprise-generale-d03-nom-du-patron

Build : `node scripts/build-site.mjs gabarits/entreprise-generale-d03-nom-du-patron` : exit 0, 13 pages (journal `.logs/entreprise-generale-d03-nom-du-patron-build-build.log`).

Serveur de contrôle : `dist` sur port 4504, arrêté après les captures.

Audit : 0 FAIL, 5 WARN (`.logs/entreprise-generale-d03-nom-du-patron-build-audit.log`).

## Accueil (`/gabarits/entreprise-generale-d03-nom-du-patron/`)

- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-build/home/` (d-* 13, h-* 14, k-* 4, r-* 2, m-* 6)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (graves : 0) ; contraste à vérifier : 31
- CLS : bureau 0 ; mobile 0
- LCP : bureau 176 ms (span.c-nom__nom) ; mobile 1468 ms (img)
- Débordement horizontal : bureau False ; mobile False ; éléments débordants : 0
- Éléments cachés (GL) : bureau 0, texte masqué (réduction de mouvement) : 3
- Cibles tactiles trop petites : bureau aucune ; mobile aucune
- Clavier : 12 arrêts de tabulation ; focus non visible : 0 ; focus bloqué : False
- FPS défilement : bureau 60 ; mobile 45

## Réalisation (`/gabarits/entreprise-generale-d03-nom-du-patron/realisations/annexe-bois-terrasse/`)

- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-build/gabarits-item/` (d-* 13, h-* 12, k-* 4, r-* 2, m-* 6)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-build/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 (graves : 0) ; contraste à vérifier : 6
- CLS : bureau 0 ; mobile 0
- LCP : bureau 300 ms (img) ; mobile 2724 ms (img)
- Débordement horizontal : bureau False ; mobile False ; éléments débordants : 0
- Éléments cachés (GL) : bureau 0, texte masqué (réduction de mouvement) : 0
- Cibles tactiles trop petites : bureau aucune ; mobile aucune
- Clavier : 12 arrêts de tabulation ; focus non visible : 0 ; focus bloqué : False
- FPS défilement : bureau 60 ; mobile 61

## Page 404 (`__shoot-missing-page-1797972548268`)

- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-build/404/` (d-* 13, h-* 4, k-* 2, r-* 2)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d03-nom-du-patron-build/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1 (graves : 1) ; contraste à vérifier : 0
  - color-contrast (serious), 2 nœud(s) : .kyw-footer__note (#6b787d on #fbfaf8, 4.36:1, needs 4.5:1); span (#6b787d on #fbfaf8, 4.36:1, needs 4.5:1)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 36 ms (p) ; mobile 328 ms (p)
- Débordement horizontal : bureau False ; mobile False ; éléments débordants : 0
- Éléments cachés (GL) : bureau 0, texte masqué (réduction de mouvement) : 0
- Cibles tactiles trop petites : bureau ["la page d'accueil 128x20"] ; mobile ["la page d'accueil 128x20"]
- Clavier : 3 arrêts de tabulation ; focus non visible : 0 ; focus bloqué : False
- FPS défilement : bureau 60 ; mobile 60

## Audit (`audit.mjs`)

- Lignes FAIL : 0
- Nombre de WARN : 5
  - WARN  /gabarits/entreprise-generale-d03-nom-du-patron/devis/  sentence repeated 2x: "Adresse Rue du Broctia 48, 5020 Malonne (Namur)"
  - WARN  /gabarits/entreprise-generale-d03-nom-du-patron/services/  meta description is 219 chars (aim 50-160)
  - WARN  /gabarits/entreprise-generale-d03-nom-du-patron/services/  sentence repeated 6x: "Demander un devis pour ces travaux"
  - WARN  site                          no robots.txt
  - WARN  site                          no sitemap
