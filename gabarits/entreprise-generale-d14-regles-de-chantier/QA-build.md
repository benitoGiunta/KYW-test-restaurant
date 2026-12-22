# QA build : entreprise-generale-d14-regles-de-chantier

Build : OK (`scripts/build-site.mjs`, 5 pages, sitemap créé). Journal : `.logs/entreprise-generale-d14-regles-de-chantier-build-build.log`.
Serveur statique : port 4526, PID 10576, arrêté après les captures. Réponse HTTP 200 sur `/gabarits/entreprise-generale-d14-regles-de-chantier/`.

Captures : `.shots-entreprise-generale-d14-regles-de-chantier-build/<page>/` (`report.json` dans chaque dossier).
Planches : `.shots-entreprise-generale-d14-regles-de-chantier-build/<page>/planche.png` (1920 x 5280 px, 19 images chacune).
Note : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers ignorés (« No such file »), la planche a donc été produite avec sa mise en page par défaut.

## Audit (`audit.mjs`)

- 4 pages explorées. Page la plus lourde : `/gabarits/entreprise-generale-d14-regles-de-chantier/chantiers/`, ~1496 KB (images 1431 KB, 52 polices).
- Résultat : **0 FAIL, 3 WARN**.
- Journal : `.logs/entreprise-generale-d14-regles-de-chantier-build-audit.log`.

## Pages

### Accueil : `/gabarits/entreprise-generale-d14-regles-de-chantier/`

- Captures : `.../home/d-00-firstpaint.png` à `d-07-scroll.png`, `d-90-*`, `d-91-after-nav.png`, `d-92-back.png`, `h-01..04-*`, `k-01..02-focus.png`, `m-01..06-*`, `r-01-hero.png`, `r-02-mid.png`, `report.json`.
- Planche : `.../home/planche.png`.
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation bureau et mobile ; 71 nœuds « contrast needs review ».
- Bureau : LCP 340 ms (h1.affiche__titre), CLS 0, hauteur 8521 px, débordement horizontal non, éléments cachés (GL) 0, texte masqué en mouvement réduit 0.
- Mobile (ralenti) : LCP 940 ms (span), CLS 0, hauteur 6522 px, débordement horizontal non, scroll 60 fps (pire trame 17 ms).
- Clavier : arrêts sur liens (premier arrêt « Aller au contenu »), skipLinkFirst false, 0 focus invisible, 0 piège.
- Survol : h-01 « 01 Qualité du travail » change (soulignement) ; h-02 « 0479 25 26 16 », h-03 « Demander un devis », h-04 « Voir les chantiers » : voir `report.json` (`hover.targets`).
- Petites cibles : aucune.

### Chantiers : `/gabarits/entreprise-generale-d14-regles-de-chantier/chantiers/`

- Captures : `.../gabarits-item/d-00-firstpaint.png` à `d-07-scroll.png`, `d-90-*`, `d-91-after-nav.png`, `d-92-back.png`, `h-01..06-*`, `k-01..04-focus.png`, `report.json`.
- Planche : `.../gabarits-item/planche.png`.
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation bureau et mobile ; 44 nœuds « contrast needs review ».
- Bureau : LCP 120 ms (h1.titre), CLS 0, hauteur 3148 px, débordement horizontal non, éléments cachés 0.
- Mobile (ralenti) : LCP 980 ms (img), CLS 0, hauteur 4446 px, débordement horizontal non, scroll 60 fps (pire trame 17 ms).
- Clavier : arrêts sur liens et résumés « Autres photos (2/3/4/5) » ; 0 focus invisible, 0 piège.
- Survol : 6 cibles (h-01..06) ; h-02 « Règles », h-03 et h-04 « 0479 25 26 16 » changent de couleur ; le détail complet est dans `report.json` (`hover.targets`).
- Petites cibles : aucune.

### 404 : `/__shoot-missing-page-*` (page d'erreur)

- Captures : `.../404/d-00-firstpaint.png` à `d-07-scroll.png`, `d-90-*`, `d-91-after-nav.png`, `d-92-back.png`, `h-01..02-*`, `k-01..02-focus.png`, `m-01..06-*`, `r-01..02-*`, `report.json`.
- Planche : `.../404/planche.png`.
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : **1 violation sérieuse** `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1).
- Bureau : LCP 80 ms (p), CLS 0, hauteur 900 px, débordement horizontal non, petite cible « la page d'accueil » 128 x 20 px.
- Mobile (ralenti) : LCP 476 ms (p), CLS 0, hauteur 844 px, débordement horizontal non, scroll 61 fps.
- Clavier : arrêts « la page d'accueil » et « Réalisé par », puis sortie de page ; 0 focus invisible.
- Survol : 2 cibles, aucun changement.

## Lignes FAIL de l'audit

Aucune (0 FAIL).

## Lignes WARN de l'audit

3 WARN (détail dans le journal d'audit, non reproduit ici).
