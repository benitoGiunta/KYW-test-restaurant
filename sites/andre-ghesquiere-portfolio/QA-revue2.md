# QA revue 2 : andre-ghesquiere / portfolio (avocat-v2)

Build : `dist/andre-ghesquiere/portfolio/` (6 pages, sans erreur). Serveur local port 5435, arrêté après les captures.
Dossier de captures racine : `/home/user/KYW-test-restaurant/.shots-andre-ghesquiere-portfolio-revue2/`

## Pages capturées

| Page | Dossier de captures | Planche | report.json |
|---|---|---|---|
| Accueil `/andre-ghesquiere/portfolio/` | `.shots-andre-ghesquiere-portfolio-revue2/home/` | `.shots-andre-ghesquiere-portfolio-revue2/home/planche.png` | `.shots-andre-ghesquiere-portfolio-revue2/home/report.json` |
| Matières `/matieres/` | `.shots-andre-ghesquiere-portfolio-revue2/andre-ghesquiere-item/` | `.shots-andre-ghesquiere-portfolio-revue2/andre-ghesquiere-item/planche.png` | `.shots-andre-ghesquiere-portfolio-revue2/andre-ghesquiere-item/report.json` |
| 404 du site `/404.html` | `.shots-andre-ghesquiere-portfolio-revue2/404-site/` | `.shots-andre-ghesquiere-portfolio-revue2/404-site/planche.png` | `.shots-andre-ghesquiere-portfolio-revue2/404-site/report.json` |

La 404 `.shots-andre-ghesquiere-portfolio-revue2/404/` est celle de la racine de `dist/` (restaurants) : ignorée.

## Chiffres par page

| Mesure | Accueil | Matières | 404 site |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes gravités) | 0 | 0 | 0 |
| Violations axe serious/critical | 0 | 0 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 132 | 84 | 80 |
| LCP mobile (ms, throttle) | 968 | 960 | 968 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Arrêts clavier (Tab) | 12 | 12 | 12 |

Les violations axe sont à 0 sur les trois pages. Le rapport `a11y` contient aussi une entrée `contrastNeedsReview` (non chiffrée ici). Les FPS bureau sont mesurés en rendu logiciel (plancher, pas une mesure matérielle), selon la note du rapport.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 2
  - `WARN site : no robots.txt`
  - `WARN site : no sitemap`

Journal : `.logs/andre-ghesquiere-portfolio-revue2-audit.log`.

## Contrôle métier (`agents/avocat/v2/controle-metier.sh andre-ghesquiere portfolio`)

- Aucune ligne ALERTE, « à juger » ni « montant sur ».
- Site : 5 pages.
- Liens 200 : `https://avocats.be/aide-juridique`, `https://avocats.be/deontologie`, `https://avocats.be/trouver-une-avocate`.
- Code de déontologie lié sur 1 page.
- Polices tierces : 0.
- 404 du site : `dist/andre-ghesquiere/portfolio/404.html`.

Journal : `.logs/andre-ghesquiere-portfolio-revue2-metier.log`.

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- `/avocats/` (`dist/andre-ghesquiere/portfolio/avocats/index.html`)
- `/contact/` (`dist/andre-ghesquiere/portfolio/contact/index.html`)
- `/mentions/` (`dist/andre-ghesquiere/portfolio/mentions/index.html`)

## Notes d'outillage

- `scripts/planche.py` a lu `--colonnes 4` et `--largeur 480` comme des fichiers (journal : « ignoré 4 », « ignoré 480 »). Les trois planches ont été produites quand même (largeur 1920 px, 4 colonnes). Les options ne semblent pas reconnues sous cette forme.
- Le crawl a visité trois pages (accueil, matières, 404) et non six.
