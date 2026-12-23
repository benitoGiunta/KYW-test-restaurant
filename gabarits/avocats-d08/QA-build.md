# QA build : gabarits/avocats-d08

Build : `scripts/q.sh avocats-d08-build-build node scripts/build-site.mjs gabarits/avocats-d08` : exit 0, 16 pages, `dist/gabarits/avocats-d08/`. build_ok : true.
Serveur : `serve.mjs dist --port 4514`, PID 8416, arrêté après les captures. Journal serveur : `.logs/serve-avocats-d08.log`.
Captures : `.shots-avocats-d08-build/<page>/` (rapport : `report.json` dans chaque dossier). Planches : `planche.png` dans chaque dossier.
Journaux : `.logs/avocats-d08-build-shoot.log`, `.logs/avocats-d08-build-audit.log`, `.logs/planche-avocats-d08.log`.

## Pages captées (3 dossiers)

Le crawl annonce 15 pages, mais `shoot.mjs` n'a produit que 3 dossiers de capture.

### home (`/gabarits/avocats-d08/`)
- Captures : `.shots-avocats-d08-build/home/` ; planche : `.shots-avocats-d08-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (serious 0, contrast à vérifier 58)
- LCP desktop 108 ms ; LCP mobile 860 ms (p.reponse) ; CLS desktop 0 ; CLS mobile 0
- Débordement horizontal desktop : oui (`div.is-ready`) ; mobile : non
- Éléments cachés : 0 texte masqué ; 0 cible tactile < 24 px
- Clavier : 12 arrêts de focus, 0 focus invisible, 0 bloqué ; `skipLinkFirst` : false
- Survol : 1 lien sans changement (`a "1. Partie civile"`) ; 1 lien à changement couleur seul (`droit pénal`, `+32 81 23 08 13`)
- Mouvement réduit : pas de mouvement après chargement
- FPS : desktop 60 ; scroll mobile 57

### gabarits-item (`/gabarits/avocats-d08/avocats/`)
- Captures : `.shots-avocats-d08-build/gabarits-item/` ; planche : `.shots-avocats-d08-build/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (serious 0, contrast à vérifier 36)
- LCP desktop 104 ms ; LCP mobile 832 ms (p.reponse) ; CLS desktop 0 ; CLS mobile 0
- Débordement horizontal desktop : oui (`div.is-ready`) ; mobile : non
- Éléments cachés : 0 ; 0 cible tactile < 24 px
- Clavier : 12 arrêts de focus, 0 focus invisible, 0 bloqué ; `skipLinkFirst` : false
- Survol : 0 lien sans changement ; 1 lien à changement couleur seul (`+32 81 23 08 13`)
- Mouvement réduit : pas de mouvement
- FPS : desktop 60 ; scroll mobile 60

### 404 (`/__shoot-missing-page-…`)
- Captures : `.shots-avocats-d08-build/404/` ; planche : `.shots-avocats-d08-build/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis)
- LCP desktop 64 ms ; LCP mobile 280 ms (p) ; CLS 0 et 0
- Débordement : aucun
- Éléments cachés : 0
- Cibles tactiles < 24 px : 1 (`la page d'accueil`, 128x20), desktop et mobile
- Clavier : 2 arrêts (`la page d'accueil`, `Réalisé par`) puis sortie du body ; 0 focus invisible
- Survol : 2 liens sans changement (`la page d'accueil`, `Réalisé par`)
- Mouvement réduit : pas de mouvement

## Audit (`scripts/q.sh avocats-d08-build-audit`)

Résultat : 38 FAIL, 98 WARN (exit 1, lignes FAIL présentes dans le journal).
Pages auditées : 15.

FAIL (38), tous de la forme « `<h1>`/`<h2>` text is duplicated » :
- `/gabarits/avocats-d08/` : 6 (1 h1, 5 h2)
- `avocats/`, `honoraires/`, `contact/`, `rendez-vous/`, `mentions/` : 1 chacun (h1)
- `matieres/penal/`, `circulation/`, `dommage-corporel/`, `responsabilite-medicale/`, `assurances/`, `construction/`, `bail-voisinage/`, `famille/`, `entreprises/` : 3 chacun (1 h1, 2 h2)

WARN (98) : répétitions de phrases (« sentence repeated »), titre trop long (`matieres/entreprises/`, 85 caractères pour 70 max), tirets cadratin ou demi-cadratin dans le texte visible (`matieres/entreprises/`, `mentions/`), absence de `robots.txt` et de `sitemap` au niveau du site.

## Anomalies d'outil (faits)

- `scripts/planche.py` : les options `--colonnes 4 --largeur 480` ne sont pas reconnues ; le script les a lues comme fichiers (`ignoré 4`, `ignoré 480`) et a produit des planches de 1920 x 5280 px, 19 images chacune.
- Le crawl de `shoot.mjs` annonce 15 pages mais n'écrit que 3 dossiers.
- La sortie `robots.txt` / `sitemap` signalée par l'audit contraste avec `sitemap-index.xml` créé par le build dans `gabarits/avocats-d08/dist`.

Aucune source modifiée.
