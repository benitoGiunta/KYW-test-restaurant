# QA jury3 : entreprise-generale-d10-deux-etats

Build : OK (`.logs/entreprise-generale-d10-deux-etats-jury3-build.log`, 13 pages). Serveur local `dist` sur le port 4518, arrêté après capture.
Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d10-deux-etats-jury3/`
Audit : `/home/user/KYW-test-restaurant/.logs/entreprise-generale-d10-deux-etats-jury3-audit.log` (12 pages crawlées)
Synthèse : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d10-deux-etats-jury3/summary.json`

## Page : accueil (home)

- Captures : `.shots-entreprise-generale-d10-deux-etats-jury3/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d10-deux-etats-jury3/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 grave) ; 34 contrastes à vérifier
- CLS : desktop 0 ; mobile 0
- LCP : desktop 204 ms (img) ; mobile 1320 ms (img)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : 0 texte masqué en mouvement réduit ; cibles tactiles petites : 0
- Clavier : 12 arrêts ; focus visible sans défaut ; focus invisible 0 ; piège : non ; lien d'évitement en premier : non
- Survol : 7 cibles ; 0 sans réaction ; 1 réaction couleur seule (h-04, « Construction neuve et gros œuvre Du terr »)
- FPS défilement : desktop 58 ; mobile 57
- Mouvement idle : non

## Page : gabarit item (realisations)

- Captures : `.shots-entreprise-generale-d10-deux-etats-jury3/gabarits-item/`
- Planche : `.shots-entreprise-generale-d10-deux-etats-jury3/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 grave) ; 20 contrastes à vérifier
- CLS : desktop 0 ; mobile 0
- LCP : desktop 364 ms (img) ; mobile 1384 ms (img)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : 0 ; cibles tactiles petites : 0
- Clavier : 12 arrêts ; focus visible sans défaut ; focus invisible 0 ; piège : non
- Survol : 7 cibles ; 1 sans changement (h-01, bouton « Tout »)
- FPS défilement : desktop 60 ; mobile 47
- Mouvement idle : non

## Page : 404

- Captures : `.shots-entreprise-generale-d10-deux-etats-jury3/404/`
- Planche : `.shots-entreprise-generale-d10-deux-etats-jury3/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation grave, `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 48 ms (p) ; mobile 248 ms (p)
- Débordement horizontal : non
- Cibles tactiles petites : 1 (« la page d'accueil », 128x20 px en mobile)
- Clavier : 2 arrêts puis sortie du document ; focus visible sans défaut
- Survol : 2 cibles ; aucune réaction

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 4 WARN
- WARN `/gabarits/entreprise-generale-d10-deux-etats/` : phrase répétée 2 fois, « Voir la fiche Un état comparable chez vous ? »
- WARN `/gabarits/entreprise-generale-d10-deux-etats/realisations/` : phrase répétée 3 fois, « Voir la fiche Un état comparable chez vous ? »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap (le build produit pourtant un `sitemap-index.xml` dans `gabarits/entreprise-generale-d10-deux-etats/dist`)

## Notes de mesure

- FPS desktop mesurés en headless sur GPU logiciel : valeur plancher seulement.
- Pages du crawl : 12 pages ; les captures couvrent accueil, réalisations et 404.
- Aucune source modifiée.
