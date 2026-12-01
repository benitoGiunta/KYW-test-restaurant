# QA revue 2 : Les Terrasses du Prince, variante legacy

Faits seulement (aucune analyse de design). Build, captures et audit faits sur `http://127.0.0.1:4503/terrasses-du-prince/legacy/` (serveur local sur `dist/`, arrêté après usage).

Build : `scripts/q.sh terrasses-du-prince-legacy-revue2-build` : exit 0, 6 pages construites.
Audit (`audit.mjs`) : 0 FAIL, 41 WARN (WARN relevés sur `/terrasses-du-prince/legacy/menu-fete-a-emporter/` : polices ttf/otf, 376 KB de fontes ; poids de la page la plus lourde ~1061 KB). Journal : `/home/user/KYW-test-restaurant/.logs/terrasses-du-prince-legacy-revue2-audit.log`.

## Captures

Les captures ne couvrent que trois dossiers, dans `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-legacy-revue2/`. Le dossier `404` est une page inexistante de test (`/__shoot-missing-page-…`), pas la page 404 du site. Le dossier `terrasses-du-prince-item` correspond à `/la-carte/`.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-legacy-revue2/home/planche.png` |
| Page inexistante (test) | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-legacy-revue2/404/planche.png` |
| La carte `/la-carte/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-legacy-revue2/terrasses-du-prince-item/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-legacy-revue2/terrasses-du-prince-item/planche.png` |

Les planches ont été produites sans mise en page demandée : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (lignes « ignoré » dans le journal), d'où une planche par défaut de 1920 × 5280 px, 19 images (d-*.png et m-*.png seulement ; les h-, k- et r- ne sont pas dans la planche).

## Chiffres par page (report.json)

| Mesure | Accueil | Page inexistante (test) | La carte |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations serious | 0 | 1 (color-contrast, 2 nœuds) | 0 |
| Axe, contrastNeedsReview | 4 | 0 | 0 |
| CLS bureau / mobile | 0,001 / 0,001 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 456 (img) / 772 (h1#titre-hero) | 36 (p) / 212 (p) | 416 (h1) / 732 (p.lead) |
| Chargement bureau (ms) | 753 | 19 | 714 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles petites bureau | 6 (téléphones, réseaux à 17 px de haut) | 1 (« la page d'accueil » 128×20) | 4 (mêmes liens que l'accueil) |
| Cibles tactiles petites mobile | 0 | 1 (« la page d'accueil » 128×20) | 0 |
| Éléments cachés (texte réduit / mouvement) | 0 / non | 0 / non | 0 / non |
| Clavier : focus invisible / sans focus visible / lien d'évitement en premier / arrêts / bloqué | 0 / 0 / non / 12 / non | 0 / 0 / non / 3 / non | 0 / 0 / non / 12 / non |
| Survol (captures) | 5 | 5 | 5 |
| FPS défilement bureau / mobile (rendu logiciel headless, mobile ralenti ×4) | 60 / 60 | 60 / 61 | 60 / 60 |
| Titre | « Les Terrasses du Prince, brasserie moderne à Gembloux » | « Page introuvable · KYW » | « La carte, Les Terrasses du Prince » |
| H1 | « Plaisirs raffinés et convivialité » | « Page introuvable » | « La carte » |

Le rapport indique que les FPS de bureau sont tournés sur GPU logiciel headless (plancher, pas une mesure matérielle) et que les chiffres mobiles sont ceux qui comptent.

## Lignes FAIL de l'audit

Aucune (0 FAIL).

## WARN de l'audit

41 WARN au total (fichier journal ci-dessus).
