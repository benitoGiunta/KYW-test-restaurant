# QA build : napoli-jambes / legacy

Passe : build · Phase : test · Serveur : `dist/` sur http://127.0.0.1:4503 (arrêté après usage)

Build : `scripts/build-site.mjs sites/napoli-jambes-legacy` exit 0 (5 pages, `dist/napoli-jambes/legacy/`).

## Captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /napoli-jambes/legacy/ | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-legacy-build/home/` (39 fichiers : `d-*` desktop, `m-*` mobile, `k-*` focus clavier) | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-legacy-build/home/planche.png` |
| Avis (/review/) | /napoli-jambes/legacy/review/ | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-legacy-build/napoli-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-legacy-build/napoli-jambes-item/planche.png` |
| 404 | /__shoot-missing-page-… | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-legacy-build/404/planche.png` |

Non couvert : `/contact/` et `/colofon/` n'ont pas de dossier de captures (le crawl du shoot ne les a pas produits).
Planches : `planche.py` a ignoré `--colonnes 4 --largeur 480` (message « ignoré 4 », « ignoré 480 ») ; les planches sont sorties en 1920 × 5280 px, 19 images chacune, sans ces réglages.

## Chiffres par page (report.json)

| Mesure | Accueil | Avis | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| LCP desktop / mobile | 124 ms (img) / 2784 ms (img) | 64 ms (h1) / 772 ms (h1) | 36 ms (p) / 248 ms (p) |
| CLS desktop / mobile | 0.011 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles desktop / mobile | 2 / 1 | 1 / 1 | 1 / 1 |
| Chargement desktop / mobile (ms) | 101 / 2757 | 56 / 891 | 22 / 419 |
| FPS scroll desktop / mobile | 57 (pire trame 33 ms) / 61 (17 ms) | n.d. | n.d. |
| Focus clavier : invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non | non |
| Survol : couleur seule / sans changement / cibles | 3 / 2 / 7 | 4 / 1 / 7 | 0 / 2 / 2 |
| Mouvement en réduit / texte caché | non / 0 | non / 0 | non / 0 |

Détail des points relevés :
- Accueil, petites cibles : « 081 30 45 51 » (92×17 px, desktop) et « Øyvind Holmstad » (86×17 px, desktop et mobile).
- Avis, petite cible : « Øyvind Holmstad » (86×17 px, desktop et mobile).
- 404, contraste : règle axe `color-contrast`, 2 nœuds.
- Accueil, survol sans retour visuel explicite : « Napoli Jambes » et « 081 30 45 51 » (noHoverChange) ; couleur seule sur « Commander en ligne », « Appeler le 081 30 45 51 », « Pizzas 30 cm », « Lire tous les avis ».
- Note du rapport : FPS desktop mesuré en rendu logiciel headless, à prendre comme plancher.

## Audit (audit.mjs)

- Résultat : **0 FAIL, 15 WARN** (sur 4 pages crawlées : accueil, /review/, /contact/, /colofon/).
- WARN récurrents : og:image absent (4 pages) ; twitter:card absent (4 pages) ; pas de robots.txt ; pas de sitemap (signalé par l'audit, alors que le build indique un `sitemap-index.xml` créé dans `sites/napoli-jambes-legacy/dist`).
- WARN de répétition de phrases : « Pizza fior di latte 13,00 € … » (2×, accueil) ; « 11:00 à 13:45 et 17:45 à 21:45 » (3×, accueil et contact) ; « Pizzeria Napoli Jambes Avenue du Bourgmestre … » (2×, accueil et contact).

## Divers

- Aucun fichier source modifié, aucun commit.
- `scripts/q.sh` journaux : `.logs/napoli-jambes-legacy-build-*.log`.
