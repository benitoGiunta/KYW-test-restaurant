# QA revue 2 — toque-chez-vous-raw-skills

Faits uniquement (captures, audit). Build : `sites/toque-chez-vous-raw-skills`, exit 0, 6 pages construites. Serveur local `dist/` sur le port 4504.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/toque-chez-vous/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-revue2/home/planche.png` |
| Menus `/toque-chez-vous/raw-skills/menus/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-revue2/toque-chez-vous-item/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-revue2/toque-chez-vous-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-toque-chez-vous-raw-skills-revue2/404/planche.png` |

Les planches ont été produites par `scripts/planche.py` sans les options `--colonnes 4 --largeur 480` (le script a lu `4` et `480` comme fichiers, ignorés) : 19 images par planche, 1920 px de large.

L'exploration `--crawl` a relevé 5 pages ; la capture n'en a fait que 3 (accueil, menus, 404). Le rapport d'audit liste 5 pages crawlées.

## Chiffres par page

| Mesure | Accueil | Menus | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contraste à vérifier (axe, needs review) | 22 | 25 | 0 |
| LCP desktop | 132 ms (img) | 108 ms (img) | 44 ms (p) |
| CLS desktop | 0 | 0 | 0 |
| LCP mobile (throttled) | 936 ms (img) | 1412 ms (img) | 240 ms (p) |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 0 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés gl (desktop) | 0 | 0 | 0 |
| Hauteur de page desktop | 5949 px | — | — |
| Poids de la page la plus lourde (audit) | — | — | — |

Réduction des mouvements (`reduced`) : mouvement résiduel `false` et texte caché 0 sur l'accueil et les menus.

Clavier :

| Mesure | Accueil | Menus | 404 |
|---|---|---|---|
| Premier arrêt = lien d'évitement « Aller au contenu » | oui | oui | non (premier arrêt : « la page d'accueil ») |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non |
| Arrêts de tabulation | 12 | 12 | 3 (le dernier : focus quitte la page) |

Survol : 6 cibles testées sur l'accueil et les menus, sans élément couvert ni curseur suiveur. Sur la 404, 2 cibles sans changement au survol (`noHoverChange`).

## Audit (`audit.mjs`)

Lignes FAIL : aucune (0 FAIL).

WARN (4) :
- `menus/` : phrase répétée 2 fois, « Patates douces confites, sésame et pistaches ».
- `devis/` : phrase répétée 2 fois, « Pas d'horaires d'ouverture : chaque prestation se fixe sur devis. ».
- site : pas de `robots.txt`.
- site : pas de `sitemap`.

Le plus lourd : `/toque-chez-vous/raw-skills/chef/`, environ 371 KB (HTML 4, JS 1, CSS 5 gzip, polices 49, images 312).

Notes du rapport : le FPS desktop est mesuré sur rendu logiciel (plancher, pas une mesure matérielle) ; les chiffres mobiles retenus sont ceux en ralentissement CPU x4 et 4G lente.

## Fichiers produits

- Ce fichier : `/home/user/KYW-test-restaurant/sites/toque-chez-vous-raw-skills/QA-revue2.md`
- Journaux : `/home/user/KYW-test-restaurant/.logs/toque-chez-vous-raw-skills-revue2-*.log`
- Aucun fichier source modifié, aucun commit.
