# QA jury 2 — gabarits/installation-electrique-d02

Build : `scripts/build-site.mjs gabarits/installation-electrique-d02` exit 0, 24 pages, journal `.logs/installation-electrique-d02-jury2-build.log`.
Serveur local : port 4502, arrêté après les captures.
Crawl : 23 pages. Dossier de captures : `.shots-installation-electrique-d02-jury2/`.

## Pages captées (3)

### home — `/gabarits/installation-electrique-d02/`
- Captures : `.shots-installation-electrique-d02-jury2/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-installation-electrique-d02-jury2/home/planche.png`
- Erreurs console : 0 · Requêtes en échec : 0
- Axe : 0 violation (sérieuse : 0)
- CLS : bureau 0 · mobile 0,045
- LCP : bureau 264 ms (h1.ouverture__phrase) · mobile 1624 ms (h1.ouverture__phrase)
- FPS défilement : bureau 60 · mobile 46
- Débordements horizontaux : aucun
- Éléments cachés : 0 · cibles tactiles trop petites : 0
- Clavier : 0 focus non visible, 0 focus invisible, pas de lien d'évitement en premier
- Survol : 0 sans changement · 0 signal uniquement par la couleur
- Mouvement : pas de mouvement au repos ; réduction du mouvement non active

### gabarits-item — `/gabarits/installation-electrique-d02/realisations/`
- Captures : `.shots-installation-electrique-d02-jury2/gabarits-item/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-installation-electrique-d02-jury2/gabarits-item/planche.png`
- Erreurs console : 0 · Requêtes en échec : 0
- Axe : 0 violation (sérieuse : 0)
- CLS : bureau 0 · mobile 0,002
- LCP : bureau 268 ms (p.entete__mot) · mobile 1088 ms (p.entete__mot)
- FPS défilement : bureau 60 · mobile 56
- Débordements horizontaux : aucun
- Éléments cachés : 0 · cibles tactiles trop petites : 0
- Clavier : 0 focus non visible, 0 focus invisible, pas de lien d'évitement en premier
- Survol : 0 sans changement · 1 signal uniquement par la couleur
- Mouvement : pas de mouvement au repos ; réduction du mouvement non active

### 404 — `/__shoot-missing-page-…` (page inexistante)
- Captures : `.shots-installation-electrique-d02-jury2/404/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-installation-electrique-d02-jury2/404/planche.png`
- Erreurs console : 0 · Requêtes en échec : 0
- Axe : 1 violation sérieuse (`color-contrast` ×2)
- CLS : bureau 0 · mobile 0
- LCP : bureau 60 ms (p) · mobile 448 ms (p)
- FPS défilement : bureau 60 · mobile 60
- Débordements horizontaux : aucun
- Éléments cachés : 0 · cibles tactiles trop petites : 1 (« la page d'accueil », 128×20)
- Clavier : 0 focus non visible, 0 focus invisible, pas de lien d'évitement en premier
- Survol : 2 sans changement · 0 signal uniquement par la couleur
- Titre : « Page introuvable · KYW » (h1 « Page introuvable »)

## Audit (`scripts/audit.mjs`)

- Journal : `.logs/installation-electrique-d02-jury2-audit.log`
- Résultat : 0 FAIL, 6 WARN
- Poids de la page la plus lourde (`/gabarits/installation-electrique-d02/`) : environ 1203 Ko (HTML 10, JS 7 gz, CSS 6 gz, polices 88, images 1092)
- WARN :
  - `/gabarits/installation-electrique-d02/` — phrase répétée 2× : « à partir de 55 € HTVA »
  - `/gabarits/installation-electrique-d02/realisations/` — phrase répétée 2× : « Éclairage de la cour du château d'Annevoie »
  - `/gabarits/installation-electrique-d02/tarifs/` — phrase répétée 2× : « à partir de 55 € HTVA »
  - `/gabarits/installation-electrique-d02/situations/eclairage/` — phrase répétée 2× : « Éclairage de la cour du château d'Annevoie »
  - site — pas de `robots.txt`
  - site — pas de `sitemap`

## Notes de méthode

- `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les trois planches ont été produites en 1920 × 5280 px, 19 images chacune, avec la disposition par défaut.
- Le CLS mobile de la page d'accueil (0,045) et le FPS mobile (46) sont les seules valeurs mobiles hors des seuils les plus favorables ; aucune n'est en échec.
