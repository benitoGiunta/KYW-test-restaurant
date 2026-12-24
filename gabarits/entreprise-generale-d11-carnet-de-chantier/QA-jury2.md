# QA jury 2 : entreprise-generale-d11-carnet-de-chantier

Build : OK (11 pages, `gabarits/entreprise-generale-d11-carnet-de-chantier/dist/`, journal `.logs/entreprise-generale-d11-carnet-de-chantier-jury2-build.log`).
Serveur statique : port 4520, PID 4003, arrêté après les mesures.

Dossiers de captures : `.shots-entreprise-generale-d11-carnet-de-chantier-jury2/<page>/` (report.json dans chaque dossier).
Planches : `.shots-entreprise-generale-d11-carnet-de-chantier-jury2/<page>/planche.png` (1920 x 5280, 19 images chacune).
Remarque planche : `planche.py` a ignoré `--colonnes 4 --largeur 480` (traités comme fichiers) ; planches générées avec la disposition par défaut.

## Page home (`/`)

- Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-jury2/home/` ; planche `.../home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation, 0 serious, 20 contrastNeedsReview
- CLS : desktop 0 ; mobile 0
- LCP : desktop 204 ms (h1.couverture__titre) ; mobile 1604 ms (img)
- FPS scroll : desktop 60 (pire frame 17 ms) ; mobile 49 (pire frame 100 ms)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés (glHidden) : aucun ; texte masqué en reduced motion : 0 ; mouvement en reduced motion : non
- Cibles tactiles trop petites : aucune
- Clavier : 12 arrêts, lien d'évitement présent en premier : non (premier arrêt « Aller au contenu ») ; focus invisible : aucun ; focus bloqué : non
- Survol : 8 cibles testées ; sans changement : 2 (« Devis », « 0479 25 26 16 ») ; couleur seule : 1 (« Construction neuve Pl. 01 à 08 »)
- Hauteur page : desktop 14284 px ; mobile 10857 px
- Titre : « Entreprise Depasse | Entreprise générale à Malonne (Namur) »

## Page album (`/albums/`)

- Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-jury2/gabarits-item/` ; planche `.../gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation, 0 serious, 8 contrastNeedsReview
- CLS : desktop 0 ; mobile 0
- LCP : desktop 272 ms (img) ; mobile 2280 ms (img)
- FPS scroll : desktop 60 (pire frame 17 ms) ; mobile 60 (pire frame 17 ms)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : aucun ; texte masqué en reduced motion : 0 ; mouvement en reduced motion : non
- Cibles tactiles trop petites : aucune
- Clavier : 12 arrêts ; focus invisible : aucun ; focus bloqué : non
- Survol : 7 cibles testées ; sans changement : 1 (« Entreprise Depasse ») ; couleur seule : 1 (« Construction neuve Pl. 01 à 08 »)
- Hauteur page : desktop 2837 px ; mobile 3597 px
- Titre : « Albums | Entreprise Depasse »

## Page 404 (`/__shoot-missing-page-*`)

- Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-jury2/404/` ; planche `.../404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, requis 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 92 ms (p) ; mobile 236 ms (p)
- FPS scroll : desktop 61 ; mobile 60
- Débordement horizontal : non
- Cibles tactiles trop petites : « la page d'accueil » 128 x 20 px (desktop et mobile)
- Clavier : 2 arrêts puis sortie du document ; focus bloqué : non
- Titre : « Page introuvable · KYW »

## Audit (`audit.mjs`, 10 pages crawlées)

- FAIL : 0
- WARN : 2 (« no robots.txt » ; « no sitemap », site à la racine de l'URL de test)
- Page la plus lourde : `/gabarits/entreprise-generale-d11-carnet-de-chantier/`, ~2496 Ko (HTML 7, JS 6 gz, CSS 5 gz, polices 127, images 2351)
- Journal : `.logs/entreprise-generale-d11-carnet-de-chantier-jury2-audit.log`

## Journaux des étapes

- Capture : `.logs/entreprise-generale-d11-carnet-de-chantier-jury2-shoot.log`
- Planches : `.logs/planche-entreprise-generale-d11-carnet-de-chantier.log`
