# QA revue 2 — themis-ambre · awwwards (avocat-v1, passe revue2)

Build : `scripts/q.sh themis-ambre-awwwards-revue2-build` → exit 0, `dist/themis-ambre/awwwards/` (7 pages construites).
Serveur local : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4502` (URL `http://127.0.0.1:4502/themis-ambre/awwwards/`). Le processus n'était déjà plus actif au moment de l'arrêt (`kill` : no such process).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-themis-ambre-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-awwwards-revue2/home/planche.png` |
| Matières (`/matieres/`) | `/home/user/KYW-test-restaurant/.shots-themis-ambre-awwwards-revue2/themis-ambre-item/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-awwwards-revue2/themis-ambre-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-themis-ambre-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-awwwards-revue2/404/planche.png` |

Planches : 1920 × 5280 px, 19 images chacune (4 colonnes de 480 px). Le script `planche.py` affiche des lignes « ignoré » pour `4` et `480` (lecture des options) ; sans effet sur le résultat.

Couverture : `shoot.mjs --crawl` a shooté 3 pages (accueil, matières, 404). L'audit indique 6 pages explorées ; les 3 autres ne figurent pas dans `.shots-…/`.

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe contraste « à vérifier » | 16 | 10 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 80 (p.lead) | 80 | 40 |
| LCP mobile (ms) | 892 (p.lead) | 824 | 204 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop | 0 | 0 | 0 |
| Cibles tactiles petites desktop | 0 | 0 | 1 (« la page d'accueil » 128 × 20) |
| Éléments WebGL masqués | 0 | 0 | 0 |
| H1 | « Au confluent. » | « Matières » | « Page introuvable » |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Mouvement réduit : animation / texte caché | non / 0 | non / 0 | non / 0 |
| FPS défilement desktop / mobile | 60 / 60 | — | — |

Survol (accueil) : 7 cibles testées, réactions relevées (« moves » ou « pixels »).

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 2 WARN**.
- WARN site : « no robots.txt » ; WARN site : « no sitemap ». (Le build a produit un `sitemap-index.xml` dans `sites/themis-ambre-awwwards/dist` ; l'audit ne le détecte pas sous ce nom.)
- Poids de la page la plus lourde : `cabinet/` ≈ 223 Ko ; HTML 4, JS 60 (gz), CSS 5 (gz), polices 55, images 99.

## Lignes FAIL

Aucune.

## Points factuels à traiter (sans analyse de design)

1. 404 : contraste insuffisant du pied de page (`.kyw-footer__note`, `span`), 4,36:1 au lieu de 4,5:1.
2. 404 : une cible tactile de 128 × 20 px (« la page d'accueil »).
3. Audit : robots.txt absent ; sitemap non détecté par l'audit.
4. Crawl : 6 pages explorées, 3 shootées.
