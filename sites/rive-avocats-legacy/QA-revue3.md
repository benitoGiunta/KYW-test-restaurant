# QA revue 3 : rive-avocats, variante legacy

Build : `scripts/build-site.mjs sites/rive-avocats-legacy` exit 0 (8 pages, dist/rive-avocats/legacy/).
Serveur de contrôle : `serve.mjs dist --port 4503`, arrêté après les captures.

## Pages capturées

Captures et rapports dans `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue3/<page>/`, planches dans `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue3/<page>/planche.png`.

| Page | Dossier de captures | Planche |
|---|---|---|
| home (accueil) | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue3/home/planche.png` |
| rive-avocats-item (notre-philosophie) | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue3/rive-avocats-item/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue3/rive-avocats-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-rive-avocats-legacy-revue3/404/planche.png` |

Le shoot n'a capturé que ces 3 pages. L'audit a crawlé 7 pages (voir plus bas).

## Chiffres par page (report.json)

| Indicateur | home | rive-avocats-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Contrast à vérifier | 0 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 384 | 256 | 28 |
| LCP mobile throttled (ms) | 1288 | 680 | 208 |
| Hauteur desktop / mobile (px) | 5973 / 8922 | 1849 / 2844 | 900 / 844 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Petites cibles desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Survol : sans changement / couleur seule | 1 / 2 | 0 / 2 | 2 / 0 |

Détails utiles :
- 404, axe `color-contrast` : 2 nœuds. Petite cible 404 desktop et mobile : « la page d'accueil 128x20 ».
- home, survol sans changement : `h-05 a "Réalisé par"`. Survol couleur seule : `h-03 a "Rive Avocats"`, `h-04 a "Matières"`.
- home, titre : « Rive Avocats, cabinet d'avocates à Namur ». H1 : « Bienvenue chez Rive Avocats ».
- home, défilement : 60 fps, pire trame 17 ms. Navigation vers `/rive-avocats/legacy/notre-philosophie/` fonctionnelle.

## Audit (audit.mjs)

Dernière exécution : 7 pages crawlées. Heaviest : `/rive-avocats/legacy/`, ~1916 Ko ; HTML 4 ; JS 1 (gz) ; CSS 4 (gz) ; polices 1495 ; images 411.
Résultat : **0 FAIL, 59 WARN**.

Une première exécution de l'audit, lancée alors que le serveur n'était pas actif, donnait 2 FAIL (fetch échoué, site non chargé). Elle ne vaut pas pour le résultat ci-dessus.

## Notes d'exécution

- `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré »), sans effet bloquant : les planches sont sorties en 1920 px de large, 19 vignettes chacune.
- Aucun fichier source modifié, aucun commit.
