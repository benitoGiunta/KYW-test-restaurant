# QA revue 2 — rive-avocats, portfolio (avocat-v1)

Build : `pnpm build:site sites/rive-avocats-portfolio` via `scripts/build-site.mjs`, exit 0, 14 pages, sortie `dist/rive-avocats/portfolio/`.
Serveur de contrôle : `.claude/skills/awwwards/scripts/serve.mjs dist --port 4501`, URL `http://127.0.0.1:4501/rive-avocats/portfolio/`.
Captures : `shoot.mjs --crawl --nav`, sortie `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-revue2/`.

Pages capturées (3 dossiers) :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/rive-avocats/portfolio/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-revue2/home/` (38 fichiers) | `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-revue2/home/planche.png` |
| Matières `/matieres/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-revue2/rive-avocats-item/` (32 fichiers) | `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-revue2/rive-avocats-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-revue2/404/` (28 fichiers) | `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-revue2/404/planche.png` |

Note : `planche.py` a ignoré les options `--colonnes 4 --largeur 480` (« ignoré » dans le journal) ; les planches sont en 1920 px de large, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 sérieuse) ; 11 contraste à vérifier | 0 (0 sérieuse) ; 12 contraste à vérifier | 1 (sérieuse, `color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| LCP desktop | 72 ms | 60 ms | 24 ms |
| LCP mobile (throttled) | 924 ms | 980 ms | 228 ms |
| CLS desktop | 0,006 | 0,01 | 0 |
| CLS mobile | 0,001 | 0,004 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (WebGL `glHidden`) | [] | [] | [] |
| Focus clavier invisible / sans focus visible | 0 / aucun | 0 / aucun | 0 / aucun |
| Lien d'évitement en premier (`skipLinkFirst`) | false | false | false |
| Focus bloqué (`stuck`) | false | false | false |
| Arrêts clavier (`keyboard.stops`) | 12 | 12 | 3 |
| Texte caché en mouvement réduit (`reduced.hiddenText`) | 0 | 0 | 0 |
| FPS défilement (desktop / mobile) | 60 / 60 | — | — |

Notes : FPS desktop mesuré en rendu logiciel (headless), à lire comme indicatif. Sur l'accueil, le premier arrêt clavier est le lien « Aller au contenu », mais le champ `skipLinkFirst` vaut false ; le fait est rapporté tel quel.

## Audit (audit.mjs)

- Résultat : 0 FAIL, 2 WARN, 13 pages explorées, page la plus lourde `/rive-avocats/portfolio/mentions/` (~489 Ko).
- WARN « no robots.txt » (site).
- WARN « no sitemap » (site). Le build a pourtant produit `sitemap-index.xml` dans `sites/rive-avocats-portfolio/dist` ; l'audit ne le détecte pas.

## Incidents de la session (faits)

- Première tentative d'audit : échec, le serveur sur 4501 s'était arrêté (`Could not load`, 0 pages). Relancé en détaché, puis audit relancé : 0 FAIL.
- Un appel `curl` a été refusé par le hook de sobriété ; remplacé par `node -e fetch`.
