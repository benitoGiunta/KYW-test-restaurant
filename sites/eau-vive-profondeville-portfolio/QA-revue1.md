# QA revue 1 : eau-vive-profondeville / portfolio

Faits extraits des `report.json` (captures) et de l'audit. Aucune analyse de design. Serveur local `dist/` sur port 4501, arrêté après usage.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/eau-vive-profondeville/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-revue1/home/planche.png` |
| Carte/menu (`.../menu/`, dossier `eau-vive-profondeville-item`) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-revue1/eau-vive-profondeville-item/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-revue1/eau-vive-profondeville-item/planche.png` |
| Page inexistante (404, `__shoot-missing-page-...`) | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-eau-vive-profondeville-portfolio-revue1/404/planche.png` |

Remarque : `shoot.mjs --crawl --nav` a capturé 3 pages. `audit.mjs` a crawlé 6 pages (dont `/eau-vive-profondeville/portfolio/reservation/`, cité dans les WARN, non capturée ; liste complète non extraite).

## Mesures par page (report.json)

| Mesure | Accueil | Menu | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrast à revoir 20) | 0 (serious 0, contrast à revoir 5) | 1 (`color-contrast`, serious, 2 nœuds) |
| LCP desktop / mobile (ms) | 80 / 1272 | 52 / 1116 | 28 / 212 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments GL cachés | 0 | 0 | 0 |
| FPS scroll desktop (headless) | 60 | 60 | 61 |
| Hauteur page desktop / mobile (px) | 7713 / 7544 | 4445 / 4113 | 900 / 844 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : nombre d'arrêts Tab | 12 | 12 | 3 |
| Clavier : `skipLinkFirst` / `stuck` | false / false | false / false | false / false |
| Survol : cibles testées | 7 | 7 | 2 |
| Mouvement réduit : texte caché / animation | 0 / false | 0 / false | 0 / false |

Notes du rapport : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure réelle) ; le mobile tourne à 4x de ralentissement CPU en 4G lente.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 7 WARN**.
- WARN (contenu répété) :
  1. `/eau-vive-profondeville/portfolio/` : « du jeudi au lundi, 19:00 à 21:00 » (2x)
  2. `/eau-vive-profondeville/portfolio/` : « jeudi, vendredi, dimanche et lundi, 12:00 à 14:00 » (2x)
  3. `/eau-vive-profondeville/portfolio/` : « Fermeture annuelle de fin août à début septembre. » (2x)
  4. `/eau-vive-profondeville/portfolio/reservation/` : « 12:00 à 14:00, 19:00 à 21:00 » (4x)
  5. `/eau-vive-profondeville/portfolio/reservation/` : « Fermeture annuelle de fin août à début septembre. » (2x)
  6. site : pas de `robots.txt`
  7. site : pas de `sitemap`
- Poids de la page la plus lourde : `/eau-vive-profondeville/portfolio/`, ~1348 Ko (HTML 5, JS 6 gz, CSS 6 gz, polices 109, images 1221).

## Journaux

- Build : `.logs/eau-vive-profondeville-portfolio-revue1-build.log` (exit 0, 7 pages).
- Captures : `.logs/eau-vive-profondeville-portfolio-revue1-shoot.log`.
- Audit : `.logs/eau-vive-profondeville-portfolio-revue1-audit.log`.
- Planches : `.logs/eau-vive-profondeville-portfolio-revue1-planche-*.log` (les arguments `--colonnes 4 --largeur 480` ont été acceptés ; les messages « ignoré 4 / ignoré 480 » sont des avertissements sans effet).
