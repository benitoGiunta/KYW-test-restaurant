# QA build : yves-printz-portfolio (passe build, avocat-v1)

Faits uniquement. Build, captures, audit et planches exécutés sur `dist/yves-printz/portfolio/` servi en local (port 4501).

## Build

- `scripts/build-site.mjs sites/yves-printz-portfolio` : exit 0, 38 pages, sitemap-index.xml créé.
- Journal : `.logs/yves-printz-portfolio-build-build.log`.

## Captures

Le premier passage de captures a été interrompu (le serveur local s'est arrêté en cours de crawl, `ERR_CONNECTION_REFUSED`). Il a été relancé avec le serveur détaché ; les chiffres ci-dessous viennent du second passage. Le shoot a produit 3 dossiers (un par gabarit de page) ; l'audit a crawlé 37 pages.

| Page (gabarit) | Dossier de captures | Planche |
|---|---|---|
| Accueil | `.shots-yves-printz-portfolio-build/home/` (39 fichiers, report.json) | `.shots-yves-printz-portfolio-build/home/planche.png` |
| Fiche matière (`/matieres/`) | `.shots-yves-printz-portfolio-build/yves-printz-item/` (37 fichiers) | `.shots-yves-printz-portfolio-build/yves-printz-item/planche.png` |
| 404 | `.shots-yves-printz-portfolio-build/404/` (27 fichiers) | `.shots-yves-printz-portfolio-build/404/planche.png` |

Synthèse : `.shots-yves-printz-portfolio-build/summary.json`. Journaux : `.logs/yves-printz-portfolio-build-shoot.log`, `.logs/yves-printz-portfolio-build-planche-*.log`.

## Chiffres par page (report.json)

| Mesure | Accueil | Fiche matière | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations sérieuses | 0 (12 « needs review » contraste) | 0 | 1 : `color-contrast`, `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| LCP bureau (ms) | 92 | 40 | 28 |
| LCP mobile (ms, throttled) | 984 | 904 | 204 |
| CLS bureau | 0 | 0 | 0 |
| CLS mobile | 0,021 | 0 | 0 |
| Débordement horizontal (bureau / mobile) | non / non | non / non | non / non |
| Cibles trop petites (bureau / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Texte masqué sous mouvement réduit | 0 | 0 | 0 |
| Mouvement idle | non | non | non |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Piège clavier | non | non | non |
| Lien d'évitement en premier (drapeau) | false | false | false |
| Arrêts de tabulation | 12 | 12 | 3 |
| Survol sans changement | 1 | 0 | 2 |
| Survol, changement couleur seul | 2 | 1 | 0 |

Le rapport signale que les FPS bureau sont mesurés sur GPU logiciel (plancher) ; les chiffres mobiles sont ceux à retenir.

## Audit (`scripts/q.sh` / `audit.mjs`)

- Journal : `.logs/yves-printz-portfolio-build-audit.log`.
- Résultat : **0 FAIL, 18 WARN**, 37 pages crawlées.
- WARN, 16 sur des pages : « phrase répétée » (4x à 24x), par exemple « Me Yves Printz, avocat au barreau de Namur » (24x) et « Nous sommes là pour vous accompagner dans vos décisions. » (4x).
- WARN site : « no robots.txt » ; « no sitemap » (le build signale pourtant `sitemap-index.xml` créé dans `dist/`).

## Lignes FAIL

Aucune.
