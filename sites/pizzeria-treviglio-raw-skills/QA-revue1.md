# QA revue 1 : pizzeria-treviglio, variante raw-skills

Faits seulement. Build : OK (exit 0, 5 pages). Serveur statique sur le port 4504, arrêté après les captures.
Captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-treviglio-raw-skills-revue1/` (crawl + navigation).
Journaux : `.logs/pizzeria-treviglio-raw-skills-revue1-{build,shoot,audit}.log`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizzeria-treviglio/raw-skills/` | `.shots-pizzeria-treviglio-raw-skills-revue1/home/` | `.shots-pizzeria-treviglio-raw-skills-revue1/home/planche.png` |
| Carte `/carte/` | `.shots-pizzeria-treviglio-raw-skills-revue1/pizzeria-treviglio-item/` | `.shots-pizzeria-treviglio-raw-skills-revue1/pizzeria-treviglio-item/planche.png` |
| 404 (URL de test inexistante) | `.shots-pizzeria-treviglio-raw-skills-revue1/404/` | `.shots-pizzeria-treviglio-raw-skills-revue1/404/planche.png` |

Les planches ont été générées sans les options `--colonnes 4 --largeur 480` : `scripts/planche.py` ne lit pas ces options, chaque planche fait 1920 x 5280 px, 19 vignettes.
Chaque dossier contient 40 fichiers (28 pour la 404), dont `report.json`.

## Chiffres par page (summary.json et report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 88 | 60 | 44 |
| LCP mobile (ms, throttlé) | 920 | 888 | 228 |
| FPS scroll desktop / mobile | 61 / 60 | 61 / 60 | 60 / 60 |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil » 128x20, desktop et mobile) |
| Texte masqué | 0 | 0 | 0 |
| Mouvement réduit respecté | oui (pas de mouvement) | oui | oui |
| Mouvement au repos | non | non | non |
| Focus clavier visible manquant | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Arrêts clavier | 12 | 9 | 3 |
| Survol sans changement | 0 | 0 | 2 |
| Délai de stabilisation du hero (ms) | 2515 | 2250 | 2149 |

## Audit (audit.mjs)

Résultat : 0 FAIL, 6 WARN.

- WARN `/pizzeria-treviglio/raw-skills/` : 2 tirets cadratins/demi-cadratins dans le texte visible
- WARN `/pizzeria-treviglio/raw-skills/carte/` : 2 tirets cadratins/demi-cadratins
- WARN `/pizzeria-treviglio/raw-skills/four/` : 2 tirets cadratins/demi-cadratins
- WARN `/pizzeria-treviglio/raw-skills/infos/` : 12 tirets cadratins/demi-cadratins
- WARN site : pas de `robots.txt`
- WARN site : pas de `sitemap` (le build a pourtant généré `sitemap-index.xml`)

Lignes FAIL : aucune.
