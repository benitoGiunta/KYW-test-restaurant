# QA revue 1 — atelier-terroirs / legacy (captures)

Build : `dist/atelier-terroirs/legacy/` (9 pages construites, `scripts/q.sh atelier-terroirs-legacy-revue1-build`, exit 0).
Serveur de test : `dist` sur `http://127.0.0.1:4503/atelier-terroirs/legacy/` (arrêté après les captures).
Dossier de captures : `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-revue1/` (`summary.json` à la racine).
Journaux : `/home/user/KYW-test-restaurant/.logs/atelier-terroirs-legacy-revue1-*.log`.

## Pages capturées (3)

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-revue1/home/planche.png` |
| Carte (`carte/`) | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-revue1/atelier-terroirs-item/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-revue1/atelier-terroirs-item/planche.png` |
| Page 404 (sonde du crawl, `__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-legacy-revue1/404/planche.png` |

Chaque planche fait 1920 × 5280 px (4 colonnes de 480 px, 19 images : d-* et m-*).
Note outil : `scripts/planche.py` affiche « ignoré 4 » et « ignoré 480 » (il lit les valeurs de `--colonnes` et `--largeur` comme fichiers, car `opts` est mal aligné). La planche produite reste correcte.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (sérieuse) |
| LCP desktop (ms) | 116 (img) | 64 (h2) | 48 (p) |
| LCP mobile (ms) | 1160 (p.lead) | 968 (p.lead) | 224 (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles < 24 px desktop / mobile | 5 / 0 | 1 / 0 | 1 / 1 |
| Éléments offenders desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS desktop / mobile (summary) | 60 / 60 | 61 / 60 | 60 / 60 |
| Hero stabilisé (ms) | 2377 | 2204 | 2155 |
| Mouvement en mouvement réduit | non | non | non |
| Focus sans contour visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Survol sans changement | 1 | 2 | 2 |
| Information par couleur seule | 6 | 5 | 0 |
| Arrêts clavier | 12 | 12 | non extrait |
| Titre h1 (desktop) | « L’Atelier Terroirs » | « La carte » | « Page introuvable » |

Détail des cibles tactiles desktop (accueil) : « +32 81 840 625 » 99×22, « Voir les horaires » 108×19, « Toute la carte » 105×22, « Rencontrer les vignerons » 195×22, « Voir sur la carte » 119×22.

Violation axe sur la 404 : `color-contrast` (sérieuse, 2 nœuds) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis.
Cible tactile mobile sur la 404 : « la page d'accueil » 128×20 (également en desktop).

Le focus clavier débute sur le lien d'évitement « Aller au contenu » sur l'accueil (champ `skipLinkFirst` à false dans summary.json ; à vérifier).

Notes du rapport : le FPS desktop est mesuré en headless (logiciel) ; les mesures mobiles (4× ralentissement CPU, 4G lente) font foi.

## Audit (`audit.mjs`, `scripts/q.sh atelier-terroirs-legacy-revue1-audit`)

- 8 pages explorées ; page la plus lourde : `/atelier-terroirs/legacy/plats-a-emporter/` (~551 Ko ; HTML 4, JS 1 gz, CSS 5 gz, polices 57, images 483).
- **FAIL : 0**
- **WARN : 24**, dont :
  - `missing og:image` : 6 pages (evenements, salles, plats-a-emporter, partenaires-vignerons, contact, reservation)
  - `missing twitter:card` : 6 pages (mêmes pages)
  - `heading level skips h1 -> h3` : salles, partenaires-vignerons
  - `site no robots.txt`
  - `site no sitemap` (le build déclare pourtant un `sitemap-index.xml` dans `dist/` : à vérifier)

Le décompte de 24 WARN est celui de `grep -c ^WARN` sur le journal ; la sortie affichée était tronquée à 20 lignes.
