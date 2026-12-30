# QA revue 3 : la-chine-namur-raw-skills (faits, sans analyse de design)

Build : `sites/la-chine-namur-raw-skills` → `dist/la-chine-namur/raw-skills/` (exit 0, 5 pages construites).
Serveur local : port 4504, arrêté après les captures.
Journaux : `.logs/la-chine-namur-raw-skills-revue3-{build,shoot,audit}.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/la-chine-namur/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-revue3/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-revue3/la-chine-namur-item/` | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-revue3/la-chine-namur-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-la-chine-namur-raw-skills-revue3/404/planche.png` |

Les planches ont été générées (1920 x 5280 px, 19 images chacune). Les options `--colonnes` et `--largeur` ont été affichées comme « ignoré » par `scripts/planche.py` ; la largeur obtenue (4 x 480 px) indique qu'elles ont été prises en compte.

Le crawl a trouvé 4 pages (dont `/maison/` et `/infos/`) ; seuls 3 dossiers de captures ont été produits (accueil, carte, 404).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contraste à vérifier 35) | 0 (serious 0, contraste à vérifier 55) | 1 (color-contrast, serious, 2 nœuds) |
| LCP desktop | 108 ms | 76 ms | 36 ms |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (4x CPU, 4G lent) | 1024 ms | 1056 ms | 232 ms |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 1 | 0 / 0 | 1 / 1 |
| Éléments cachés WebGL (desktop) | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Arrêts clavier (Tab) | 12 | 12 | 3 |

Détails :
- Accueil, cible petite mobile : « 3 dim sum » 83 x 23 px.
- 404, cibles petites : « la page d'accueil » 128 x 20 px (desktop et mobile).
- 404, violation axe `color-contrast` (serious) sur 2 nœuds.

Note du rapport : les FPS desktop tournent en headless sur GPU logiciel (valeur plancher, pas une mesure matérielle).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 9 WARN**. Aucune ligne FAIL.

WARN :
1. `/la-chine-namur/raw-skills/` : 2 tirets em/en dans le texte visible.
2. `/la-chine-namur/raw-skills/` : phrase répétée 2x « 74 Canard laqué à l’orange 18,00 € ».
3. `/la-chine-namur/raw-skills/` : phrase répétée 2x « 75 Canard laqué spécial de Pékin 19,00 € ».
4. `/la-chine-namur/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
5. `/la-chine-namur/raw-skills/carte/` : phrase répétée 2x « 93 Nid croquant garni aux coquilles Saint-Jacques 25,00 € ».
6. `/la-chine-namur/raw-skills/maison/` : 2 tirets em/en dans le texte visible.
7. `/la-chine-namur/raw-skills/infos/` : 16 tirets em/en dans le texte visible.
8. `site` : pas de robots.txt.
9. `site` : pas de sitemap (audit ; le build a pourtant créé `sitemap-index.xml` dans `dist/`).

Aucune modification de fichier source, aucun commit.
