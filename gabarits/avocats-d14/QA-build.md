# QA build : gabarits/avocats-d14

Build : `scripts/build-site.mjs gabarits/avocats-d14` exit 0 (17 pages, sitemap créé). Journal : `.logs/avocats-d14-build-build.log`.
Serveur : `dist` sur 127.0.0.1:4526 (PID 27553). Le `kill` a été lancé mais le processus répondait encore juste après : à vérifier et arrêter si besoin. Journal : `.logs/serve-avocats-d14.log`.
Captures : `/home/user/KYW-test-restaurant/.shots-avocats-d14-build/<page>/`. Audit : `.logs/avocats-d14-build-audit.log`.

Pages : 3 dossiers de capture (home, gabarits-item, 404) ; audit sur 16 pages crawlées.

## Accueil (`home`, URL `/gabarits/avocats-d14/`)
- Captures : `home/d-00-firstpaint.png` à `home/d-07-scroll.png`, `home/d-90-*`, `home/d-91-after-nav.png`, `home/d-92-back.png`, `home/h-01..07-{rest,hover}.png`, `home/k-01..02-focus.png`, `home/m-01..06-*.png`, `home/r-01-hero.png`, `home/r-02-mid.png`
- Planche : `home/planche.png` (1920 x 5280, 19 images)
- Chiffres (desktop / mobile throttled) :
  - LCP : 100 ms (desktop, élément `h1.fourche__titre`) / 1336 ms (mobile, élément `p`)
  - CLS : 0 / 0
  - Chargement : 166 ms / 2285 ms ; stabilisé : 2458 ms / 4499 ms
  - Hauteur : 6687 / 7485 px ; débordement horizontal : non / non
  - FPS défilement : 60 / 60 (pire trame 17 ms / 33 ms)
- Console, requêtes en échec, éléments cachés : non relevés dans le rapport affiché (`hiddenText` = 0 ; mouvement réduit : `moving` = False)
- Axe : 0 violation sérieuse ; 33 `contrastNeedsReview`
- Clavier : `skipLinkFirst` False ; `stuck` False
- Survol : 7 cibles (h-01 à h-07) ; `react` = none sur 2 cibles (h-01 « Divorce », h-06 « Heger Association »)

## Fiche matière (`gabarits-item`, URL `/gabarits/avocats-d14/matieres/famille/`)
- Captures : `gabarits-item/d-00-firstpaint.png` à `gabarits-item/d-07-scroll.png`, `gabarits-item/d-90-*`, `gabarits-item/d-91-after-nav.png`, `gabarits-item/d-92-back.png`, `gabarits-item/h-01..06-{rest,hover}.png`, `gabarits-item/k-01..04-focus.png`, `gabarits-item/m-01..06-*.png`, `gabarits-item/r-01-hero.png`, `gabarits-item/r-02-mid.png`
- Planche : `gabarits-item/planche.png` (1920 x 5280, 19 images)
- Chiffres (desktop / mobile throttled) :
  - LCP : 84 ms (desktop, `h1.route__titre`) / 1072 ms (mobile, `p.muted`)
  - CLS : 0.002 / 0
  - Chargement : 115 ms / 2106 ms ; stabilisé : 2332 ms / 4385 ms
  - Hauteur : 5381 / 5668 px ; débordement horizontal : non / non
  - FPS défilement : 60 / 58 (pire trame 17 ms / 33 ms)
- Axe : 0 violation sérieuse ; 32 `contrastNeedsReview`
- Clavier : `skipLinkFirst` False ; `stuck` False
- Survol : 6 cibles ; `react` = none sur 1 cible (h-06 « Me Inès Pierard »)

## Page 404 (`404`, URL `/__shoot-missing-page-…`)
- Captures : `404/d-00-firstpaint.png` à `404/d-07-scroll.png`, `404/d-90-*`, `404/d-91-after-nav.png`, `404/d-92-back.png`, `404/h-01..02-{rest,hover}.png`, `404/k-01..02-focus.png`, `404/m-01..06-*.png`, `404/r-01-hero.png`, `404/r-02-mid.png`
- Planche : `404/planche.png` (1920 x 5280, 19 images)
- Chiffres (desktop / mobile throttled) :
  - LCP : 68 ms (desktop, `p`) / 240 ms (mobile, `p`)
  - CLS : 0 / 0
  - Chargement : 38 ms / 426 ms ; stabilisé : 2258 ms / 2507 ms
  - Hauteur : 900 / 844 px ; débordement horizontal : non / non
  - FPS défilement : 61 / 60
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds) ; 0 `contrastNeedsReview`
- Clavier : `skipLinkFirst` False ; `stuck` False
- Survol : 2 cibles ; `react` = none sur les 2 (« la page d'accueil », « Réalisé par »), `noHoverChange` = 2

## Audit (`audit.mjs`, 16 pages crawlées, poids max `/avocats/` ~169 KB)
- Résultat : **0 FAIL, 77 WARN**
- WARN répartis :
  - `robots.txt` absent et `sitemap` absent (site) : 2 (le sitemap est pourtant créé par le build, cf. journal ; à vérifier)
  - Phrases répétées 2x : `matieres/bail-voisinage` (2), `matieres/penal` (5), `matieres/entreprises` (3)
  - Tiret cadratin/demi-cadratin dans le texte visible : `matieres/penal` (1), `matieres/entreprises` (1), `mentions` (1)
  - Titre de 85 caractères (> 70) : `matieres/entreprises`
  - Autres WARN : listés dans `.logs/avocats-d14-build-audit.log` (la sortie affichée est tronquée en tête et ne donne pas le total par catégorie)

## Notes d'outil
- `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches ont été produites quand même, en 1920 px de large, avec les options non appliquées.
- Le shoot a produit 3 dossiers (`home`, `gabarits-item`, `404`) ; le crawl de 16 pages n'a pas produit de capture par page.
- Lecture de `home/report.json` refusée par le hook de sobriété pour un `cat` complet ; lecture faite par extraction de champs.

Aucune source modifiée.
