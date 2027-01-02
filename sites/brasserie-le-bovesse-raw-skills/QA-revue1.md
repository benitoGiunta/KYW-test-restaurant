# QA revue 1 : brasserie-le-bovesse / raw-skills

Site construit : `sites/brasserie-le-bovesse-raw-skills/` (build OK, exit 0, 5 pages construites).
Serveur local : `http://127.0.0.1:4504/brasserie-le-bovesse/raw-skills/` (arrêté après la passe).
Source des chiffres : `report.json` de chaque dossier de captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/brasserie-le-bovesse/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-revue1/home/planche.png` |
| Carte (`/brasserie-le-bovesse/raw-skills/carte/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-revue1/brasserie-le-bovesse-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-revue1/brasserie-le-bovesse-item/planche.png` |
| Page 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-raw-skills-revue1/404/planche.png` |

Note : `audit.mjs` a crawlé 4 pages (dont `/brasserie-le-bovesse/raw-skills/maison/`, page la plus lourde, ~1252 KB) ; `shoot.mjs` n'a produit que 3 dossiers de captures. La page `maison/` n'a pas de capture dans cette passe.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console / page | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 2 nœuds `color-contrast` (serious 1) |
| Axe : contrast à vérifier | 7 | 3 | 0 |
| CLS desktop / mobile | 0 / 0 | 0.01 / 0 | 0 / 0 |
| LCP desktop (ms) | 84 | 68 | 48 |
| LCP mobile (ms, throttlé) | 904 | 888 | 236 |
| Débordement horizontal | non | non | non |
| Éléments hors cadre (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 (lien « la page d'accueil » 128x20) |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Hauteur page desktop / mobile (px) | 3423 / 3804 | 6280 / 3872 | 900 / 844 |
| Clavier : focus sans style visible | 0 | 0 | 0 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : premier arrêt = lien d'évitement | non | non | non |

Détail des violations axe (404) : `.kyw-footer__note` et `span`, couleur `#6b787d` sur `#fbfaf8`, 4.36:1 (seuil 4.5:1).

## Audit (`audit.mjs`)

Résultat : 0 FAIL, 2 WARN.
- WARN site : pas de `robots.txt`
- WARN site : pas de `sitemap`

Le build signale pourtant `sitemap-index.xml` créé dans `dist` : l'audit ne le voit pas (à vérifier).

## Lignes FAIL

Aucune.
