# QA revue 2 : grains-de-folie / portfolio (faits, sans analyse de design)

Build : `scripts/build-site.mjs sites/grains-de-folie-portfolio` : exit 0 (7 pages), sortie `dist/grains-de-folie/portfolio/`.
Serveur local : `dist` sur 127.0.0.1:4501, arrêté après contrôle.
Captures : `shoot.mjs --crawl --nav` : 3 dossiers de page (les pages crawlées par l'audit sont 6, dont 3 sans capture).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/grains-de-folie/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue2/home/planche.png` |
| formules (`/grains-de-folie/portfolio/formules/`) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue2/grains-de-folie-item/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue2/grains-de-folie-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-grains-de-folie-portfolio-revue2/404/planche.png` |

Chaque planche : 19 images, 4 colonnes, 480 px de large (1920 x 5280). Le script `planche.py` affiche « ignoré 4 / ignoré 480 » : les valeurs des options sont lues comme fichiers, sans effet sur le résultat.

## Chiffres (report.json)

| Mesure | home | formules | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 règle `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe contraste « à revoir » | 3 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 60 (`span.hero__case`) | 44 (`img`) | 24 (`p`) |
| LCP mobile (ms) | 1008 (`span.hero__case`) | 980 (`p.lead`) | 220 (`p`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Hauteur page desktop (px) | 6637 | 4962 | 900 |
| Éléments cachés (texte réduit) | 0 | n/a | n/a |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | n/a | n/a |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus clavier invisible | 0 | 0 | 0 |
| Clavier bloqué (stuck) | non | **oui** | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 | 0 | n/a |
| Couleur seule (colorOnly) | 3 | 6 | n/a |
| FPS desktop / mobile | 60 / 60 | 60 / n/a | n/a |
| Mouvement en réduit (reduced motion) | pas de mouvement | n/a | n/a |

Notes du rapport : FPS desktop mesurés en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; mobile à 4x de ralentissement CPU en 4G lente.

## Audit (audit.mjs)

Résultat : 0 FAIL, 3 WARN. Pages crawlées : 6. Page la plus lourde : `/grains-de-folie/portfolio/salles/`, ~747 Ko.

- WARN `/grains-de-folie/portfolio/formules/` : phrase répétée 2 fois : « Le détail de la formule est à confirmer avec l’équipe à confirmer ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

## Fichiers

Aucun fichier source modifié, aucun commit. Seul ce fichier est écrit. Les journaux sont dans `/home/user/KYW-test-restaurant/.logs/grains-de-folie-portfolio-revue2-*.log`.
