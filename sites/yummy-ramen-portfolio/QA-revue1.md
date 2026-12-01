# QA revue1 : yummy-ramen / portfolio (captures, faits)

Build : `sites/yummy-ramen-portfolio` → `dist/yummy-ramen/portfolio/` (6 pages, exit 0).
Serveur local : `http://127.0.0.1:4501/yummy-ramen/portfolio/` (arrêté après contrôle).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-portfolio-revue1/home/planche.png` |
| yummy-ramen-item (fiche/page carte) | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-portfolio-revue1/yummy-ramen-item/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-portfolio-revue1/yummy-ramen-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-yummy-ramen-portfolio-revue1/404/planche.png` |

Remarques sur la capture :
- `shoot.mjs --crawl --nav` n'a capturé que 3 pages (accueil, yummy-ramen-item, 404). Les routes `/carte/`, `/emporter/`, `/maison/`, `/reservation/` ne sont pas capturées. L'audit en a crawlé 5 (dont `/reservation/`).
- `planche.py` : les options `--colonnes 4 --largeur 480` ne sont pas reconnues (« ignoré 4 », « ignoré 480 » dans le journal) ; les planches ont été produites avec les réglages par défaut, 1920 × 5280 px, 19 images chacune.

## Chiffres par page (summary.json / report.json)

| Indicateur | Accueil | yummy-ramen-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 1 |
| Violations axe (total) | 0 | 0 | 1 (color-contrast x2) |
| Violations axe sérieuses | 0 | 0 | 1 |
| LCP desktop (ms) | 168 | 68 | 24 |
| LCP mobile (ms) | 1140 | 2052 | 204 |
| CLS desktop | 0 | 0.001 | 0 |
| CLS mobile | 0 | 0 | 0 |
| FPS desktop / mobile (défilement) | 60 / 60 | 60 / 60 | 60 / 60 |
| Chargement mobile, load (ms) | 2796 | 2748 | 395 |
| Texte caché réduit | 0 | 0 | 0 |
| Mouvement persistant (reduced motion) | non | non | non |
| Contraste seul porteur d'information | 2 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Pas de changement au survol | 0 | 1 | 2 |
| Focus visible absent | 0 | 0 | 0 |
| Lien d'évitement en premier (summary) | non | non | non |

Clavier : sur l'accueil, la première touche de tabulation est le lien « Aller au contenu », suivi du logo « Yummy Ramen » (détail dans `report.json`, champ `keyboard`).

## Audit (audit.mjs)

- Lignes FAIL : **0**
- Nombre de WARN : **4**
  1. `/yummy-ramen/portfolio/` : phrase répétée 2 fois, « 12:00 à 15:30, 18:00 à 22:30 »
  2. `/yummy-ramen/portfolio/reservation/` : même phrase répétée 2 fois
  3. `site` : pas de robots.txt
  4. `site` : pas de sitemap (le build a pourtant écrit `sitemap-index.xml` dans `sites/yummy-ramen-portfolio/dist`, vérifier son exposition sous `dist/yummy-ramen/portfolio/`)
- Synthèse audit : 5 pages crawlées ; page la plus lourde `/yummy-ramen/portfolio/` (~620 KB).

## Notes de mesure

- Les FPS desktop sont mesurés sur rendu logiciel headless (plancher, pas une mesure matérielle).
- Les mesures mobiles sont faites sous ralentissement CPU x4 et 4G lente.
- Aucune modification de fichier source, aucun commit.
