# QA build : le-mechoui / portfolio

Faits extraits des report.json (aucune analyse de design). Serveur local `dist/` sur `127.0.0.1:4501`, arrêté après la passe.

## Build

- `scripts/build-site.mjs sites/le-mechoui-portfolio` : exit 0, sortie vers `dist/le-mechoui/portfolio/`, 5 pages générées (404, carte, commander, histoire, index).

## Captures et planches

| Page | Dossier de captures | Planche | Fichiers | Échec capture |
|---|---|---|---|---|
| Accueil `/le-mechoui/portfolio/` | `.shots-le-mechoui-portfolio-build/home/` | `.shots-le-mechoui-portfolio-build/home/planche.png` | 40 | non |
| Pages intérieures (carte, histoire, commander) | `.shots-le-mechoui-portfolio-build/le-mechoui-item/` | `.shots-le-mechoui-portfolio-build/le-mechoui-item/planche.png` | 38 | non |
| 404 | `.shots-le-mechoui-portfolio-build/404/` | `.shots-le-mechoui-portfolio-build/404/planche.png` | 28 | non |

Remarques : la capture a regroupé les pages intérieures dans un seul dossier (`le-mechoui-item`, URL de référence `/carte/`). La planche de chaque dossier fait 1920 × 5280 px, 19 images (4 colonnes de 480 px). `planche.py` a lu `--colonnes 4` et `--largeur 480` comme des fichiers (avertissement « ignoré » dans le journal, sans effet sur la planche).

## Chiffres par page

| Donnée | Accueil | Pages intérieures (/carte/) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (nœuds `color-contrast` sérieux) | 1 règle, 4 nœuds (serious) | 0 | 1 règle, 2 nœuds (serious) |
| Contrast needs review (axe) | 26 | 14 | 0 |
| CLS desktop | 0,005 | 0 | 0 |
| CLS mobile | 0,001 | 0 | 0 |
| LCP desktop | 68 ms (span) | 76 ms (h1) | 24 ms (p) |
| LCP mobile (throttled) | 1104 ms (span) | 1076 ms (p.lead) | 216 ms (p) |
| Hauteur page desktop / mobile | 8295 / 8525 px | 3930 / 5092 px | 900 / 844 px |
| Clavier : skip-link en premier focus | non (champ `skipLinkFirst` = false) | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : focus sans indicateur visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Débordement horizontal, éléments cachés | aucun champ dans report.json | idem | idem |

Notes du rapport : les FPS desktop sont mesurés sur rendu logiciel headless (plancher, pas une mesure matérielle réelle). Le 404 perd le focus dans le corps de page (`body: focus left the page`) après le dernier arrêt.

## Audit (`audit.mjs`, http://127.0.0.1:4501/le-mechoui/portfolio/)

- 4 pages explorées, 0 FAIL, 6 WARN.
- WARN ×4 : phrase répétée 2 fois sur `/`, `/carte/`, `/histoire/`, `/commander/` (« Horaires à confirmer Cuisine marocaine 100 % halal Avenue des Combatta… »).
- WARN ×2 : site sans `robots.txt`, site sans `sitemap` (le sitemap est pourtant généré dans `sites/le-mechoui-portfolio/dist` par Astro, à vérifier côté publication).
- Poids de la page la plus lourde : `/le-mechoui/portfolio/`, ~168 Ko.

## Incidents de la passe

- Premier lancement du serveur sans `setsid` : le processus est mort à la fin de l'appel, d'où un premier passage de capture à vide (2 pages en `ERR_CONNECTION_REFUSED`). Relancé détaché, puis capture refaite.
- La capture a dépassé 120 s et a tourné en arrière-plan ; achevée sans erreur.
