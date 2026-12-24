# QA jury 3 : entreprise-generale-d14-regles-de-chantier

Build : OK (5 pages, `dist/gabarits/entreprise-generale-d14-regles-de-chantier/`). Serveur local : port 4526, arrêté après les captures.

## Pages captées (shoot.mjs --crawl --nav)

Dossiers sous `.shots-entreprise-generale-d14-regles-de-chantier-jury3/`. Planche : `<dossier>/planche.png` (1920 x 5280, 19 images, générée par `scripts/planche.py`).

### home (`/gabarits/entreprise-generale-d14-regles-de-chantier/`)
- Captures : `.shots-entreprise-generale-d14-regles-de-chantier-jury3/home/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-entreprise-generale-d14-regles-de-chantier-jury3/home/planche.png`
- report.json : `.shots-entreprise-generale-d14-regles-de-chantier-jury3/home/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : bureau 0, mobile 0
- LCP : bureau 196 ms (h1.affiche__titre), mobile 1252 ms (span)
- Débordement horizontal : aucun (bureau et mobile)
- Éléments hors écran / cachés : 0 débordement, 0 cible tactile petite, 0 élément de texte masqué en mouvement réduit
- Clavier : 0 focus sans indicateur visible, 0 focus invisible, pas de piège ; lien d'évitement absent en premier arrêt (skipLinkFirst false)
- Survol : 0 cible sans changement
- Animation : pas de mouvement au repos (idleMotion false)

### gabarits-item (`/gabarits/entreprise-generale-d14-regles-de-chantier/chantiers/`)
- Captures : `.shots-entreprise-generale-d14-regles-de-chantier-jury3/gabarits-item/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-entreprise-generale-d14-regles-de-chantier-jury3/gabarits-item/planche.png`
- report.json : `.shots-entreprise-generale-d14-regles-de-chantier-jury3/gabarits-item/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation ; contraste à vérifier (needs review) : 53
- CLS : bureau 0, mobile 0
- LCP : bureau 248 ms (img), mobile 1028 ms (img)
- Débordement horizontal : aucun
- Éléments hors écran / cachés : 0 débordement, 0 cible petite, 0 texte masqué
- Clavier : 0 focus sans indicateur visible, 0 focus invisible, pas de piège
- Survol : 0 cible sans changement ; 0 couverte

### 404 (`/__shoot-missing-page-*`, page introuvable)
- Captures : `.shots-entreprise-generale-d14-regles-de-chantier-jury3/404/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-entreprise-generale-d14-regles-de-chantier-jury3/404/planche.png`
- report.json : `.shots-entreprise-generale-d14-regles-de-chantier-jury3/404/report.json`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 2 violations `color-contrast` (impact serious) sur `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- CLS : bureau 0, mobile 0
- LCP : bureau 104 ms (p), mobile 292 ms (p)
- Débordement horizontal : aucun
- Cible tactile petite : 1 (bureau, « la page d'accueil » 128 x 20)
- Survol : 2 cibles sans changement (h-01 « la page d'accueil », h-02 « Réalisé par »)
- Clavier : 0 focus sans indicateur visible, 0 focus invisible

## Audit (audit.mjs)

- Résultat : 0 FAIL, 2 WARN
- WARN site : pas de robots.txt
- WARN site : pas de sitemap (le build a pourtant produit `sitemap-index.xml` dans `gabarits/entreprise-generale-d14-regles-de-chantier/dist`, chemin non servi à la racine du sous-dossier)
- Pages crawlées : 4 ; page la plus lourde : `/gabarits/entreprise-generale-d14-regles-de-chantier/chantiers/` (~1497 KB ; 52 polices, 1431 KB d'images)

## Journaux

- Build : `.logs/entreprise-generale-d14-regles-de-chantier-jury3-build.log`
- Shoot : `.logs/entreprise-generale-d14-regles-de-chantier-jury3-shoot.log`
- Audit : `.logs/entreprise-generale-d14-regles-de-chantier-jury3-audit.log`
- Serveur : `.logs/serve-entreprise-generale-d14-regles-de-chantier.log`
