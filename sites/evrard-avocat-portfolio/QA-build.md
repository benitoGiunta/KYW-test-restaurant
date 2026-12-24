# QA build : evrard-avocat / portfolio (avocat-v1)

Build : `scripts/build-site.mjs sites/evrard-avocat-portfolio` exit 0, 18 pages, `dist/evrard-avocat/portfolio/`.
Serveur local : port 4501 (arrêté après les captures).

## Captures et planches

Dossiers : `/home/user/KYW-test-restaurant/.shots-evrard-avocat-portfolio-build/`

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/evrard-avocat/portfolio/` | `.shots-evrard-avocat-portfolio-build/home/` (42 fichiers) | `.shots-evrard-avocat-portfolio-build/home/planche.png` |
| Matières `/evrard-avocat/portfolio/matieres/` | `.shots-evrard-avocat-portfolio-build/evrard-avocat-item/` (40 fichiers) | `.shots-evrard-avocat-portfolio-build/evrard-avocat-item/planche.png` |
| 404 | `.shots-evrard-avocat-portfolio-build/404/` (28 fichiers) | `.shots-evrard-avocat-portfolio-build/404/planche.png` |

Le crawl (`audit.mjs`) indique 17 pages explorées, mais `shoot.mjs --crawl --nav` n'a produit des captures que pour ces 3 pages. Les autres pages du site (victimes, rendez-vous, honoraires, mentions, messages) n'ont pas de dossier de captures dans ce run.

Les planches ont été produites avec `--colonnes 4 --largeur 480` (1920 px de large). `scripts/planche.py` affiche « ignoré 4 » et « ignoré 480 » : son analyse des options ne filtre pas les valeurs, sans effet sur le résultat.

## Chiffres des report.json

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe, « needs review » (contraste) | 46 | 19 | 0 |
| Bureau : LCP (ms) / élément | 64 / span | 68 / span | 32 / p |
| Bureau : CLS | 0 | 0 | 0 |
| Mobile : LCP (ms) / élément | 1100 / span | 1080 / p.muted | 248 / p |
| Mobile : CLS | 0 | 0 | 0 |
| Débordement horizontal (bureau / mobile) | non / non | non / non | non / non |
| Éléments hors écran / cachés (bureau) | 0 / [] | 0 / [] | 0 / [] |
| Cibles tactiles trop petites (bureau / mobile) | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS défilement mobile | 60 | 60 | 60 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus qui quitte la page | non | non | oui (« body: focus left the page ») |

Le rapport précise que les FPS bureau tournent en headless (plancher, non mesure matérielle) et que la colonne mobile est celle à retenir pour les vitaux.

Survol : l'audit affiche `noHoverChange: 2` pour une page (non identifiée dans cette sortie coupée) ; le détail par page est dans `hover.targets` de chaque report.json.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 4
  - `/evrard-avocat/portfolio/` : phrase répétée 9 fois : « Ouvrir la page de cette situation »
  - `/evrard-avocat/portfolio/` : phrase répétée 2 fois : « Le cabinet vous accompagne à travers les étapes de l’indemnisation, po… »
  - site : pas de `robots.txt`
  - site : pas de `sitemap`
- Page la plus lourde : `/evrard-avocat/portfolio/victimes/`, environ 258 Ko (HTML 4, JS 5 gz, CSS 5 gz, polices 113, images 131).

## Journaux

`.logs/evrard-avocat-portfolio-build-build.log`, `-shoot.log`, `-audit.log`, `-planche-home.log`, `-planche-evrard-avocat-item.log`, `-planche-404.log`.
