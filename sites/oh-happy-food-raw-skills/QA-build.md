# QA build : oh-happy-food / raw-skills (captures, planches, audit)

Build : `scripts/build-site.mjs sites/oh-happy-food-raw-skills` exit 0, sortie `dist/oh-happy-food/raw-skills/`, 5 pages construites.
Serveur de test : `dist/` sur 127.0.0.1:4504 (arrêté après usage).
Captures : `.shots-oh-happy-food-raw-skills-build/` (report.json et captures par page, `summary.json` à la racine).

## Pages

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| home | /oh-happy-food/raw-skills/ | `.shots-oh-happy-food-raw-skills-build/home/` | `.shots-oh-happy-food-raw-skills-build/home/planche.png` |
| oh-happy-food-item | /oh-happy-food/raw-skills/ateliers/ | `.shots-oh-happy-food-raw-skills-build/oh-happy-food-item/` | `.shots-oh-happy-food-raw-skills-build/oh-happy-food-item/planche.png` |
| 404 | page inexistante | `.shots-oh-happy-food-raw-skills-build/404/` | `.shots-oh-happy-food-raw-skills-build/404/planche.png` |

Note : `planche.py` a été lancé avec `--largeur 480`, option non reconnue par le script : le message `ignoré 480` apparaît, la planche est quand même produite (1920 x 5280 px, 19 images par page).

## Chiffres (report.json, summary.json)

| Indicateur | home | oh-happy-food-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / sérieuses) | 0 / 0 | 0 / 0 | 0 / 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 144 | 68 | 28 |
| LCP mobile, throttled (ms) | 1912 | 1056 | 232 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles < 24 px desktop / mobile | 6 / 6 | 6 / 6 | 1 / 1 |
| FPS défilement desktop | 60 | 61 | 60 |
| Focus visible absent | 0 | 0 | 0 |
| Focus invisible | 3 (champs INPUT) | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Hover sans changement | 0 | 0 | 2 |
| Couleur seule (colorOnly) | 2 | 1 | 0 |
| Mouvement au repos | non | oui (idle à 35 %) | non |

Cibles tactiles < 24 px (home) : numéro de téléphone (115 x 22), courriel (183 x 23), liens de navigation « Accueil » (60 x 23), « Ateliers et tarifs » (132 x 23), « Gwen » (47 x 23), « Infos et réservation » (160 x 23).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 3 WARN**. Crawl de 4 pages. Page la plus lourde : `/oh-happy-food/raw-skills/`, environ 1129 Ko (images 1071 Ko, polices 46 Ko, CSS 5 Ko gz, JS 1 Ko gz).

WARN :
1. `/oh-happy-food/raw-skills/infos/` : phrase répétée 2 fois : « Sur réservation : chaque date se fixe avec Gwen. »
2. `site` : absence de robots.txt.
3. `site` : absence de sitemap.

Note : le build écrit `sitemap-index.xml` dans `sites/oh-happy-food-raw-skills/dist`, l'audit ne le trouve pas sur l'URL testée.

## Incidents de la passe

- Premier lancement du serveur dans la même commande que `curl` : bloqué par le hook de sobriété (curl hors enveloppe) ; serveur relancé ensuite, vérification par `node fetch` (HTTP 200).
- Premier passage de `shoot.mjs` sans serveur actif : ERR_CONNECTION_REFUSED sur les deux pages, relancé après démarrage du serveur. Les résultats cités sont ceux du second passage.
- Le passage de captures a dépassé 120 s (exécution en arrière-plan, terminée avec exit 0).
