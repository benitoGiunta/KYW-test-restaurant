# QA build : pho-bo / raw-skills

Faits extraits des `report.json` (build local `dist/pho-bo/raw-skills/`, serveur 127.0.0.1:4504, arrêté après la capture).
Aucune analyse de design.

## Build

- `scripts/q.sh … node scripts/build-site.mjs sites/pho-bo-raw-skills` : exit 0, 5 pages construites, `dist/pho-bo/raw-skills/`.
- Journal : `.logs/pho-bo-raw-skills-build-build.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| `/pho-bo/raw-skills/` (accueil) | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-build/home/planche.png` |
| `/pho-bo/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-build/pho-bo-item/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-build/pho-bo-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-pho-bo-raw-skills-build/404/planche.png` |

Remarque : `shoot.mjs` indique « 3 pages shot » alors que l'audit crawle 4 pages ; la page `/infos/` n'a pas de dossier de captures.
Remarque : la planche a été générée avec `--colonnes 4 --largeur 480` ; `planche.py` a traité ces deux options comme des fichiers (« ignoré 4 », « ignoré 480 ») et a produit une planche de 1920 px de large, 19 images.

## Chiffres (report.json)

| Indicateur | Accueil | Carte (`/carte/`) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| axe : violations | 0 (serious 0) | 0 (serious 0) | 1 serious : `color-contrast`, 2 nœuds (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| axe : contrast needs review | 28 | 104 | 0 |
| CLS desktop | 0 | 0,003 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 108 (`section.scene`) | 116 (`section#pho.rubrique`) | 36 (`p`) |
| LCP mobile (ms) | 1260 (`img`) | 1360 (`img.ouverture__photo`) | 232 (`p`) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128×20) |
| FPS scroll desktop / mobile (pire trame) | 61 / 61 (17 ms) | 60 / 60 | 60 / 60 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus sans indicateur visible / focus invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non (sortie du document à « Réalisé par ») |
| Hover : cibles réagissant | oui (h-01 à h-07 ; `react` = moves) | oui (`react` = moves sur h-01) | première cible « la page d'accueil » : `react` = none |
| Mouvement en réduit : texte masqué / animé | 0 / non | 0 / non | 0 / non |

Note du rapport : les FPS desktop tournent en headless sur GPU logiciel (plancher, pas une mesure matérielle) ; ce sont les valeurs mobiles qui comptent.

Le lien d'évitement (« Aller au contenu ») est présent dans la séquence de tabulation de l'accueil et de la carte, mais `skipLinkFirst` vaut `false` dans le rapport : à vérifier par l'agent d'audit clavier.

## Audit (`audit.mjs`)

- Journal : `.logs/pho-bo-raw-skills-build-audit.log`.
- Crawl : 4 pages, page la plus lourde `/pho-bo/raw-skills/carte/` (~810 Ko ; 41 polices ; 756 images).
- Résultat : **0 FAIL, 4 WARN**.

WARN :
1. `/pho-bo/raw-skills/infos/` : 6 tirets cadratins/demi-cadratins dans le texte visible (signalé « tell IA »).
2. `/pho-bo/raw-skills/infos/` : phrase répétée 2 fois : « Commande en ligne, retrait sur place. »
3. site : pas de `robots.txt`.
4. site : pas de `sitemap`.

Remarque : le `sitemap-index.xml` est bien produit par le build (`dist/pho-bo/raw-skills/sitemap-index.xml` côté Astro) ; l'audit signale l'absence de `sitemap` au niveau du site ; à vérifier.

## Lignes FAIL

Aucune.
