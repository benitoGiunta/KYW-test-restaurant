# QA build : pizzeria-roma / raw-skills (passe build, phase test)

Faits seulement. Serveur local `dist` sur le port 4504, arrêté après la capture. Build OK (5 pages, exit 0).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizzeria-roma/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-build/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-build/pizzeria-roma-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-build/pizzeria-roma-item/planche.png` |
| 404 (`__shoot-missing-page`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-raw-skills-build/404/planche.png` |

Remarque : `shoot.mjs --crawl --nav` a produit 3 dossiers ; `audit.mjs` a crawlé 4 pages (accueil, `/carte/`, `/maison/`, `/infos/`). Les pages `/maison/` et `/infos/` n'ont pas de captures.
Remarque : les planches ont été produites en 1920 x 5280 (19 images). `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré ») : les options ne sont pas prises en compte.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop / mobile (ms) | 80 / 1332 | 904 / 888 | 32 / 220 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < 24 px (desktop) | 8 | 8 | 1 |
| Axe : violations sérieuses | 1 (`color-contrast`, 13 nœuds à revoir) | 0 | 1 (`color-contrast`) |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier / bloqué | non / non | non / non | non / non |
| Survol : éléments couverts / sans changement | 0 / 0 | 0 / 0 | 0 / 2 |
| FPS scroll desktop (headless, plancher) | 60 | 60 | 61 |
| FPS scroll mobile | 61 | 60 | 60 |
| Chargement (load) desktop / mobile (ms) | 50 / 1286 | 56 / 894 | 20 / 403 |
| WebGL actif | non | non | non |

Cibles tactiles < 24 px sur l'accueil : « Voir les 94 plats de la » (215 x 21), « Toute la carte » (114 x 21), « Les zones de livraison » (176 x 21), « 081 73 49 38 98 » (98 x 21), « Réserver une table » (160 x 21), « Instagram » (96 x 21), « Facebook » (96 x 21), « Accueil » (52 x 21).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 7
  - Tirets cadratin ou demi-cadratin dans le texte visible : accueil 4, `/carte/` 4, `/maison/` 4, `/infos/` 15.
  - Phrase répétée 2 fois sur `/infos/` : « Rue Général Michel 23, 5000 Namur ».
  - Pas de `robots.txt`.
  - Pas de `sitemap`.
- 4 pages crawlées, poids le plus lourd : `/carte/` (~395 KB ; images 337 KB).
