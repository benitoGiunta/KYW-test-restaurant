# QA build : avocat-brion / portfolio (avocat-v1, passe build)

Build : `scripts/build-site.mjs sites/avocat-brion-portfolio` exit 0, 17 pages, `dist/avocat-brion/portfolio/`.
Serveur : `serve.mjs dist --port 4501`, sert 200 sur `/avocat-brion/portfolio/`.
Audit (`audit.mjs`) : 16 pages explorées, **0 FAIL, 2 WARN** (« no robots.txt », « no sitemap »).

## Pages et captures

| Page | Dossier de captures | Planche | Captures |
|---|---|---|---|
| Accueil `/avocat-brion/portfolio/` | `.shots-avocat-brion-portfolio-build/home/` | `.shots-avocat-brion-portfolio-build/home/planche.png` | 37 PNG |
| Fiche avocat `/avocat-brion/portfolio/avocat/` | `.shots-avocat-brion-portfolio-build/avocat-brion-item/` | `.shots-avocat-brion-portfolio-build/avocat-brion-item/planche.png` | 39 PNG |
| 404 (page inexistante) | `.shots-avocat-brion-portfolio-build/404/` | `.shots-avocat-brion-portfolio-build/404/planche.png` | 27 PNG |

Rapports : `.shots-avocat-brion-portfolio-build/<page>/report.json`.

## Chiffres par page

| Mesure | Accueil | Fiche avocat | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) |
| Axe « contrast needs review » | 16 | 7 | 0 |
| LCP desktop (ms) / élément | 60 / `p.affiche__marque` | 48 / `p.affiche__marque` | 72 / `p` |
| LCP mobile (ms) / élément | 952 / `p.affiche__marque` | 892 / `p.affiche__marque` | 204 / `p` |
| CLS desktop / mobile | 0,013 / 0,021 | 0,001 / 0,020 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128×20) |
| Éléments hors champ (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Chargement desktop / mobile (ms) | 77 / 1990 | 68 / 1967 | 58 / 396 |
| FPS défilement desktop (plancher headless) | 60 | 60 | 60 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : sans changement visuel | 2 (`BRION`, `081/73.68.78`) | 3 (`Droit de la famille (prédilection)`, `BRION`, `081/73.68.78`) | 2 (« la page d'accueil », « Réalisé par ») |
| Survol : couvert / couleur seule | 1 / 1 | 0 / 0 | 0 / 0 |
| Mouvement sous réduction de mouvement | non | non | non |
| Texte caché sous réduction de mouvement (`hiddenText`) | 0 | 0 | 0 |

Notes du rapport : le FPS desktop est mesuré en headless sur GPU logiciel (plancher, pas une mesure réelle).

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2 (`no robots.txt`, `no sitemap`)

## Anomalies de l'outillage (faits)

- `scripts/planche.py` n'accepte pas `--colonnes` ni `--largeur` tels que la commande les passe : `opts` est construit par appariement positionnel, les valeurs `4` et `480` sont prises pour des fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont sorties en 1920×5280 avec 19 images chacune, alors que les dossiers en contiennent 27 à 39.
- Le premier serveur (`serve.mjs`, PID 15398) s'est arrêté avec la commande qui l'avait lancé ; le shoot a alors échoué (`ERR_CONNECTION_REFUSED`). Relancé en détaché (`setsid nohup`), il tient. Le premier passage de capture est donc sans valeur ; seul le second passage est retenu.
- Un autre job (`avocats-heger-portfolio-revue2-shoot`) a tourné en parallèle sur le même port 4501 au même moment.
