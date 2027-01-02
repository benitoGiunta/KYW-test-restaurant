# QA revue 1 : sushi-world-namur / raw-skills

Build : `scripts/q.sh sushi-world-namur-raw-skills-revue1-build` (exit 0, 5 pages, dist/sushi-world-namur/raw-skills/).
Audit : `audit.mjs` sur http://127.0.0.1:4504/sushi-world-namur/raw-skills/ (journal `.logs/sushi-world-namur-raw-skills-revue1-audit.log`).
Journaux : `.logs/sushi-world-namur-raw-skills-revue1-*.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-revue1/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-revue1/sushi-world-namur-item/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-revue1/sushi-world-namur-item/planche.png` |
| 404 (page inexistante, sonde de --crawl) | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-revue1/404/planche.png` |

Planches : 19 images chacune, 1920 x 5280 px. Le script `planche.py` a ignoré `--colonnes 4 --largeur 480` (les valeurs sont lues comme fichiers) ; la mise en page par défaut a été utilisée.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 règles `color-contrast` (1 serious) |
| Contraste à vérifier (axe needs-review) | 21 | 44 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 140 | 152 | 56 |
| LCP mobile (ms) | 1032 | 1024 | 292 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px bureau / mobile | 8 / 6 | 5 / 5 | 1 / 1 |
| FPS scroll bureau (worst frame) | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| FPS scroll mobile (worst frame) | 28 (50 ms) | 29 (67 ms) | 61 (17 ms) |
| Focus clavier : skip-link en premier | non | non | non |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué (stuck) | non | non | non ; arrêt marqué « body: focus left the page » |
| H1 | « Sushis créatifs, rue de la Monnaie » | « La carte, de la pièce au plateau » | « Page introuvable » |

Cibles tactiles < 24 px (accueil mobile) : « Une enseigne familiale » 306x19, « Réserver une table » 192x18, « Instagram » 117x18, « La carte » 79x18, « La maison » 98x18, « Infos et accès » 133x18.

Règle axe en échec sur 404 : `color-contrast` (2 nœuds), détail dans `.shots-sushi-world-namur-raw-skills-revue1/404/report.json`.

Note du rapport : les FPS bureau sont mesurés en headless sur GPU logiciel (plancher, non représentatif) ; les chiffres mobiles sont à 4x de ralentissement CPU, en 4G lente.

## Audit (audit.mjs)

Résultat : 0 FAIL, 15 WARN.

WARN :
- Accueil : 2 tirets em/en dans le texte visible.
- Carte : 3 tirets em/en ; 8 phrases répétées 2x (prix des rolls : Sakura, Budda, Tiger Poulet, Tiger Tempura, Dynamite, Fuji, Ozaka, Tiger saumon grillé).
- La maison : 2 tirets em/en.
- Infos : 9 tirets em/en ; « Rue de la Monnaie 12, 5000 Namur » répétée 2x.
- Site : pas de robots.txt ; pas de sitemap (le build a pourtant écrit sitemap-index.xml dans dist/).

Poids de la page la plus lourde (accueil) : ~548 KB ; HTML 6, JS 1 (gz), CSS 6 (gz), polices 34, images 500.
