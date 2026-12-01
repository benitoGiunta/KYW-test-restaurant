# QA revue 1 : brasserie-francois / awwwards (faits)

Build : `pnpm build:site` via `scripts/build-site.mjs`, sortie `dist/brasserie-francois/awwwards/`, exit 0 (5 pages construites).
Serveur : `serve.mjs dist --port 4502`, arrêté après captures.
Captures : `shoot.mjs --crawl --nav` a produit 3 dossiers de pages (home, brasserie-francois-item, 404). Résumé : `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-revue1/summary.json`.
Planches : `planche.py` a été lancé avec `--colonnes 4 --largeur 480` (sortie 1920 px de large, 4 colonnes). Le script a affiché « ignoré 4 / ignoré 480 » (ses options sont lues comme fichiers) ; les planches sont produites malgré cela.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-francois/awwwards/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-revue1/home/planche.png` |
| Carte `/brasserie-francois/awwwards/carte/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-revue1/brasserie-francois-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-revue1/brasserie-francois-item/planche.png` |
| 404 `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-awwwards-revue1/404/planche.png` |

Écart : l'audit a crawlé 4 pages, la capture en a traité 3 ; la quatrième n'a pas de capture dans ce lot.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 (serious 0 ; 36 « needs review ») | 0 (serious 0 ; 8 « needs review ») | 1 `color-contrast` serious (2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0,001 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 152 (`div.split-line`) | 112 (`h2#h-les-choucroutes-decembre-et-janvier`) | 40 (`p`) |
| LCP mobile (ms, élément) | 2184 (`img`) | 1012 (`p.page-tete__note`) | 220 (`p`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Scroll FPS desktop / mobile (worst frame) | 60 (17 ms) / 60 (17 ms) | voir report.json | 60 / 60 |
| Chargement load (desktop / mobile, ms) | 124 / 2133 | 77 / 1842 | 21 / 407 |
| Stabilisation hero (desktop / mobile, ms) | 2426 / 4273 | 2286 / 3880 | 2156 / 2409 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : premier arrêt | « Aller au contenu » | « Aller au contenu » | « la page d'accueil » |
| Mouvement réduit | `glOn` faux, pas de boucle d'idle | idem | idem |

Note : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, non représentatif). Le champ `skipLinkFirst` de `summary.json` vaut `false` sur l'accueil alors que le premier arrêt clavier est « Aller au contenu » ; le champ n'est pas vérifié plus avant.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap » ; l'audit est lancé sur le site servi en local, sans fichiers à la racine de `dist/brasserie-francois/awwwards/`)
- Pages crawlées : 4 ; poids de la page la plus lourde : ~537 KB (images 394 KB, polices 70 KB, JS 61 KB gz, CSS 6 KB gz)

Journal complet : `/home/user/KYW-test-restaurant/.logs/brasserie-francois-awwwards-revue1-audit.log`.
