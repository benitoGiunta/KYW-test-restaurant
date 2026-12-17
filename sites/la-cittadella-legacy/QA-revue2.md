# QA revue 2 : la-cittadella-legacy (faits, sans analyse de design)

Build : `sites/la-cittadella-legacy` -> `dist/la-cittadella/legacy/` (8 pages construites, sans erreur).
Serveur de test : `http://127.0.0.1:4513/la-cittadella/legacy/` (le port 4503 était déjà occupé, le serveur a été lancé sur 4513, arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/la-cittadella/legacy/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue2/home/planche.png` |
| La carte `/la-cittadella/legacy/la-carte/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue2/la-cittadella-item/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue2/la-cittadella-item/planche.png` |
| 404 `/__shoot-missing-page-*` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-legacy-revue2/404/planche.png` |

Remarque : `shoot.mjs --crawl` a annoncé 3 pages capturées (dossiers ci-dessus), `audit.mjs` a crawlé 7 pages. Les pages `contact`, `livraison`, `reserver`, `commander-a-l-avance`, `offres-speciales` n'ont pas de dossier de captures.

Remarque sur `scripts/planche.py` : les options `--colonnes 4 --largeur 480` sont lues comme des images (« ignoré 4 », « ignoré 480 » dans le journal). La planche produite fait 1920 px de large (4 x 480), 19 vignettes chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | La carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations | 0 | 0 | 1 règle `color-contrast` (2 nœuds, `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8 : 4,36:1, seuil 4,5:1) |
| LCP desktop (ms) | 308 (img) | 268 (h1) | 52 (p) |
| LCP mobile (ms, throttled) | 768 (img) | 608 (p.lead) | 244 (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px desktop / mobile | 1 / 7 | 0 / 1 | 1 / 1 |
| Focus clavier sans indicateur visible | `Pizzas`, `Pâtes` | aucun | aucun |
| Focus invisible | aucun | aucun | aucun |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 | 2 | 2 |
| Mouvement en réduit (`reduced.moving`) | non | non | non |
| Texte masqué en réduit | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 61 / 60 |

Détails utiles :
- Accueil : H1 « Toute la saveur des pizzas à Namur ». Cibles desktop courte : « Shixart1985 59x17 ». Cibles mobiles courtes : « La Cittadella : accueil 141x22 », « Pizzas 64x23 », « Pâtes 56x23 », « Les classiques maison 223x23 », « Salades 77x23 », « Desserts 88x23 », « Shixart1985 59x17 ».
- La carte : H1 « La carte ». Cible mobile courte : « La Cittadella : accueil 141x22 ».
- 404 : H1 « Page introuvable ». Cible courte : « la page d'accueil 128x20 ».- Hauteurs de page (desktop / mobile) : accueil 5399 / 6431 px, la carte 9526 / 12165 px, 404 900 / 844 px.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 44 WARN**.
- Page la plus lourde : `/la-cittadella/legacy/`, environ 632 KB (HTML 5, JS 1 gz, CSS 6 gz, polices 376 KB, images 244).
- WARN vus dans la sortie (les 20 dernières lignes seulement) : polices TTF/OTF livrées au lieu de WOFF2 (4 fichiers) sur `contact`, `reserver`, `commander-a-l-avance` ; « fonts 376 KB (fewer weights, variable font, subset) » sur `offres-speciales`, `contact`, `reserver`, `commander-a-l-avance`. Les 44 WARN complets sont dans `.logs/la-cittadella-legacy-revue2-audit.log` (non relus en entier).
