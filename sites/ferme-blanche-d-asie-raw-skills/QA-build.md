# QA build : ferme-blanche-d-asie / raw-skills (passe build, phase test)

Faits seulement. Build : OK (exit 0, 5 pages, dist/ferme-blanche-d-asie/raw-skills/). Serveur de prévisualisation : port 4504, arrêté.

Dossiers de captures : `/home/user/KYW-test-restaurant/.shots-ferme-blanche-d-asie-raw-skills-build/`
Journaux : `/home/user/KYW-test-restaurant/.logs/ferme-blanche-d-asie-raw-skills-build-{build,shoot,audit}.log`

## Pages capturées (3 dossiers dans la capture, 4 pages dans l'audit)

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil `/ferme-blanche-d-asie/raw-skills/` | `.../home/` | `.../home/planche.png` |
| Carte `/carte/` (dossier `ferme-blanche-d-asie-item`) | `.../ferme-blanche-d-asie-item/` | `.../ferme-blanche-d-asie-item/planche.png` |
| 404 | `.../404/` | `.../404/planche.png` |

Remarque : la capture (`--crawl --nav`) n'a produit que 3 dossiers ; `/domaine/` et `/infos/` (présents dans l'audit) n'ont pas de dossier de captures. Chaque planche fait 1920 px de large, 19 images (13 d-*, 6 m-*).

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrast à vérifier 13) | 0 (serious 0, contrast à vérifier 4) | 1 règle `color-contrast` serious, 2 nœuds (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (élément) | 1784 ms (text) | 64 ms (text) | 36 ms (p) |
| LCP mobile (élément) | 968 ms (img.plateau__img) | 764 ms (text) | 220 ms (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Hauteur page desktop / mobile | 3880 / 4450 px | 5455 / 7461 px | 900 / 844 px |
| Cibles tactiles sous 24 px desktop / mobile | 7 / 7 | 7 / 7 | 1 / 1 |
| Éléments cachés (glHidden / hiddenText) | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible / piégé | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Clavier : lien d'évitement en premier | non | non | non |
| FPS défilement mobile / pire frame | 61 / 17 ms | 61 / 17 ms | 61 / 17 ms |
| Mouvement (réduit) | non | non | non |

Notes du rapport : FPS desktop mesuré sur GPU logiciel headless (plancher, pas une mesure réelle) ; mobile à 4x de ralentissement CPU, 4G lente.

Aucune requête réseau en échec et aucune erreur console sur les trois pages capturées.

## Audit (audit.mjs)

Sortie : `0 FAIL, 10 WARN` (4 pages explorées). Aucune ligne FAIL.

Lignes WARN :
- `/ferme-blanche-d-asie/raw-skills/` : 2 tirets em/en dans le texte visible
- `/carte/` : 2 tirets em/en ; phrases répétées 2x : « 81 Canard laqué servi avec crêpes 17,50 € », « 57 Scampis à l’ail 16,90 € », « 48 Casserole de fruits de mer 20,00 € », « 109 Nouilles aux scampis 14,80 € »
- `/domaine/` : 2 tirets em/en
- `/infos/` : 16 tirets em/en
- site : pas de robots.txt ; pas de sitemap

Le sitemap est pourtant généré dans dist (`sitemap-index.xml`, voir journal de build) : le WARN « no sitemap » ne le voit pas, à vérifier.
