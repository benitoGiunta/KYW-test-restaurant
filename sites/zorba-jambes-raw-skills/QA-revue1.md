# QA revue 1 — zorba-jambes / raw-skills

Faits extraits des `report.json` (captures) et du journal d'audit. Aucune analyse de design.

Sources :
- Build : `.logs/zorba-jambes-raw-skills-revue1-build.log` (exit 0)
- Captures : `.logs/zorba-jambes-raw-skills-revue1-shoot.log`, dossier `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue1/`
- Audit : `.logs/zorba-jambes-raw-skills-revue1-audit.log`

## Pages capturées

### 1. Accueil (`/zorba-jambes/raw-skills/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue1/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue1/home/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 0 violation (0 sérieuse), 6 contrastes à vérifier manuellement
- CLS : desktop 0 · mobile 0
- LCP : desktop 72 ms · mobile 1036 ms (mobile : throttled, 4x CPU, slow 4G)
- Débordement horizontal : aucun (desktop et mobile)
- Éléments hors écran / cachés : 0 élément GL caché ; 0 texte caché en mouvement réduit
- Cibles tactiles petites : 1 (desktop et mobile) — « LE ZORBA, ACCUEIL » 128x16 (desktop), 115x15 (mobile)
- Clavier : 12 arrêts de focus ; focus invisible 0 ; sans focus visible 0 ; bloqué (stuck) : non ; flag skipLinkFirst : false (premier arrêt observé : « Aller au contenu »)
- Hover : 6 cibles testées

### 2. Fiche (`/zorba-jambes/raw-skills/carte/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue1/zorba-jambes-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue1/zorba-jambes-item/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 0 violation (0 sérieuse), 15 contrastes à vérifier manuellement
- CLS : desktop 0 · mobile 0
- LCP : desktop 72 ms · mobile 1044 ms
- Débordement horizontal : aucun (desktop et mobile)
- Éléments cachés : 0 élément GL caché ; 0 texte caché en mouvement réduit
- Cibles tactiles petites : 1 (desktop et mobile)
- Clavier : 12 arrêts de focus ; focus invisible 0 ; sans focus visible 0 ; bloqué : non ; skipLinkFirst : false

### 3. Page 404 (URL inexistante générée par le crawl)
- Dossier : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue1/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-zorba-jambes-raw-skills-revue1/404/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Axe : 1 violation, sérieuse : `color-contrast` (2 nœuds) :
  - `.kyw-footer__note` : #6b787d sur #fbfaf8, 4,36:1 (requis 4,5:1)
  - `span` : #6b787d sur #fbfaf8, 4,36:1 (requis 4,5:1)
- CLS : desktop 0 · mobile 0
- LCP : desktop 40 ms · mobile 228 ms
- Débordement horizontal : aucun
- Cibles tactiles petites : 1 (desktop et mobile)
- Clavier : 3 arrêts de focus ; focus invisible 0 ; sans focus visible 0 ; bloqué : non

## Audit (`audit.mjs`)
- Pages crawlées : 4
- Lignes FAIL : aucune (0 FAIL)
- WARN : 3
  - `/zorba-jambes/raw-skills/` : meta description de 173 caractères (cible 50-160)
  - site : pas de robots.txt
  - site : pas de sitemap
- Page la plus lourde : `/zorba-jambes/raw-skills/carte/`, environ 571 KB (HTML 8, JS 1 gz, CSS 6 gz, polices 55, images 502)

## Notes
- La page 404 vient du crawl (URL inexistante volontaire) ; son contraste du pied de page est un fait à retenir.
- Le FPS desktop est mesuré en headless sur GPU logiciel : c'est un plancher, pas une mesure matérielle.
- Le script `planche.py` affiche « ignoré 480 » (argument lu comme fichier) ; les planches sont produites à 1920 px de large (4 colonnes × 480 px), comme demandé.
- Serveur arrêté (PID 8227) ; port 4504 ne répond plus.
- Aucun fichier source modifié, aucun commit.
