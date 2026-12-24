# QA final : gabarits/avocats-d04

Build : OK (`scripts/build-site.mjs gabarits/avocats-d04`, 19 pages, journal `.logs/avocats-d04-final-build.log`).
Serveur local : `serve.mjs dist --port 4506`, PID 24845, arrêté après les mesures.
Audit : 0 FAIL, 56 WARN (audit crawl de 18 pages).

## Pages captées (`shoot.mjs --crawl --nav`, 3 dossiers)

| Page | Dossier | Captures | Planche |
|---|---|---|---|
| Accueil `/gabarits/avocats-d04/` | `.shots-avocats-d04-final/home/` | 13 d-*, 6 m-*, h-*, k-*, r-* (39 fichiers, report.json) | `.shots-avocats-d04-final/home/planche.png` |
| Pour les entreprises `/gabarits/avocats-d04/entreprises/` | `.shots-avocats-d04-final/gabarits-item/` | 39 fichiers, report.json | `.shots-avocats-d04-final/gabarits-item/planche.png` |
| 404 `/__shoot-missing-page-*` | `.shots-avocats-d04-final/404/` | 27 fichiers, report.json | `.shots-avocats-d04-final/404/planche.png` |

Planches : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (avertissement « ignoré » sur chaque valeur). Les planches ont été produites avec 19 images chacune, 1920 x 5280 px, sans ces options.

## Mesures (report.json)

### Accueil
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 serious, 5 contrastNeedsReview.
- LCP desktop 324 ms (`span.empile__mot`), CLS desktop 0.
- LCP mobile 1124 ms, CLS mobile 0.105.
- FPS scroll : desktop 60, mobile 60 (worst frame mobile 33 ms).
- Débordement horizontal : non (desktop et mobile).
- Éléments hors écran / cachés : offenders vides, glHidden vide, smallTargets vide.
- Clavier : 12 arrêts, skipLinkFirst false (le lien « Aller au contenu » est le premier arrêt), noVisibleFocus 0, invisibleFocus 0, stuck false.
- Hover : 7 cibles, 1 cible sans changement visuel signalé (h-02 « Exposer ce cas », react pixels, changed vide).
- Mouvement réduit : hiddenText 0, moving false.

### Pour les entreprises
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 serious, 5 contrastNeedsReview.
- LCP desktop 140 ms (`span.empile__mot`), CLS desktop 0.
- LCP mobile 1004 ms (`span.matieres__resume`), CLS mobile 0.
- FPS scroll : desktop 60, mobile 60 (worst frame mobile 33 ms).
- Débordement horizontal : non. Éléments cachés : aucun listé. smallTargets vide.
- Clavier : 12 arrêts, skipLinkFirst false, noVisibleFocus 0, invisibleFocus 0, stuck false.
- Hover : pas de noHoverChange listé dans le résumé (h-02 « Exposer ce cas », react pixels, changed vide, comme sur l'accueil).
- Mouvement réduit : hiddenText 0, moving false.

### 404
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation serious `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
- LCP desktop 40 ms (`p`), CLS desktop 0.
- LCP mobile 244 ms (`p`), CLS mobile 0.
- FPS scroll : desktop 60, mobile 60.
- Débordement horizontal : non. smallTargets : « la page d'accueil » 128 x 20 px (desktop et mobile).
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par »), puis le focus quitte la page ; noVisibleFocus 0, invisibleFocus 0, stuck false.
- Hover : noHoverChange sur h-01 « la page d'accueil » (react none) et h-02 « Réalisé par » (react none).
- Mouvement réduit : hiddenText 0, moving false.

## Audit (`audit.mjs`)
- FAIL : 0.
- WARN : 56. Répartition : 
  - répétition de phrases (« sentence repeated ») sur `/matieres/penal/` (3), `/matieres/circulation/` (3), `/matieres/dommage-corporel/` (3), `/matieres/famille/` (5) ; 14 lignes de répétition visibles dans la sortie de l'audit (les 56 WARN ne sont pas tous détaillés ici, voir `.logs/avocats-d04-final-audit.log`) ;
  - `site` : pas de robots.txt, pas de sitemap (l'audit ne voit pas `sitemap-index.xml` produit par @astrojs/sitemap).
- Poids de la page la plus lourde : ~196 KB (`/gabarits/avocats-d04/`).
