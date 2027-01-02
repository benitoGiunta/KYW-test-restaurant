# QA build : bord-o-wepion / raw-skills

Faits extraits des report.json et de l'audit. Aucune analyse de design.

## Build

- Commande : `node scripts/build-site.mjs sites/bord-o-wepion-raw-skills` : exit 0.
- Sortie : `dist/bord-o-wepion/raw-skills/` (5 pages, sitemap-index.xml créé).
- Journal : `/home/user/KYW-test-restaurant/.logs/bord-o-wepion-raw-skills-build-build.log`

## Captures et planches

Serveur de test `http://127.0.0.1:4504/bord-o-wepion/raw-skills/` (arrêté après la QA).

| Page (url) | Dossier de captures | Planche |
|---|---|---|
| `/bord-o-wepion/raw-skills/` (accueil) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-build/home/planche.png` |
| `/bord-o-wepion/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-build/bord-o-wepion-item/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-build/bord-o-wepion-item/planche.png` |
| page 404 (`__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-build/404/planche.png` |

- Les planches font 1920 px de large (4 colonnes à 480 px). Hauteurs : 5280 px chacune.
- `shoot.mjs --crawl --nav` a produit 3 dossiers. Les pages `maison/` et `infos/` ont été crawlées par l'audit mais n'ont pas de dossier de captures.

## Mesures par page (report.json)

| Mesure | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 serious : color-contrast x2 (`.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Axe contrast "needs review" | 61 | 116 | 0 |
| LCP desktop (ms) | 96 | 68 | 36 |
| LCP mobile (ms, throttled) | 864 | 980 | 232 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants | 0 | 0 | 0 |
| Cibles tactiles petites (desktop / mobile) | 2 / 2 | 2 / 2 | 1 / 1 |
| Focus clavier invisible | 0 | 0 | 0 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Cibles hover sans changement | 0 | 0 | 2 |
| Texte caché (mouvement réduit) | 0 | 0 | 0 |
| FPS scroll desktop (pire frame ms) | 61 (17) | 60 (17) | 60 (17) |

Remarques de l'outil : les FPS desktop sont mesurés en headless sur GPU logiciel. Le mobile est à 4x de ralentissement CPU et slow 4G.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 6 WARN**.
- WARN :
  - `/bord-o-wepion/raw-skills/` : 2 tirets em/en dans le texte visible
  - `/bord-o-wepion/raw-skills/carte/` : 3 tirets em/en
  - `/bord-o-wepion/raw-skills/maison/` : 2 tirets em/en
  - `/bord-o-wepion/raw-skills/infos/` : 15 tirets em/en
  - site : pas de robots.txt
  - site : pas de sitemap (le sitemap-index.xml existe dans dist/ mais l'audit ne le détecte pas)
- Poids de la page la plus lourde : `/maison/`, environ 989 Ko (937 Ko d'images, 41 polices).
- Journal : `/home/user/KYW-test-restaurant/.logs/bord-o-wepion-raw-skills-build-audit.log`

## Fichiers de référence

- `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-build/home/report.json`
- `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-build/bord-o-wepion-item/report.json`
- `/home/user/KYW-test-restaurant/.shots-bord-o-wepion-raw-skills-build/404/report.json`
