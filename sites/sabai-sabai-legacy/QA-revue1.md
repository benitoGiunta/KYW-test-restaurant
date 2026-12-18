# QA revue 1 : sabai-sabai legacy (faits, sans analyse de design)

Build : `sites/sabai-sabai-legacy` → `dist/sabai-sabai/legacy/` (exit 0, 3 pages).
Serveur local : `http://127.0.0.1:4503/sabai-sabai/legacy/` (arrêté après les captures).

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/sabai-sabai/legacy/` | `.shots-sabai-sabai-legacy-revue1/home/` | `.shots-sabai-sabai-legacy-revue1/home/planche.png` |
| Carte `/sabai-sabai/legacy/carte/` | `.shots-sabai-sabai-legacy-revue1/sabai-sabai-item/` | `.shots-sabai-sabai-legacy-revue1/sabai-sabai-item/planche.png` |
| 404 (page manquante, capturée par shoot) | `.shots-sabai-sabai-legacy-revue1/404/` | `.shots-sabai-sabai-legacy-revue1/404/planche.png` |

Rapport brut de chaque page : `report.json` dans son dossier. Résumé global : `.shots-sabai-sabai-legacy-revue1/summary.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`, 2 nœuds) |
| CLS desktop / mobile | 0,059 / 0,113 | 0,015 / 0,003 | 0 / 0 |
| LCP desktop / mobile (ms) | 376 / 1268 | 356 / 776 | 28 / 216 |
| LCP element desktop / mobile | img / img | span.dish-desc / p.lead | p / p |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 8 / 0 | 8 / 0 | 1 / 1 |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation / lien d'évitement en premier | 12 / non | 12 / non | 3 / non |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol : cibles / sans changement / couleur seule | 4 / 0 / 4 | 5 / 0 / 5 | 2 / 2 / 0 |
| Mouvement réduit : texte caché / animations | 0 / non | 0 / non | 0 / non |
| FPS scroll desktop / mobile (headless, plancher) | 61 / 61 | 61 / 61 | 61 / 61 |
| Temps de chargement (load, ms) desktop | 685 | 669 | 21 |

Note du rapport : les FPS desktop sont mesurés sur GPU logiciel headless (plancher, pas une mesure matérielle).

## Audit (`audit.mjs`)

- FAIL : **0**
- WARN : **15**, dont :
  - `/sabai-sabai/legacy/` : phrase répétée 7 fois « 12 h 00 à 22 h 30 »
  - site : pas de `robots.txt`, pas de `sitemap`
  - polices TTF/OTF livrées (5 fichiers sur `/sabai-sabai/legacy/` et 5 sur `/sabai-sabai/legacy/carte/`, « use woff2 »)
  - polices : 455 Ko (« fewer weights, variable font, subset »), sur les deux pages
- Poids de la page la plus lourde (`/sabai-sabai/legacy/`) : ~1365 Ko (html 6, JS 1 gz, CSS 5 gz, polices 455, images 898)

## Journaux

- Build : `.logs/sabai-sabai-legacy-revue1-build.log`
- Captures : `.logs/sabai-sabai-legacy-revue1-shoot.log`
- Audit : `.logs/sabai-sabai-legacy-revue1-audit.log`
- Planches : `.logs/sabai-sabai-legacy-revue1-planche-*.log`
