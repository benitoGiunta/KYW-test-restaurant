# QA build : casa-mia-vedrin-portfolio (passe build, phase test)

Build : `scripts/build-site.mjs sites/casa-mia-vedrin-portfolio` : exit 0, 7 pages, sitemap créé. Journal : `.logs/casa-mia-vedrin-portfolio-build-build.log`.
Serveur local : `dist/` sur http://127.0.0.1:4501/casa-mia-vedrin/portfolio/ (arrêté après les captures).

## Captures et planches

| Dossier de captures | Planche | Contenu |
|---|---|---|
| `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-build/home/planche.png` | accueil, 40 fichiers |
| `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-build/casa-mia-vedrin-item/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-build/casa-mia-vedrin-item/planche.png` | page carte (`/carte/`), 38 fichiers |
| `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-build/404/planche.png` | page 404, 28 fichiers |

Le rapport d'audit `summary.json` est dans `/home/user/KYW-test-restaurant/.shots-casa-mia-vedrin-portfolio-build/summary.json`.
Note : le shoot a produit 3 dossiers (home, casa-mia-vedrin-item, 404) alors que l'audit a crawlé 6 pages (`/carte/`, `/histoire/`, `/sur-place/`, `/traiteur/`, `/reservation/`, `/`). Les pages histoire, sur-place, traiteur et reservation n'ont pas de dossier de captures.

## Chiffres par dossier (report.json)

| Dossier | Erreurs console | Requêtes en échec | Axe (violations / sérieuses) | Contraste à vérifier | LCP bureau (ms) | CLS bureau | LCP mobile (ms) | CLS mobile | Débordement bureau / mobile | Cibles petites bureau / mobile | Texte caché réduit | Mouvement réduit | Ordre clavier (arrêts) | Fichiers |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 / 0 | 27 | 144 | 0,021 | 2112 | 0,006 | non / non | 0 / 0 | 0 | non | 12 | 39 |
| casa-mia-vedrin-item | 0 | 0 | 0 / 0 | 17 | 156 | 0,007 | 1224 | 0,003 | non / non | 0 / 0 | 0 | non | 12 | 37 |
| 404 | 0 | 0 | 1 / 1 | 0 | 44 | 0 | 252 | 0 | non / non | 1 / 1 | 0 | non 12 | 27 |

Détail des violations (page 404) : `color-contrast` (sérieux), 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, ratio 4,36:1 (seuil 4,5:1). Cible petite : 1 élément sur bureau et mobile (non détaillé ici).

FPS (audit, summary.json) : bureau 56 à 61, mobile 60. Les FPS bureau tournent en headless sur GPU logiciel.
Mobile : LCP et CLS mesurés en 4x de ralentissement CPU, slow 4G.
Clavier : sur l'accueil, la séquence de tabulation commence par le lien « Aller au contenu » (12 arrêts, aucun focus invisible signalé). Le champ `skipLinkFirst` vaut false dans les trois rapports.

## Audit (audit.mjs)

- **0 FAIL**, **10 WARN**.
- 8 WARN « sentence repeated 2x » : répétition de la phrase « Horaires du jour Service du soir du mercredi au dimanche Rue de la Sit… » (accueil, carte, histoire, sur-place, traiteur, reservation) et « 12:00 à 13:30, 18:00 à 22:00 » (accueil, reservation).
- 2 WARN site : pas de `robots.txt`, pas de `sitemap` (le build a pourtant créé `sitemap-index.xml` dans `sites/casa-mia-vedrin-portfolio/dist`; l'audit ne le détecte pas à la racine testée).
- Poids de la page la plus lourde : ~675 Ko (accueil) ; HTML 7, JS 74 (gz), CSS 7 (gz), polices 69, images 517.

## Outil

- `scripts/planche.py` : les options `--colonnes` et `--largeur` sont aussi lues comme fichiers images, d'où des lignes `ignoré 4` / `ignoré 480` dans la sortie. Les planches sont produites malgré tout (1920 px de large, 4 colonnes de 480 px).
