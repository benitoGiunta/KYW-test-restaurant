# QA build — avocat-brion / awwwards (avocat-v1, passe build)

Build : `scripts/build-site.mjs sites/avocat-brion-awwwards` : exit 0, 6 pages construites, sitemap créé.
Serveur : `serve.mjs dist --port 4502`, URL `http://127.0.0.1:4502/avocat-brion/awwwards/`. Serveur arrêté après les captures.
Audit `audit.mjs` : 0 FAIL, 2 WARN (`no robots.txt`, `no sitemap`).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocat-brion/awwwards/` | `.shots-avocat-brion-awwwards-build/home/` | `.shots-avocat-brion-awwwards-build/home/planche.png` |
| Matières `/avocat-brion/awwwards/matieres/` | `.shots-avocat-brion-awwwards-build/avocat-brion-item/` | `.shots-avocat-brion-awwwards-build/avocat-brion-item/planche.png` |
| Sonde 404 (`__shoot-missing-page`, page inexistante volontaire de shoot.mjs) | `.shots-avocat-brion-awwwards-build/404/` | `.shots-avocat-brion-awwwards-build/404/planche.png` |

Crawl : 5 pages trouvées, 3 captures (accueil, matières, sonde 404). Chaque planche : 19 vignettes, 1920 × 5280 px (4 colonnes × 480 px).

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (7 contrastes « à revoir ») | 0 | 1 : `color-contrast` (sérieux), 2 nœuds `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8 = 4,36:1, seuil 4,5:1 |
| LCP bureau (ms) | 240 | 44 | 32 |
| LCP mobile (ms, throttle) | 2152 | 860 | 216 |
| CLS bureau | 0 | 0 | 0 |
| CLS mobile | 0,003 | 0 | 0 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128 × 20) |
| Éléments GL cachés | 0 | 0 | 0 |
| Clavier : piège (`stuck`) | non | **oui** | non |
| Clavier : focus sans contour visible / focus invisible | aucun / aucun | aucun / aucun | aucun / aucun |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : ordre de focus (début) | Aller au contenu, Yvon Brion, Matières, Le cabinet, Rendez-vous, téléphone, Prendre rendez-vous, Appeler, Préparer…, Qui est Me Brion, Prendre rendez-vous, Appeler | Aller au contenu, Yvon Brion, Matières, Le cabinet, Rendez-vous, téléphone, Prendre rendez-vous à ce sujet (×3 consécutifs) | la page d'accueil, Réalisé par, « focus left the page » |
| Animation au repos / mouvement en réduit | non / non | non / non | non / non |

Remarques lues dans les rapports :
- Matières : le focus clavier reste bloqué sur « Prendre rendez-vous à ce sujet », répété trois fois de suite dans l'ordre de tabulation.
- Les FPS de bureau sont ceux d'un GPU logiciel headless (plancher, pas une mesure matérielle). FPS mobiles au défilement : 60, 60 et 61 (pire trame 17 ms sur les trois pages).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2 — `site : no robots.txt`, `site : no sitemap` (le build écrit pourtant `sitemap-index.xml` dans `sites/avocat-brion-awwwards/dist`).

## Outils

- `scripts/planche.py` : les options `--colonnes 4 --largeur 480` sont bien appliquées (1920 px de large), mais le script affiche « ignoré 4 » et « ignoré 480 » car il lit les valeurs d'option comme des images. Sans effet sur la sortie.
