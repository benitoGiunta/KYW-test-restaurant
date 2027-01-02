# QA revue 2 : huile-sur-le-feu / raw-skills

Faits uniquement (build, captures, audit). Aucun fichier source modifié, aucun commit.

## Build

- `scripts/build-site.mjs sites/huile-sur-le-feu-raw-skills` : exit 0, 5 pages construites, sortie dans `dist/huile-sur-le-feu/raw-skills/`.
- Journal : `.logs/huile-sur-le-feu-raw-skills-revue2-build.log`

## Serveur local

- `serve.mjs dist --port 4504`, PID 30917, arrêté ensuite. Réponse HTTP 200 sur `/huile-sur-le-feu/raw-skills/`.
- Journal : `.logs/serve-raw-skills.log`

## Captures

- Commande : `shoot.mjs http://127.0.0.1:4504/huile-sur-le-feu/raw-skills/ --crawl --nav`, exit 0.
- Journal : `.logs/huile-sur-le-feu-raw-skills-revue2-shoot.log` (« 3 pages shot »).
- Dossiers de captures, chacun avec `report.json` et `planche.png` :

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/huile-sur-le-feu/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue2/home/planche.png` |
| Carte `/carte/` (dossier `huile-sur-le-feu-item`) | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue2/huile-sur-le-feu-item/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue2/huile-sur-le-feu-item/planche.png` |
| Page inexistante (sonde du crawler, `/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue2/404/planche.png` |

- Chaque dossier contient 13 captures `d-*` (bureau) et 6 `m-*` (mobile). Les planches font 1920 x 5280 px, 19 images chacune.
- Limite : `planche.py` n'a pas reconnu `--colonnes 4 --largeur 480`. Ces options ont été lues comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites avec les options par défaut.
- Pages de l'audit non capturées : `/maison/` et `/infos/` (voir Audit). Le dossier `404` ne correspond à aucune page du site.

## Chiffres par page (report.json et summary.json)

| Indicateur | Accueil | Carte | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast x2) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 140 | 132 | 40 |
| LCP mobile (ms, throttlé) | 944 | 1040 | 232 |
| Débordement horizontal | non | non | non |
| Éléments en débordement (bureau / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites | 0 | 0 | 1 |
| Texte caché (réduit) | 0 | 0 | 0 |
| Clavier : focus sans visibilité | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Lien d'évitement premier | non | non | non |
| Changement au survol absent | 0 | 0 | 2 |
| Contraste par couleur seule | 0 | 1 | 0 |
| Mouvement au repos | non | non | non |
| FPS défilement bureau / mobile | 60 / 60 | 60 / 60 | 60 / 60 |

## Audit (`audit.mjs`, racine `http://127.0.0.1:4504/huile-sur-le-feu/raw-skills/`)

- Journal : `.logs/huile-sur-le-feu-raw-skills-revue2-audit.log`
- Résultat : **0 FAIL, 8 WARN**. 4 pages explorées.
- WARN :
  1. `/` : 4 tirets em/en dans le texte visible.
  2. `/` : phrase répétée 2 fois « Du mardi au samedi, 12 h – 14 h 30 et 18 h – 21 h 15. »
  3. `/` : phrase répétée 2 fois « Fermé le lundi et le dimanche. »
  4. `/carte/` : 2 tirets em/en.
  5. `/maison/` : 2 tirets em/en.
  6. `/infos/` : 12 tirets em/en.
  7. site : pas de `robots.txt`.
  8. site : pas de `sitemap`.
- Page la plus lourde : `/carte/`, environ 813 Ko (images 754 Ko, polices 45 Ko).

## Pièces de contrôle

- Accueil : aucun débordement, aucune erreur, aucun CLS, aucune violation axe.
- Carte : 1 cas de contraste par couleur seule (`colorOnly`).
- 404 (sonde) : 1 cible tactile petite, 2 violations axe color-contrast, 2 éléments sans changement au survol.
