# QA revue 2 : paermentier-avocate-awwwards (captures et audit)

Site : `http://127.0.0.1:4502/paermentier-avocate/awwwards/` (serveur local sur `dist/`, build de cette passe : `scripts/q.sh paermentier-avocate-awwwards-revue2-build`, rc 0).

## Captures et planches

Dossiers : `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-awwwards-revue2/<page>/`
Planches : `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-awwwards-revue2/<page>/planche.png`

| Page | Dossier | Planche |
|---|---|---|
| accueil | `.../home/` | `.../home/planche.png` |
| matières (fiche) | `.../paermentier-avocate-item/` | `.../paermentier-avocate-item/planche.png` |
| cabinet | `.../cabinet/` | `.../cabinet/planche.png` |
| mentions | `.../mentions/` | `.../mentions/planche.png` |
| rendez-vous | `.../rendez-vous/` | `.../rendez-vous/planche.png` |
| 404 | `.../404/` | `.../404/planche.png` |

Note de capture : le premier passage (`--crawl --nav`) n'a enregistré que l'accueil ; la fiche matières a échoué (`ERR_CONNECTION_REFUSED`, serveur indisponible à ce moment), et le dossier 404 était vide. Les cinq autres pages ont été reprises une par une (`shoot.mjs <url> --out …`) ; les six dossiers sont complets (rapport `report.json` présent dans chacun).

Le serveur sur le port 4502 n'a pas été lancé par cette session (un serveur `serve.mjs dist --port 4502`, PID 5674, tournait déjà). Il n'a pas été arrêté.

## Chiffres par page (report.json)

| Page | Console (erreurs) | Requêtes en échec | axe serious / violations | axe color-contrast à vérifier | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement X desktop / mobile | Cibles petites desktop / mobile | Clavier : focus invisible / sans focus visible / saut de contenu en premier / piège (stuck) |
|---|---|---|---|---|---|---|---|---|---|
| accueil | 0 | 0 | 0 / 0 | 20 | 88 / 880 | 0,002 / 0 | non / non | 0 / 0 | 0 / 0 / non / non |
| matières | 0 | 0 | 0 / 0 | 24 | 168 / 888 | 0 / 0 | non / non | 0 / 0 | 0 / 0 / non / **oui** |
| cabinet | 0 | 0 | 0 / 0 | 18 | 60 / 864 | 0 / 0 | non / non | 0 / 0 | 0 / 0 / non / non |
| mentions | 0 | 0 | 0 / 0 | 11 | 72 / 892 | 0 / 0 | non / non | 0 / 0 | 0 / 0 / non / non |
| rendez-vous | 0 | 0 | 0 / 0 | 12 | 100 / 860 | 0 / 0 | non / non | 0 / 0 | 0 / 0 / non / non |
| 404 | 0 | 0 | **1 / 1** (color-contrast, 2 nœuds) | 0 | 60 / 208 | 0 / 0 | non / non | **1 / 1** (« la page d'accueil » 128×20) | 0 / 0 / non / non |

Autres constats des rapports :
- Mouvement réduit (`reduced`) : texte caché 0 et animation maintenue `false` sur les six pages.
- Survol (`hover`) : aucun élément sans changement de couleur ; sur la 404, deux liens sans changement de survol (`h-01` « la page d'accueil », `h-02` « Réalisé par »).
- Éléments couverts au survol : 0 sur les six pages.
- GL actif (`glOn`) : `false` sur les six pages.
- Clavier : nombre d'arrêts de tabulation : accueil 12, matières 9, cabinet 12, mentions 12, rendez-vous 12, 404 3.
- Lien d'évitement en premier (`skipLinkFirst`) : `false` sur les six pages.

## Audit (`audit.mjs`)

- Premier passage (`scripts/q.sh paermentier-avocate-awwwards-revue2-audit`) : **2 FAIL, 0 WARN**. Cause consignée dans le journal : « start page did not load as HTML » (échec de chargement de la page de départ pendant que le serveur était indisponible) ; 0 page explorée.
- Second passage (`scripts/q.sh paermentier-avocate-awwwards-revue2-audit2`, serveur joignable, HTTP 200) : **0 FAIL, 2 WARN**, 5 pages explorées. WARN : « no robots.txt » et « no sitemap » (le build produit `sitemap-index.xml`, que l'audit ne reconnaît pas). Poids de la page la plus lourde : `/matieres/`, ~176 Ko.

## Lignes FAIL retenues

- Audit du second passage : aucune.
- Capture 404 : axe `color-contrast` (serious), 2 nœuds ; cible tactile trop petite sur le lien « la page d'accueil » (128×20 px) en desktop et mobile.
- Capture matières : `keyboard.stuck = true` (piège clavier signalé par le rapport).

## Reste à faire

- Relancer `scripts/q.sh … audit` si le besoin est un journal d'audit propre ; le premier FAIL ne reflète pas l'état du site.
- Aucun fichier source modifié, aucun commit.
