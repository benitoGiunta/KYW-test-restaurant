# QA revue2 : paermentier-avocate-portfolio

Build : `dist/paermentier-avocate/portfolio/` (12 pages, sans erreur). Serveur local port 4501, arrêté après usage.
Captures : `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue2/`

## Pages capturées (shoot --crawl --nav)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/paermentier-avocate/portfolio/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue2/home/planche.png` |
| Item `/paermentier-avocate/portfolio/avocats/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue2/paermentier-avocate-item/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue2/paermentier-avocate-item/planche.png` |
| Page 404 (URL absente, contrôle volontaire) | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-paermentier-avocate-portfolio-revue2/404/planche.png` |

Le shoot a couvert 3 gabarits de page ; l'audit a parcouru 11 pages.

## Chiffres par page (report.json)

| Indicateur | Accueil | Avocats | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (dont 0 serious) | 0 (dont 0 serious) | 1 (serious : `color-contrast`, 2 nœuds, `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8 = 4,36:1, seuil 4,5:1) |
| Contrastes à vérifier (axe) | 12 | 5 | 0 |
| CLS bureau | 0,007 | 0 | 0 |
| LCP bureau (ms) | 56 | 52 | 28 |
| CLS mobile | 0,02 | 0,005 | 0 |
| LCP mobile (ms) | 868 | 876 | 212 |
| Débordement horizontal (bureau / mobile) | non / non | non / non | non / non |
| Éléments cachés (offenders bureau) | 0 | 0 | 0 |
| Cibles tactiles trop petites (bureau / mobile) | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS défilement (bureau / mobile) | 60 / 60 | 61 / 60 | 61 / 60 |
| Titre `<title>` | « Christine Paermentier & Aline Comps \| Avocates à Malonne » | « Les avocates \| Christine Paermentier & Aline Comps » | « Page introuvable · KYW » |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / bloqué | aucun / non | aucun / non | « focus left the page » après 2 arrêts |

Notes : le mode réduit mouvement est renseigné (`hiddenText`, `moving`) sans écart signalé. Hover : 5 cas dans chaque rapport. Le FPS bureau est mesuré en rendu logiciel (plancher, pas une mesure réelle).

## Audit (audit.mjs)

Sortie : 0 FAIL, 3 WARN.
- WARN `/paermentier-avocate/portfolio/matieres/reglement-collectif-de-dettes/` : titre de 71 caractères (limite 70).
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

Poids de la page la plus lourde : ~199 Ko (HTML 4, JS 62 Ko gz, CSS 5 Ko gz, polices 117, images 11).
11 pages explorées.

## Anomalies relevées dans le déroulé

- Accueil et Avocats : le premier arrêt clavier est « Aller au contenu », mais le champ `skipLinkFirst` vaut `false` sur les trois pages (incohérence du champ de l'outil, non tranchée ici).
- Page 404 : la violation de contraste vient du pied de page KYW (`.kyw-footer__note`).
- La planche a été générée avec les options `--colonnes 4 --largeur 480` passées en arguments : `planche.py` ne les lit pas et les traite comme des fichiers (lignes « ignoré 4 » et « ignoré 480 » dans les journaux). Les planches contiennent 19 images chacune, sans effet sur les captures.

## Journaux

`/home/user/KYW-test-restaurant/.logs/paermentier-avocate-portfolio-revue2-*.log`
