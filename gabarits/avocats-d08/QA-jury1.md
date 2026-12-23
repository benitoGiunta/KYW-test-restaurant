# QA jury 1 : gabarits/avocats-d08

Faits mesurés, sans analyse. Serveur local : `dist/` servi sur http://127.0.0.1:4514/gabarits/avocats-d08/ (serveur arrêté après la mesure).

## Build

- Commande : `scripts/q.sh avocats-d08-jury1-build node scripts/build-site.mjs gabarits/avocats-d08`
- Résultat : exit 0, 16 pages construites en 3,08 s, sortie `dist/gabarits/avocats-d08/`, sitemap-index.xml créé.
- Journal : `.logs/avocats-d08-jury1-build.log`

## Captures et planches

Dossiers de captures (`report.json` dans chacun) :

| Page | Dossier | Planche |
|---|---|---|
| Accueil `/gabarits/avocats-d08/` | `/home/user/KYW-test-restaurant/.shots-avocats-d08-jury1/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-d08-jury1/home/planche.png` |
| Matières (`/avocats/`) | `/home/user/KYW-test-restaurant/.shots-avocats-d08-jury1/gabarits-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-d08-jury1/gabarits-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-avocats-d08-jury1/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-d08-jury1/404/planche.png` |

- Le crawl a trouvé 15 pages ; `shoot.mjs` en a capturé 3 (message : « 3 pages shot »).
- Planches : 19 images chacune, 1920 × 5280 px. Les options `--colonnes 4 --largeur 480` ont été lues comme fichiers (« ignoré 4 », « ignoré 480 ») : `planche.py` ne les a pas prises en compte, la largeur par défaut a été utilisée.
- Journal des captures : `.logs/avocats-d08-jury1-shoot.log` ; planches : `.logs/planche-avocats-d08-*.log`.

## Mesures par page (report.json)

| Mesure | Accueil | Matières (/avocats/) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast x2 : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1) |
| Éléments axe « needs review » (contraste) | 58 | 36 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 160 (h1.q__haut) | 320 (h1.q__haut) | 152 (p) |
| LCP mobile (ms) | 1348 (p.reponse) | 1248 (p.reponse) | 292 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) | 0 | 0 | 0 |
| Cibles tactiles petites desktop | 0 | 0 | 1 (« la page d'accueil » 128 × 20) |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| Mouvement en mode réduit | non | non | non |
| FPS scroll desktop / mobile | 56 / 54 | 58 / 51 | 61 / 61 |
| Pire frame desktop (ms) | 33 | 50 | 17 |
| Chargement load desktop / mobile (ms) | 275 / 2022 | 399 / 1842 | 100 / 453 |
| Hauteur page desktop (px) | 12840 | 8359 | 900 (écran) |
| WebGL | absent | absent | absent |
| Pied KYW à l'écran ? | non mesuré dans report.json | non mesuré | non mesuré |

## Clavier

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Arrêts de tabulation relevés | 12 | 12 | 3 |
| Lien d'évitement en premier | non | non | non |
| Focus non visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Lien couvert | « Aller au contenu » | « Aller au contenu » | 0 |

## Survol (hover)

- Accueil : 6 cibles testées ; sans changement au survol : h-03 « 1. Partie civile » ; changement de couleur seul : h-01 « droit pénal », h-04 « +32 81 23 08 13 ».
- Matières : 5 cibles ; sans changement : 0 ; changement de couleur seul : h-02 « +32 81 23 08 13 ».
- 404 : 2 cibles ; sans changement au survol : h-01 « la page d'accueil », h-02 « Réalisé par ».

## Audit (`scripts/q.sh avocats-d08-jury1-audit`)

- Résultat : **0 FAIL, 53 WARN**, 15 pages crawlées, page la plus lourde `/gabarits/avocats-d08/` (~110 Ko ; HTML 7, JS 6 gz, CSS 4 gz, polices 36, images 58).
- Lignes FAIL : aucune.
- WARN « phrase répétée » : 51 lignes, réparties sur les pages matières (`/matieres/*/`, 2 à 3 occurrences par phrase).
- WARN « site » : `no robots.txt`, `no sitemap`.
- Journal : `.logs/avocats-d08-jury1-audit.log`.
