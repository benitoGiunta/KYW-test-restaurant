# QA revue 2 : avocat-buy / portfolio (avocat-v1)

Faits uniquement. Build : `dist/avocat-buy/portfolio/` (19 pages, exit 0). Serveur local 127.0.0.1:4501, arrêté après usage.

## Pages capturées

Le shoot (`--crawl --nav`) a produit 3 dossiers de captures. L'audit a crawlé 18 pages.

| Page | Dossier de captures | Planche |
|---|---|---|
| `/avocat-buy/portfolio/` (accueil) | `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue2/home/planche.png` |
| `/avocat-buy/portfolio/matieres/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue2/avocat-buy-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue2/avocat-buy-item/planche.png` |
| Page 404 (`__shoot-missing-page-*`) | `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue2/404/planche.png` |

Chaque planche a été générée avec `scripts/planche.py` (19 images, 1920 x 5280 px). Les options `--colonnes 4 --largeur 480` ont été lues comme des fichiers ignorés (journal `.logs/avocat-buy-portfolio-revue2-planche-*.log`), la planche est sortie malgré tout.

## Chiffres par page

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (`color-contrast`, impact serious, 2 nœuds) |
| Axe : contrastNeedsReview | 137 | 59 | 0 |
| LCP desktop (ms, élément) | 104 (img) | 72 (h1) | 40 (p) |
| LCP mobile (ms, élément) | 2056 (img) | 912 (span.ligne__detail) | 200 (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0,001 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments en débordement desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (lien 128x20) |
| Focus clavier : piège (stuck) | non | non | non |
| Focus clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus clavier : skipLinkFirst | false | false | false |
| Éléments WebGL cachés | 0 | 0 | 0 |

Ordre de tabulation (accueil, début) : « Aller au contenu », « Dossier Buy », « Matières », « L’avocat », « Honoraires », « Publications », « Contact », téléphone, « Ouvrir un dossier ». Sur la page 404, le focus sort de la page à la fin du parcours (`body: focus left the page`).

Le champ `skipLinkFirst` vaut `false` sur les trois pages alors que le premier arrêt est le lien « Aller au contenu ». La valeur brute du rapport est reportée telle quelle.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 5 WARN**. Journal : `.logs/avocat-buy-portfolio-revue2-audit.log`.

1. WARN `/avocat-buy/portfolio/` : phrase répétée 2 fois : « TVA de 21 % en sus ; frais et débours comptés séparément ; facturation »
2. WARN `/avocat-buy/portfolio/honoraires/` : même phrase répétée 2 fois
3. WARN `/avocat-buy/portfolio/publications/` : 12 tirets cadratins ou demi-cadratins dans le texte visible
4. WARN site : pas de robots.txt (le fichier `dist/avocat-buy/portfolio/robots.txt` existe pourtant dans le build)
5. WARN site : pas de sitemap (le build contient `sitemap-index.xml` et `sitemap-0.xml`)

## Notes

- Le serveur 4501 n'a pas été trouvé en cours d'exécution à la fin ; aucun processus `port 4501` ne subsiste.
- Aucun fichier source modifié, aucun commit.
