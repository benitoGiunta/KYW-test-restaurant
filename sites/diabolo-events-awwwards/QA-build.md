# QA build : diabolo-events / awwwards (passe build, phase test)

Faits seulement. Build : `scripts/build-site.mjs` exit 0 (5 pages, `dist/diabolo-events/awwwards/`). Serveur local : port 4502, arrêté après usage.

## Captures et planches

| Page capturée | Dossier de captures | Planche |
|---|---|---|
| Accueil `/diabolo-events/awwwards/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-build/home/planche.png` |
| Fiche `/carte/` (dossier `diabolo-events-item`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-build/diabolo-events-item/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-build/diabolo-events-item/planche.png` |
| Page 404 | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-awwwards-build/404/planche.png` |

Remarques sur la capture : `shoot.mjs --crawl --nav` a produit 3 dossiers (pas les 4 pages crawlées par l'audit). Les planches font 1920 x 5280 px, 19 images chacune. `planche.py` a ignoré les options `--colonnes 4 --largeur 480` (message « ignoré »), la mise en page par défaut a été utilisée.

## Chiffres par page (summary.json et report.json)

| Indicateur | Accueil | Carte (`diabolo-events-item`) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | aucune | aucune | aucune |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 1 |
| Texte caché réduit | 0 | 0 | 0 |
| Violations axe (sérieuses) | 1 : `label-content-name-mismatch` (`.top__nom`) | 1 : `label-content-name-mismatch` (`.top__nom`) | 1 : `color-contrast` x2 (`.kyw-footer__note`, span ; #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contrastes à vérifier (axe) | 12 | 14 | non relevé |
| CLS mobile | 0 | 0 | 0 |
| LCP mobile (ms) | 2460 | 1964 | 224 |
| FPS desktop / mobile | 60 / 60 | 60 / 60 | 61 / 61 |
| Stabilisation du hero (ms) | 2323 | 2235 | 2145 |
| Focus clavier non visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Survol sans changement | 1 | 3 | 2 |
| Information par couleur seule | 1 | 0 | 0 |
| Lien d'évitement premier | non | non | non |
| Mouvement au repos | non | non | non |
| Mouvement réduit actif | non | non | non |

LCP desktop : absent des report.json (seul le LCP mobile est renseigné). CLS desktop : absent.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 5 WARN**. Crawl : 4 pages, poids le plus lourd `/diabolo-events/awwwards/` (~362 KB ; HTML 4, JS 60 Ko gz, CSS 5 Ko gz, polices 64, images 228).

Lignes WARN :
- `/diabolo-events/awwwards/carte/` : phrase répétée 3 fois, « Fromage de chez Maître Corbeau, à Bouge. »
- `/diabolo-events/awwwards/histoire/` : meta description de 177 caractères (cible 50 à 160)
- `/diabolo-events/awwwards/reservation/` : meta description de 179 caractères (cible 50 à 160)
- site : pas de `robots.txt`
- site : pas de `sitemap`

Journal complet : `/home/user/KYW-test-restaurant/.logs/diabolo-events-awwwards-build-audit.log`.
