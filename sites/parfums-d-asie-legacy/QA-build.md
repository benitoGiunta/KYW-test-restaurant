# QA build : parfums-d-asie / legacy (rôle captures, passe build, phase test)

Build : `sites/parfums-d-asie-legacy` → `dist/parfums-d-asie/legacy/`, exit 0 (journal `.logs/parfums-d-asie-legacy-build-build.log`).
Serveur local : `dist/` sur 127.0.0.1:4503, arrêté en fin de passe.
Captures : `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-build/`
Pages captées : 2 (crawl : 1 page trouvée ; `--nav` : aucun lien vers une autre page cliqué).

## Pages

### Accueil `/parfums-d-asie/legacy/`
- Dossier : `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-build/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-build/home/planche.png` (14 images, 1920x4224)
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation (critique/grave), 0 contraste à vérifier.
- CLS : desktop 0.003 ; mobile 0.
- LCP : desktop 380 ms ; mobile 1036 ms.
- Chargement (load) : desktop 117 ms ; mobile 1258 ms.
- Hauteur de page : desktop 6968 px ; mobile 9027 px.
- Débordement horizontal : non relevé dans le report.
- FPS scroll : desktop 60 (pire trame 17 ms) ; mobile 61.
- Cibles tactiles petites (mobile) : 1 (`081 73 88 22`, 91x22 px).
- Survol sans changement : 2 cas (`h-01` bouton « Le midi », `h-07` lien « Parfums d’Asie »).
- Survol couleur seule : 5 cas (`h-02` bouton « Envoyer la demande », `h-03` « Réserver au 081 73 88 22 », `h-04` « Commander en ligne », `h-05` « La carte », `h-06` « 081 73 88 22 »).
- Clavier : 12 arrêts de tabulation ; lien d'évitement (« Aller au contenu ») en premier : oui ; focus sans indicateur visible : 0 ; focus hors page : 0 ; drapeau `stuck` : true.
- Mouvement réduit : 0 texte caché.
- Notes du report : desktop FPS en rendu logiciel (plancher) ; mobile en ralentissement CPU x4, slow 4G.

### Page 404 `/404.html`
- Dossier : `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-build/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-legacy-build/404/planche.png` (19 images, 1920x5280)
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 1 violation grave, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4.36:1, seuil 4.5:1). Contraste à vérifier : 0.
- CLS : desktop 0 ; mobile 0.
- LCP : desktop 40 ms ; mobile 268 ms.
- Chargement (load) : desktop 26 ms ; mobile 439 ms.
- Hauteur de page : desktop 900 px ; mobile 844 px.
- FPS scroll : desktop 60 ; mobile 60.
- Cibles tactiles petites (mobile) : 1 (« la page d'accueil », 128x20 px).
- Survol sans changement : 2 cas (`h-01` « la page d'accueil », `h-02` « Réalisé par »).
- Survol couleur seule : 0.
- Clavier : 3 arrêts (« la page d'accueil », « Réalisé par », puis « focus left the page ») ; lien d'évitement absent en premier ; focus sans indicateur visible : 0 ; `stuck` : false.
- Mouvement réduit : 0 texte caché.

## Audit (`audit.mjs`, journal `.logs/parfums-d-asie-legacy-build-audit.log`)
- Résultat : 0 FAIL, 4 WARN.
- WARN `/parfums-d-asie/legacy/` : `twitter:card` absent.
- WARN `/parfums-d-asie/legacy/` : phrase répétée 6 fois « 11 h 30 à 14 h 30 17 h 30 à 23 h 00 ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
- Poids de la page d'accueil : ~526 Ko ; HTML 9 ; JS 1 (gz) ; CSS 4 (gz) ; polices 34 ; images 478.

## Pièges constatés
- Une première passe de captures a échoué (ERR_CONNECTION_REFUSED) : le serveur n'était pas lancé. Le serveur a été relancé puis les captures refaites. Les captures ci-dessus sont celles de la seconde passe.
- `scripts/planche.py` traite `--colonnes 4` et `--largeur 480` comme des images (avertissements « ignoré 4 » et « ignoré 480 », sans effet sur la planche). La syntaxe des options est à corriger dans le script.
