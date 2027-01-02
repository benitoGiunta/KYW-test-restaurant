# QA revue 2 : le-royal / raw-skills

Faits mesurés sur le build `sites/le-royal-raw-skills` (dist servi sur 127.0.0.1:4504, serveur arrêté ensuite).
Aucun fichier source modifié, aucun commit.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/le-royal/raw-skills/`) | /home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue2/home/ | /home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue2/home/planche.png |
| le-royal-item (`/le-royal/raw-skills/carte/`) | /home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue2/le-royal-item/ | /home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue2/le-royal-item/planche.png |
| 404 (`/__shoot-missing-page-…`) | /home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue2/404/ | /home/user/KYW-test-restaurant/.shots-le-royal-raw-skills-revue2/404/planche.png |

Rapport par page : `report.json` dans chaque dossier. Le crawl de l'audit a trouvé 4 pages (dont `/la-place/` et `/infos/`) ; le shoot n'en a capturé que 3.

## Chiffres par page

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations sérieuses | 0 | 0 | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : contraste à vérifier | 6 | 1 | 0 |
| LCP desktop | 88 ms (img.photo) | 76 ms (img.photo) | 36 ms (p) |
| LCP mobile | 1 208 ms (img.photo) | 1 816 ms (img.photo) | 228 ms (p) |
| CLS desktop | 0 | 0 | 0 |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Éléments cachés (glHidden) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 8 / 8 | 8 / 8 | 1 / 1 |
| FPS au scroll desktop / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Réduit le mouvement : texte caché, mouvement | 1 texte caché, mouvement non | 0, non | 0, non |
| Clavier : focus invisible ou absent | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol sans changement | aucun | aucun | 2 (h-01, h-02 : liens du pied de page) |

Parcours clavier : home 12 arrêts, carte 12 arrêts, sans blocage. Sur la 404, le focus sort de la page après 2 arrêts.

## Audit (audit.mjs)

Résultat : **0 FAIL, 7 WARN**.

WARN :
1. `/le-royal/raw-skills/` : 2 tirets em/en dans le texte visible
2. `/le-royal/raw-skills/carte/` : 2 tirets em/en dans le texte visible
3. `/le-royal/raw-skills/carte/` : phrase répétée 2 fois : « Desserts (suggestions vues en photo, à confirmer) »
4. `/le-royal/raw-skills/la-place/` : 4 tirets em/en dans le texte visible
5. `/le-royal/raw-skills/infos/` : 4 tirets em/en dans le texte visible
6. site : pas de robots.txt
7. site : pas de sitemap

Poids de la page la plus lourde : `/le-royal/raw-skills/carte/`, environ 837 KB (images 783 KB, polices 40 KB, CSS 5 KB gz, JS 1 KB gz).

## Build

Build réussi (exit 0), 5 pages construites en 781 ms.
