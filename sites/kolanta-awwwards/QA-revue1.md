# QA revue 1 : kolanta / awwwards (captures, faits)

Build : `sites/kolanta-awwwards` -> `dist/kolanta/awwwards/` (5 pages, rc 0).
Serveur local : `http://127.0.0.1:4502/kolanta/awwwards/` (arrêté après les captures).
Captures : `/home/user/KYW-test-restaurant/.shots-kolanta-awwwards-revue1/`

## Pages

### home (accueil)
- Dossier : `/home/user/KYW-test-restaurant/.shots-kolanta-awwwards-revue1/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-kolanta-awwwards-revue1/home/planche.png`
- Rapport : `.../home/report.json`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation, 0 serious ; 22 contrastNeedsReview
- CLS : desktop 0 · mobile 0
- LCP : desktop 84 ms (h1.display) · mobile 1988 ms (img)
- Débordement horizontal : aucun (desktop et mobile)
- Éléments cachés : aucun ; petites cibles : aucune (desktop et mobile)
- Clavier : 12 arrêts, pas de focus invisible, pas de focus perdu ; lien d'évitement non en premier
- Hover : 7 cibles mesurées
- Mouvement réduit : 0 texte caché, pas de mouvement

### kolanta-item (carte, /kolanta/awwwards/carte/)
- Dossier : `/home/user/KYW-test-restaurant/.shots-kolanta-awwwards-revue1/kolanta-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-kolanta-awwwards-revue1/kolanta-item/planche.png`
- Rapport : `.../kolanta-item/report.json`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation, 0 serious ; 26 contrastNeedsReview
- CLS : desktop 0.002 · mobile 0
- LCP : desktop 124 ms (h1.display) · mobile 1068 ms (h1.display)
- Débordement horizontal : aucun
- Éléments cachés : aucun ; petites cibles : aucune
- Clavier : 12 arrêts, pas de focus invisible, pas bloqué
- Mouvement réduit : 0 texte caché, pas de mouvement

### 404 (page introuvable, URL inexistante)
- Dossier : `/home/user/KYW-test-restaurant/.shots-kolanta-awwwards-revue1/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-kolanta-awwwards-revue1/404/planche.png`
- Rapport : `.../404/report.json`
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4.36:1, seuil 4.5:1) ; 0 contrastNeedsReview
- CLS : 0 desktop et mobile
- LCP : desktop 40 ms (p) · mobile 232 ms (p)
- Débordement horizontal : aucun
- Petites cibles : mobile et desktop, « la page d'accueil » 128x20 px
- Clavier : 2 arrêts puis sortie du body ; pas de focus invisible

## Audit (`.logs/kolanta-awwwards-revue1-audit.log`)
- Pages explorées : 4 (`http://127.0.0.1:4502/kolanta/awwwards/`) ; 3 dossiers de captures produits
- Poids de la page la plus lourde : `/kolanta/awwwards/carte/`, ~581 Ko (html 6, JS 62 gz, CSS 6 gz, polices 137, images 369)
- FAIL : 0
- WARN : 2 (`no robots.txt`, `no sitemap`)

## Notes de méthode
- FPS desktop mesurés en headless (GPU logiciel) : valeur plancher ; mobile en ralentissement CPU 4x, slow 4G.
- Planches générées avec `scripts/planche.py --colonnes 4 --largeur 480` (1920 px de large, 19 images chacune). Le script affiche des lignes « ignoré » pour les valeurs des options : sans effet sur le résultat.
