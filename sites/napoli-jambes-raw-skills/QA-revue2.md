# QA revue 2 — napoli-jambes / raw-skills

Date : 2026-12-30. Build `dist/napoli-jambes/raw-skills/` (scripts/build-site.mjs, sans erreur). Serveur local : `dist/` sur 127.0.0.1:4504 (arrêté après usage).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/napoli-jambes/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue2/home/planche.png` |
| Carte `/napoli-jambes/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue2/napoli-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue2/napoli-jambes-item/planche.png` |
| Page 404 (`__shoot-missing-page-…`, sonde du shooter) | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue2/404/planche.png` |

Chaque planche compte 19 vignettes (1920 × 5280 px). Le shooter a produit 3 dossiers de pages ; l'infos (`/infos/`) est présente dans l'audit mais n'a pas de dossier de captures. `planche.py` a affiché « ignoré 480 » (l'option `--largeur` n'a pas été lue comme attendue) ; la planche est produite malgré tout.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 1 (`pageerror` : « Transition was aborted because of invalid state. ViewTransition opt-in disabled », desktop) | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 nœuds `color-contrast` (serious) |
| Contraste « à vérifier » (axe) | 33 | 229 | 0 |
| CLS desktop / mobile | 0 / 0 | 0,005 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 76 / 1772 | 52 / 956 | 36 / 256 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (WebGL) | 0 | 0 | 0 |
| Cibles tactiles petites (desktop) | 0 | 0 | 1 (« la page d'accueil » 128 × 20) |
| Focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué (clavier) | non | non | non |
| Survol sans changement | 0 | 0 | 2 (liens du 404) |
| FPS défilement desktop (headless, plancher) | 60 | 60 | 60 |

Notes : FPS desktop mesurés en headless sur GPU logiciel ; les chiffres mobiles (LCP, FPS) sont ceux qui comptent, selon le rapport. Accueil : `desktop.nav` pointe vers `/carte/` (titre « La carte · Pizzeria Napoli Jambes »).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 5
  1. `/napoli-jambes/raw-skills/carte/` : phrase répétée 2 fois, « 30 cm 13,00 € Fior di latte Tomates, mozzarella fior di latte. »
  2. `/napoli-jambes/raw-skills/infos/` : 12 tirets em/en dans le texte visible
  3. site : pas de `robots.txt`
  4. site : pas de `sitemap`
  5. `/napoli-jambes/raw-skills/` : image `pizzas-illustration` de 780 Ko (compression AVIF/WebP, variante plus petite)

Audit : 4 pages crawlées, page la plus lourde `/napoli-jambes/raw-skills/` (~897 Ko, images 841 Ko).
