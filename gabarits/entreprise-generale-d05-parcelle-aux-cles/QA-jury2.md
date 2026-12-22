# QA jury 2 : entreprise-generale-d05-parcelle-aux-cles

## Build

- Commande : `node scripts/build-site.mjs gabarits/entreprise-generale-d05-parcelle-aux-cles` (via `scripts/q.sh`), exit 0.
- 7 pages construites : 404, devis, index, les-etapes, realisations, rendez-vous, services.
- Journal : `/home/user/KYW-test-restaurant/.logs/entreprise-generale-d05-parcelle-aux-cles-jury2-build.log`

## Captures

Le crawl trouve 6 pages (accueil, les-etapes, realisations, et les routes listées dans le crawl). Le shoot n'en a capturé que 3 : `home`, `gabarits-item` (les-etapes) et `404`. Les 3 autres pages ne sont pas capturées.

| Page | URL | Dossier captures | Planche |
|---|---|---|---|
| home | http://127.0.0.1:4508/gabarits/entreprise-generale-d05-parcelle-aux-cles/ | `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-jury2/home/` | `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-jury2/home/planche.png` |
| gabarits-item | http://127.0.0.1:4508/gabarits/entreprise-generale-d05-parcelle-aux-cles/les-etapes/ | `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-jury2/gabarits-item/` | `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-jury2/gabarits-item/planche.png` |
| 404 | http://127.0.0.1:4508/__shoot-missing-page-1797976879547 | `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-jury2/404/` | `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d05-parcelle-aux-cles-jury2/404/planche.png` |

Chaque dossier contient 13 captures `d-*.png` et 6 captures `m-*.png`. Les planches font 1920 x 5280 px, 19 images chacune. Le script `planche.py` a ignoré les options `--colonnes 4 --largeur 480` (il les lit comme des fichiers).

## Chiffres des report.json

| Mesure | home | gabarits-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast x2) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 196 | 164 | 124 |
| LCP mobile throttlé (ms) | 1516 | 1340 | 312 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Petites cibles tactiles | 0 | 0 | 1 (lien « la page d'accueil » 128x20) |
| Clavier : focus invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Survol sans changement | 0 | 0 | 2 |
| Couleur seule (indicateur) | 2 | 2 | 0 |
| FPS desktop / mobile | 59 / 45 | 56 / 44 | 60 / 60 |
| Mouvement sans réduction / idle motion | non / non | non / non | non / non |
| H1 | « Les étapes de nos chantiers » | « Les étapes, une par une » | « Page introuvable » |

Détail des violations axe sur 404 : `color-contrast` x2.

## Audit (`scripts/audit.mjs`)

- Journal : `/home/user/KYW-test-restaurant/.logs/entreprise-generale-d05-parcelle-aux-cles-jury2-audit.log`
- Résultat : 0 FAIL, 2 WARN.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
- Poids de la page la plus lourde (`realisations`) : ~2681 KB (images 2546 KB, fonts 119 KB, JS 6 KB gz, CSS 5 KB gz).

## Serveur

- `serve.mjs dist --port 4508` arrêté après usage (journal : `/home/user/KYW-test-restaurant/.logs/serve-entreprise-generale-d05-parcelle-aux-cles.log`).
- Aucune source modifiée.
