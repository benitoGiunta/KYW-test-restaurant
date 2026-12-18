# QA build : le-darville / legacy

Build : `scripts/q.sh le-darville-legacy-build-build node scripts/build-site.mjs sites/le-darville-legacy` : exit 0, 9 pages, sortie `dist/le-darville/legacy/`.
Serveur : `serve.mjs dist --port 4503`, arrêté après les captures.
Crawl : 8 pages découvertes (audit). Captures : 3 dossiers seulement (`home`, `le-darville-item`, `404`), le crawl n'ayant pas produit de dossier par page.

## Captures et planches

| Page | Dossier | Planche |
|---|---|---|
| home (`/le-darville/legacy/`) | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-build/home/planche.png` |
| item (`/le-darville/legacy/menus-et-carte/`) | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-build/le-darville-item/` | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-build/le-darville-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-le-darville-legacy-build/404/planche.png` |

Remarque : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré ») et a utilisé ses valeurs par défaut : planches de 1920 px de large, 19 vignettes chacune.

## Chiffres par page

| Mesure | home | item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 sérieuse) | 0 (0 sérieuse) | 1 (`color-contrast`, sérieuse, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop | 372 ms (img) | 412 ms (h1) | 28 ms (p) |
| CLS desktop | 0,002 | 0,003 | 0 |
| LCP mobile | 1088 ms (img) | 668 ms (span.desc) | 216 ms (p) |
| CLS mobile | 0,001 | 0,016 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles < 24 px desktop | 8 | 8 | 1 |
| Cibles tactiles < 24 px mobile | 0 | 0 | 1 |
| Clavier : focus invisible / sans focus visible / piège | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : lien d'évitement en premier | oui | oui | non |
| Mouvement réduit : texte masqué / animation | 0 / non | 0 / non | 0 / non |
| Survol : cibles sans changement visible | « Tendance de saison », « Le D’Arville » (react none) et autres, liste complète dans le report.json (`.hover.noHoverChange`) | idem, dont « Le D’Arville » (react none) | 2 (« la page d'accueil », « Réalisé par ») |
| FPS défilement desktop | 60 (pire trame 17 ms) | 60 (17 ms) | 60 (17 ms) |
| WebGL | non | non | non |

Cibles tactiles < 24 px sur desktop (home et item) : « 081 46 23 65 » (281×22), « info@ledarville.be » (281×22), « Menus et carte » (97×22), « Noël, Nouvel An » (100×22), « Photos » (46×22), « Séminaires » (72×22), « Nos chambres » (92×22), « Chèque cadeau » (102×22).

Clavier (home) : 12 arrêts de tabulation, du lien « Aller au contenu » au bouton « Voir la carte » ; aucun piège.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 83. Dominants : polices `ttf/otf` livrées au lieu de `woff2` (4 fichiers par page, dont `xn7_YHE41ni1AdIRqAuZuw1Bx9mbZk…` et `6xKhdSpbNNCT-vWI.ttf`) ; police variable de 376 Ko en sous-ensemble (fewer weights) sur chaque page.
- Page la plus lourde : `/le-darville/legacy/photos/` (~3170 Ko, dont 2786 Ko d'images).

## Non traité

Pas d'analyse de design. Aucun fichier source modifié, aucun commit.
