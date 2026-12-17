# QA revue 2 : zorba-jambes-legacy (faits)

Build : `dist/zorba-jambes/legacy/`, 8 pages (journal `.logs/zorba-jambes-legacy-revue2-build.log`, exit 0).
Serveur local : `dist/` sur http://127.0.0.1:4503/ (arrêté après les captures).
Crawl : 7 pages trouvées ; captures faites pour 3 dossiers (accueil, carte, 404).

## Captures et planches

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /zorba-jambes/legacy/ | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue2/home/planche.png` |
| Carte | /zorba-jambes/legacy/carte/ | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue2/zorba-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue2/zorba-jambes-item/planche.png` |
| 404 | /__shoot-missing-page-… | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-zorba-jambes-legacy-revue2/404/planche.png` |

Chaque planche : 19 images (d-*, m-*), 3 colonnes de 640 px (1920 x 8526 px). Les options `--colonnes 4 --largeur 480` ne sont pas prises en compte par `scripts/planche.py` (voir plus bas).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 (0) | 0 (0) | 1 `color-contrast` (1) |
| Contraste à vérifier (axe) | 7 | 0 | 0 |
| LCP desktop (ms, élément) | 448 (img) | 364 (img) | 36 (p) |
| CLS desktop | 0,048 | 0,004 | 0 |
| LCP mobile (ms, élément) | 900 (img) | 696 (p.lead) | 212 (p) |
| CLS mobile | 0,002 | 0,004 | 0 |
| Débordement horizontal | non (desktop et mobile) | non | non |
| Éléments débordants (desktop / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites (desktop / mobile) | 1 / 1 (« Aller au contenu » 1x1) | 1 / 1 | 1 / 1 |
| Texte masqué (reduced motion) | 0 | 0 | 0 |
| Mouvement en reduced motion | non | non | non |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus non visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : piège | non | non | non |
| Survol : cibles testées | 8 | 6 (colorOnly) | 2 |
| Survol : sans changement | 1 (« Accueil ») | 0 | 2 |
| Survol : changement couleur seul | 7 | 6 | 0 |
| FPS desktop / mobile (headless) | 59 / 61 | 60 / 61 | 60 / 61 |

Notes : FPS desktop mesuré sur GPU logiciel (plancher, non représentatif). Les LCP et CLS mobiles sont les chiffres retenus par le script.

## Audit (`audit.mjs`)

- Journal : `.logs/zorba-jambes-legacy-revue2-audit.log`
- Résultat : **0 FAIL, 38 WARN**
- Poids de la page la plus lourde (accueil) : ~788 KB ; HTML 4, JS 1 (gz), CSS 5 (gz), polices 298, images 479.

## Détail utile

- 404 : la violation `color-contrast` (serious) est la seule violation axe relevée sur les trois dossiers.
- Accueil : le survol de « Accueil » (nav) ne change rien ; les autres cibles changent seulement la couleur.

## Problèmes d'outillage constatés (non corrigés)

- `scripts/planche.py` lit `--colonnes` et `--largeur` par `zip(argv)` mais inclut les valeurs (« 4 », « 480 ») dans la liste des fichiers : elles sont ignorées avec le message « ignoré ». Les planches ont été faites avec les valeurs par défaut (3 colonnes, 640 px).
- `shoot.mjs --crawl` annonce 7 pages mais n'en capture que 3 (accueil, carte, 404).
- Le serveur lancé en arrière-plan dans un appel Bash s'arrête à la fin de l'appel ; il a fallu le relancer avec `setsid nohup`.
