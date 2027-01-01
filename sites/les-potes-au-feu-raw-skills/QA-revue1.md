# QA revue 1 : les-potes-au-feu-raw-skills

Faits seulement (captures, mesures, audit). Serveur local `dist/` sur le port 4504, chemin de base `/les-potes-au-feu/raw-skills/`. Build : `dist/les-potes-au-feu/raw-skills/`, sans erreur.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue1/home/` (40 fichiers, rapport `report.json`) | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue1/home/planche.png` |
| Carte | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue1/les-potes-au-feu-item/` (40 fichiers, rapport `report.json`) | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue1/les-potes-au-feu-item/planche.png` |
| Page 404 (atteinte par le crawl) | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue1/404/` (28 fichiers, rapport `report.json`) | `/home/user/KYW-test-restaurant/.shots-les-potes-au-feu-raw-skills-revue1/404/planche.png` |

Les planches ont été produites (1920 x 5280 px, 19 images chacune). Les options `--colonnes` et `--largeur` de `scripts/planche.py` n'ont pas été prises en compte : le script les a lues comme des fichiers (« ignoré 4 », « ignoré 480 »), la mise en page est donc celle par défaut.

## Mesures par page

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe sérieuses | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Points axe « à vérifier » (contraste) | 25 | 21 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 1292 (élément : `h1#titre-accueil`) | 60 (élément : `h1#titre-carte`) | 36 |
| LCP mobile (ms, 4G lente, CPU x4) | 2076 (élément : `img`) | 1000 (élément : `h1#titre-carte`) | 228 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) | 0 | 0 | 0 |
| Éléments cachés (glHidden, bureau) | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Petites cibles (bureau) | « voir les formules » 111 x 23 | aucune | « la page d'accueil » 128 x 20 |
| Animation au repos | oui (au sommet) | non | non |
| FPS défilement bureau / mobile | 61 / 61 | 61 / 61 | 60 / 60 |

Remarques de mesure fournies par l'outil : FPS bureau en rendu logiciel headless (plancher, non représentatif) ; LCP et défilement mobile sont les chiffres qui comptent.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN**. Pages crawlées : 4 (dont la 404). Page la plus lourde : `/les-potes-au-feu/raw-skills/`, environ 442 Ko (5 HTML, 1 JS gz, 6 CSS gz, 52 polices, 378 images).

Lignes WARN :
- `/les-potes-au-feu/raw-skills/` : 2 tirets em/en dans le texte visible
- `/les-potes-au-feu/raw-skills/carte/` : 2 tirets em/en dans le texte visible
- `/les-potes-au-feu/raw-skills/les-potes/` : 2 tirets em/en dans le texte visible
- `/les-potes-au-feu/raw-skills/infos/` : 12 tirets em/en dans le texte visible
- site : pas de `robots.txt`
- site : pas de sitemap

Nombre de WARN : 6 (dont 4 sur les tirets em/en, 2 sur le site).

## Dossiers de captures

Les captures de la 404 et de l'accueil contiennent aussi des captures de transition (`d-90-*`), de retour arrière (`d-92-back`) et de focus clavier (`k-01` à `k-04`).
