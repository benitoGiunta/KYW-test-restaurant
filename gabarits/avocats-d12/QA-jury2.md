# QA jury 2 — gabarits/avocats-d12

Build : `scripts/q.sh avocats-d12-jury2-build node scripts/build-site.mjs gabarits/avocats-d12` — exit 0, 14 pages (journal `.logs/avocats-d12-jury2-build.log`).
Serveur : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4522`, arrêté après la passe.
Captures : `.shots-avocats-d12-jury2/` (shoot.mjs `--crawl --nav` : 3 pages photographiées sur 13 explorées).

## Par page

### Accueil — `/gabarits/avocats-d12/`
- Dossier : `.shots-avocats-d12-jury2/home/` (d-*.png bureau, m-*.png mobile, `report.json`)
- Planche : `.shots-avocats-d12-jury2/home/planche.png`
- Erreurs console : 0 — requêtes en échec : 0
- Axe : 0 violation (sérieuse : 0) ; 25 contrastes « needs review »
- CLS : bureau 0 / mobile 0
- LCP : bureau 280 ms (h1) / mobile 1164 ms (h1)
- Débordements horizontaux : non (bureau et mobile) ; éléments hors écran : 0
- Cibles tactiles petites : 0
- Clavier : 12 arrêts de tabulation dont « Aller au contenu » en premier ; focus visible manquant : 0 ; focus invisible : 0
- Survol : 3 cibles sans changement au survol ; 4 cas « couleur seule »
- Mouvement réduit : pas de mouvement permanent au repos (idleMotion false sur la passe mouvement réduit, idleAt « top » sur la passe bureau)

### Matières — `/gabarits/avocats-d12/matieres/`
- Dossier : `.shots-avocats-d12-jury2/gabarits-item/` (nom de dossier du shoot)
- Planche : `.shots-avocats-d12-jury2/gabarits-item/planche.png`
- Erreurs console : 0 — requêtes en échec : 0
- Axe : 0 violation (sérieuse : 0) ; 44 contrastes « needs review »
- CLS : bureau 0 / mobile 0
- LCP : bureau 128 ms (h1) / mobile 1452 ms (p.lead)
- Débordements horizontaux : non ; éléments hors écran : 0 ; cibles tactiles petites : 0
- Clavier : focus visible manquant : 0 ; focus invisible : 0
- Survol : 1 cible sans changement ; 3 cas « couleur seule »

### Page 404 — `/__shoot-missing-page-…` (page d'erreur, sortie du crawl)
- Dossier : `.shots-avocats-d12-jury2/404/`
- Planche : `.shots-avocats-d12-jury2/404/planche.png`
- Erreurs console : 0 — requêtes en échec : 0
- Axe : 1 violation sérieuse `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis)
- CLS : bureau 0 / mobile 0 ; LCP : bureau 40 ms / mobile 248 ms (p)
- Débordements horizontaux : non ; cibles tactiles petites : 1 (« la page d'accueil », 128×20)
- Clavier : 2 arrêts puis « body: focus left the page » ; focus visible manquant : 0
- Survol : 2 liens sans changement au survol

## Audit (`scripts/q.sh avocats-d12-jury2-audit`)

- FAIL : 0
- WARN : 10
  - `/matieres/` : phrase répétée 9× « Pièces utiles Liste illustrative, à confirmer par le cabinet » ; 2× « Avocats : Grégory de Fauconval, Marie-Luce Bayet, Emmanuelle van Helle » (2 lignes)
  - `/equipe/` : 4× « Droit des assurances et des responsabilités » ; 2× « Droit de l’indemnisation des dommages corporels » ; 2× « Droit du bail et des conflits de voisinage » ; 2× « Titulaire d’un master en droit de l’UCL Prestation de serment au Barre »
  - `/rendez-vous/` : 3× « Exemple, à confirmer par le cabinet »
  - site : pas de robots.txt ; pas de sitemap (le build indique pourtant `sitemap-index.xml` créé dans `gabarits/avocats-d12/dist`)
- Crawl : 13 pages ; page la plus lourde `/gabarits/avocats-d12/` ~255 KB (html 8, JS 78 gz, CSS 6 gz, polices 119, images 44 — unités de l'audit)

## Planches

- Les trois planches (`planche.png`, 1920 × 5280, 19 images chacune) ont été produites avec la commande de la consigne, mais `scripts/planche.py` n'a pas reconnu `--colonnes 4 --largeur 480` : ces valeurs ont été lues comme des fichiers (« ignoré 4 », « ignoré 480 ») et la mise en page est celle par défaut.
