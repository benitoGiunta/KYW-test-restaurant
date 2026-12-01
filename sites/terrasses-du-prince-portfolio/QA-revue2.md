# QA revue 2 : terrasses-du-prince-portfolio (faits)

Build : `scripts/q.sh terrasses-du-prince-portfolio-revue2-build` : exit 0, 7 pages construites, sortie dans `dist/terrasses-du-prince/portfolio/`.
Serveur local : `dist` sur `http://127.0.0.1:4501/terrasses-du-prince/portfolio/` (arrêté après la capture).
Captures : `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-revue2/`. La capture a produit 3 dossiers de page (home, terrasses-du-prince-item = /carte/, 404). Les pages formules, salle, histoire et reservation n'ont pas de dossier de capture (voir remarque en fin de fichier).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| / (accueil) | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-revue2/home/planche.png` |
| /carte/ | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-revue2/terrasses-du-prince-item/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-revue2/terrasses-du-prince-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-terrasses-du-prince-portfolio-revue2/404/planche.png` |

Rapports bruts : `report.json` dans chaque dossier ; `summary.json` à la racine du dossier de captures.

## Chiffres par page (report.json)

| Mesure | / (home) | /carte/ | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (`color-contrast`, serious) |
| Contraste à vérifier (needs review) | 4 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 136 | 60 | 40 |
| LCP mobile throttlé (ms) | 1044 | 1056 | 224 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (hiddenText) | 0 | 0 | 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (`la page d'accueil` 128x20) |
| Focus clavier non visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Clavier bloqué | non | non | non |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 61 / n.d. |
| Hover sans changement | 0 retenu sur summary | 0 | 2 (`la page d'accueil`, `Réalisé par`) |
| Mouvement en réduit | non | non | non |

Notes : le FPS desktop est mesuré en headless sur GPU logiciel (plancher, pas une mesure réelle). Le rapport 404 indique `h1` « Page introuvable ».

Titres relevés : accueil « Les Terrasses du Prince | Brasserie moderne à Gembloux » ; /carte/ « La carte | Les Terrasses du Prince ».

Remarques de hover : sur l'accueil, des boutons du bloc horaires (« Jour précédent », « Lunch en semaine ») réagissent au survol (couleur, bordure, transformation) ; sur /carte/, « Le lunch » et « Les Terrasses du Prince » réagissent en pixels sans changement de propriété listée.

## Audit (audit.mjs)

Résultat : **0 FAIL, 8 WARN**. Pages parcourues : 6 (`/`, `/carte/`, `/formules/`, `/salle/`, `/histoire/`, `/reservation/`).

WARN :
- « sentence repeated 2x : "Midi et soir, sauf le samedi midi" » sur les 6 pages (6 WARN).
- Site : pas de `robots.txt` (1 WARN).
- Site : pas de `sitemap` (1 WARN).

Poids : page la plus lourde `/salle/` ≈ 991 Ko (HTML 4, JS 62 Ko gz, CSS 6 Ko gz, polices 111, images 809).

## Remarques de capture

- La capture (`--crawl --nav`) n'a produit que 3 dossiers (accueil, /carte/, 404), alors que l'audit a parcouru 6 pages. Les pages formules, salle, histoire et reservation n'ont donc pas de captures ni de report.json dans cette passe.
- La page 404 est capturée car le crawl a suivi l'URL inexistante volontairement ; son échec d'axe (`color-contrast`) ne concerne pas le site réel.
