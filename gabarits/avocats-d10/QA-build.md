# QA build — gabarits/avocats-d10

Build : `scripts/build-site.mjs gabarits/avocats-d10` exit 0, 27 pages, sitemap créé (`gabarits/avocats-d10/dist`). Serveur : `serve.mjs dist --port 4518`, arrêté après contrôle.

## Captures et planches

Crawl (`shoot.mjs --crawl --nav`) : 26 pages découvertes, 3 pages photographiées (`/`, `/matieres/`, page 404). Dossiers : `/home/user/KYW-test-restaurant/.shots-avocats-d10-build/`.

| Page | Dossier | Planche |
|---|---|---|
| `/gabarits/avocats-d10/` | `.shots-avocats-d10-build/home/` | `.shots-avocats-d10-build/home/planche.png` |
| `/gabarits/avocats-d10/matieres/` | `.shots-avocats-d10-build/gabarits-item/` | `.shots-avocats-d10-build/gabarits-item/planche.png` |
| 404 (`__shoot-missing-page`) | `.shots-avocats-d10-build/404/` | `.shots-avocats-d10-build/404/planche.png` |

Planches générées (19 images chacune, 1920 × 5280 px). Les options `--colonnes 4 --largeur 480` ne sont pas lues par `scripts/planche.py` : elles sont traitées comme fichiers et ignorées.

## Chiffres des report.json

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; 2 à revoir contraste) | 0 (serious 0 ; 2 à revoir contraste) | 1 serious : contraste 4,36:1 sur `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0,202 | 0 / 0 |
| LCP desktop / mobile (ms) | 136 / 1008 | 84 / 928 | 44 / 392 |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments cachés (glHidden, hiddenText) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites | 0 | 0 | 1 : « la page d'accueil » 128 × 20 |
| Clavier : focus invisible / sans focus visible / piégé | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol sans changement | — | — | 2 (h-01, h-02) |
| FPS défilement desktop / mobile | 54 / 59 | 60 / 60 | 60 / 60 |
| Mouvement au repos | non | non | non |

Hauteur de page desktop : 10240 px (accueil), 1812 px (matières), 900 px (404).

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 48 (récapitulatif de l'audit ; 48 lignes `WARN` dans `.logs/avocats-d10-build-audit.log`)
- Lignes WARN lisibles dans le journal : `site` sans robots.txt ni sitemap (le sitemap est pourtant créé par le build dans `dist/`) ; tirets cadratins dans le texte visible (memos responsabilite-medicale, assurances, circulation, famille, penal, entreprises) ; méta-description trop courte (responsabilite-medicale 47 car., famille 44, penal 36) ; titres trop longs (circulation 73 car., entreprises 74 car., cible ≤ 70) ; phrases répétées deux fois (responsabilite-medicale, circulation, penal).
- Crawl : 26 pages, page la plus lourde `/gabarits/avocats-d10/avocats/` ~153 Ko.

## Build

- `build_ok` : true
- `fails` : 0
- `erreurs_console` : 0
