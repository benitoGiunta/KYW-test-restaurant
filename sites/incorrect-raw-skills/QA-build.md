# QA build : incorrect / raw-skills

Faits mesurés sur le build local (dist/incorrect/raw-skills/, servi sur http://127.0.0.1:4504/incorrect/raw-skills/, arrêté ensuite). Aucune analyse de design.

Build : `scripts/build-site.mjs sites/incorrect-raw-skills` exit 0, 5 pages construites en 963 ms.

Journaux : `.logs/incorrect-raw-skills-build-build.log`, `.logs/incorrect-raw-skills-build-shoot.log`, `.logs/incorrect-raw-skills-build-audit.log`.

## Pages et captures

Le crawl a produit 3 pages de capture (4 pages crawlées dans l'audit, dont 1 doublon d'URL).

| Page | Dossier de captures | Planche |
|---|---|---|
| home (/incorrect/raw-skills/) | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-build/home/planche.png` |
| incorrect-item (/incorrect/raw-skills/carte/) | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-build/incorrect-item/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-build/incorrect-item/planche.png` |
| 404 (URL inexistante) | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-build/404/planche.png` |

Résumé global : `/home/user/KYW-test-restaurant/.shots-incorrect-raw-skills-build/summary.json`.

## Chiffres par page

| Mesure | home | incorrect-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 règle : color-contrast (2 nœuds) |
| Débordement horizontal | non | non | non |
| Petites cibles tactiles | 1 (téléphone, 122x22) | 1 (téléphone, 122x22) | 1 (lien « la page d'accueil », 128x20) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop | 76 ms (img.photo) | 76 ms (img.photo) | 36 ms (p) |
| LCP mobile (throttled) | 1528 ms (img.photo) | 1196 ms (img.photo) | 216 ms (p) |
| FPS défilement desktop / mobile | 61 / 61 | 60 / 60 | 60 / 61 |
| Texte caché réduit | 0 | 0 | 0 |
| Mouvement réduit respecté | non mesuré (false) | non mesuré (false) | non mesuré (false) |
| Mouvement au repos (idle) | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Focus clavier non visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Changement au survol absent | 0 | 0 | 2 |
| Contraste couleur seul | 0 | 0 | 0 |
| Hauteur de page desktop / mobile | 4020 / 4736 px | 5589 / 8628 px | 900 / 844 px |

Le champ `mobileCls` et `desktopCls` valent 0 sur les trois pages. Le 404 ne comporte pas de `glOn`.

## Audit (audit.mjs)

Résultat : 0 FAIL, 3 WARN.

- WARN /incorrect/raw-skills/ : phrase répétée 2 fois : « Rue Haute Marcelle 35, 5000 Namur ».
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap (le build a pourtant écrit `sites/incorrect-raw-skills/dist/sitemap-index.xml`, à vérifier côté chemin servi).

## Lignes FAIL

Aucune.
