# QA revue 2 — royal-snail / portfolio (faits, sans analyse de design)

Build : `scripts/q.sh royal-snail-portfolio-revue2-build` : exit 0, 7 pages, `dist/royal-snail/portfolio/`.
Serveur local : `dist` sur http://127.0.0.1:4501/ (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/royal-snail/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue2/home/planche.png` |
| Carte (`/menu/`, dossier `royal-snail-item`) | `/home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue2/royal-snail-item/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue2/royal-snail-item/planche.png` |
| Page 404 (URL inexistante, sonde de `shoot.mjs`) | `/home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue2/404/planche.png` |

Synthèse de capture : `/home/user/KYW-test-restaurant/.shots-royal-snail-portfolio-revue2/summary.json` (3 pages shootées).

Planches : 1920 × 5280 px, 19 images chacune. Anomalie d'outil : `scripts/planche.py` lit mal ses options (`--colonnes 4 --largeur 480` ont été pris pour des fichiers et ignorés, « ignoré 4 », « ignoré 480 »). Les planches sont donc en 3 colonnes de 640 px (valeurs par défaut), pas en 4 × 480.

## Chiffres des report.json

Erreurs console : 0 sur les 3 pages. Requêtes en échec : 0 sur les 3 pages.

| Métrique | Accueil | 404 | Carte |
|---|---|---|---|
| Axe : violations | 0 | 1 (serious : color-contrast, 2 nœuds) | 0 |
| Axe : contrast needs review | 20 | 0 | 5 |
| LCP desktop (ms) / élément | 128 / img | 40 / p | 64 / p |
| LCP mobile (ms) / élément | 1324 / p.hero__accroche | 240 / p | 1176 / p |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cible (smallTargets) desktop / mobile | 0 / 0 | 1 / 1 | 0 / 0 |
| Éléments débordants (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Load desktop / mobile (ms) | 170 / 3444 | 27 / 411 | 108 / 3357 |
| Stabilisation de l'écran desktop / mobile (ms) | 4083 / 7629 | 2179 / 2412 | 3686 / 6853 |
| FPS scroll desktop / mobile | 60 / 60 (pire trame 17 ms) | 60 / 60 | 60 / 60 |
| Mobile throttlé | oui | oui | oui |
| Clavier : arrêts de tabulation | 12 | 3 | 12 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Titre h1 | « THE ROYAL SNAIL » | « Page introuvable » | « 4 LE MENU » |
| `<title>` | « La Table du Royal Snail, restaurant de l'hôtel à Namur \| The Royal Snail » | « Page introuvable · KYW » | « Le menu \| The Royal Snail » |

Détails utiles :
- 404 : la cible hors norme est « la page d'accueil 128x20 » (desktop et mobile), axe color-contrast (serious) sur 2 nœuds.
- Notes du rapport : les FPS desktop sont ceux d'un GPU logiciel headless (plancher, pas une mesure). Les chiffres mobiles (4x CPU, 4G lent) sont ceux qui comptent.

## Audit (`audit.mjs`, 6 pages explorées)

Résultat : 0 FAIL, 6 WARN. Page la plus lourde : `/royal-snail/portfolio/`, environ 1139 Ko (images 1013, polices 109, JS 6 gz, CSS 6 gz, HTML 5).

WARN :
1. `/royal-snail/portfolio/` : titre de 72 caractères (maximum 70).
2. `/royal-snail/portfolio/` : phrase répétée 2 fois, « du lundi au samedi, 19:00 à 21:00 ».
3. `/royal-snail/portfolio/` : phrase répétée 2 fois, « du mercredi au vendredi, 12:00 à 14:00 ».
4. `/royal-snail/portfolio/reservation/` : phrase répétée 3 fois, « 12:00 à 14:00, 19:00 à 21:00 ».
5. site : pas de robots.txt.
6. site : pas de sitemap (le sitemap-index.xml est pourtant produit au build dans `sites/royal-snail-portfolio/dist`).

Remarque de couverture : l'audit explore 6 pages, la capture n'en a shooté que 3 (accueil, carte, 404). Les autres pages (maison, menu, hôtel, réservation) n'ont pas de dossier de captures dans cette passe.

## Fichiers

Aucun fichier source modifié, aucun commit. Fichiers créés : ce QA, les captures et planches sous `.shots-royal-snail-portfolio-revue2/`, les journaux sous `.logs/royal-snail-portfolio-revue2-*.log`.
