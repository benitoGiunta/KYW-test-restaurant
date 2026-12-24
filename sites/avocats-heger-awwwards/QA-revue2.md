# QA revue 2 : avocats-heger / awwwards (faits, sans analyse de design)

Build : `dist/avocats-heger/awwwards/` (7 pages construites, `scripts/build-site.mjs`, exit 0).
Serveur local : `dist` sur port 4502, arrêté après les captures.
Captures : `--crawl --nav`, un exemplaire par type de page (accueil, fiche matière, 404).

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/avocats-heger/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue2/home/planche.png` |
| Fiche matière (`/avocats-heger/awwwards/matieres/`) | `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue2/avocats-heger-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue2/avocats-heger-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-heger-awwwards-revue2/404/planche.png` |

Note : les planches ont été générées avec les options par défaut (3 colonnes, 640 px) et non avec `--colonnes 4 --largeur 480`. `scripts/planche.py` lit mal ses options (`opts=dict(zip(...))`) : les valeurs `4` et `480` sont traitées comme des fichiers image et ignorées. Résultat : 19 images par planche, 1920 px de large.

## Chiffres par page (report.json)

| Mesure | Accueil | Fiche matière | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 règle (`color-contrast`, 2 nœuds, sévérité serious) |
| Axe : `contrastNeedsReview` | 9 | 5 | 0 |
| LCP desktop (ms) | 56 | 40 | 32 |
| LCP mobile (ms, throttlé) | 792 | 808 | 228 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles < 24 px (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (lien « la page d'accueil », 128x20) |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Mouvement en réduit | non | non | non |
| Mouvement au repos (idleMotion) | non | non | non |
| Clavier : focus invisible / focus perdu | 0 / 0 | 0 / 0 | 0 / 0 (focus quitte la page après « Réalisé par ») |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 0 |

Détail 404 (axe `color-contrast`) : `.kyw-footer__note` et un `span`, couleur `#6b787d` sur fond `#fbfaf8`, ratio 4,36:1 (seuil 4,5:1).

Clavier, page d'accueil : 0 focus non visible, 0 focus invisible, pas de blocage. Fiche matière : idem.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 7 WARN**. 6 pages explorées par le crawl de l'audit.

WARN :
1. `/avocats-heger/awwwards/matieres/` : phrase répétée 6 fois, « Appeler le cabinet au 081 23 08 13 »
2. `/avocats-heger/awwwards/cabinet/` : phrase répétée 3 fois, « Avocat collaborateur au barreau de Namur »
3. `/avocats-heger/awwwards/cabinet/` : phrase répétée 4 fois, « Droit des assurances et des responsabilités »
4. `/avocats-heger/awwwards/cabinet/` : phrase répétée 2 fois, « Droit de l’indemnisation des dommages corporels »
5. `/avocats-heger/awwwards/cabinet/` : phrase répétée 2 fois, « Droit du bail et des conflits de voisinage »
6. site : pas de `robots.txt`
7. site : pas de `sitemap`

Poids le plus lourd : `/avocats-heger/awwwards/rendez-vous/`, environ 146 Ko.

Le build a écrit `sitemap-index.xml` dans `sites/avocats-heger-awwwards/dist` ; l'audit ne le trouve pas à la racine `dist/avocats-heger/awwwards/`. Non vérifié plus loin.
