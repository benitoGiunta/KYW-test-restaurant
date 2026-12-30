# QA revue 1 — novobel / raw-skills (faits)

Build : `scripts/q.sh novobel-raw-skills-revue1-build` — exit 0, 6 pages, dist/novobel/raw-skills/.
Serveur local : port 4504 (arrêté après les captures).
Journaux : `.logs/novobel-raw-skills-revue1-{build,shoot,audit,planche-*}.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/novobel/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-novobel-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-novobel-raw-skills-revue1/home/planche.png` |
| Métier `/metier/` (dossier `novobel-item`) | `/home/user/KYW-test-restaurant/.shots-novobel-raw-skills-revue1/novobel-item/` | `/home/user/KYW-test-restaurant/.shots-novobel-raw-skills-revue1/novobel-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-novobel-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-novobel-raw-skills-revue1/404/planche.png` |

Le shoot a été fait avec `--crawl --nav` : 3 dossiers seulement (accueil, métier, 404). Les pages projets, maison et contact ne sont pas dans ce dossier de captures (elles sont dans l'audit, voir plus bas).
Les planches ont été produites avec `scripts/planche.py` ; l'option `--colonnes 4 --largeur 480` n'a pas été reconnue (message « ignoré 4 / 480 » dans les journaux), la planche sort en 1920 px de large, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | Métier | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 (voir journal) | 0 / 0 |
| LCP bureau (ms) | 104 (img) | 96 (img) | 40 (p) |
| LCP mobile (ms) | 916 (img) | 892 (img) | 252 (p) |
| Débordement bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (texte masqué, mode réduit) | 0 | 0 | 0 |
| Focus clavier invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Piège clavier (stuck) | non | non | non |
| Lien d'évitement en premier | non | non | non |

Détail axe 404 : `.kyw-footer__note` et `span` en `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
Détail clavier 404 : le focus quitte la page après « Réalisé par » (« body: focus left the page »).
Mouvement en mode réduit : non détecté sur les trois pages.

## Audit (audit.mjs, 5 pages crawlées)

Ligne de synthèse : **0 FAIL, 7 WARN**.

WARN :
- `/novobel/raw-skills/` : missing twitter:card
- `/novobel/raw-skills/metier/` : missing twitter:card
- `/novobel/raw-skills/projets/` : missing twitter:card
- `/novobel/raw-skills/maison/` : missing twitter:card
- `/novobel/raw-skills/contact/` : missing twitter:card
- site : no robots.txt
- site : no sitemap

Poids le plus lourd : `/novobel/raw-skills/metier/`, ~563 Ko (513 Ko d'images).
