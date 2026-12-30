# QA revue 1 : bergerie-lives / raw-skills (captures, audit)

Passe : revue1 · Phase : test · Build : `node scripts/build-site.mjs sites/bergerie-lives-raw-skills` (exit 0, 6 pages)
Serveur local : `dist/` servi sur http://127.0.0.1:4504/bergerie-lives/raw-skills/ (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bergerie-lives/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-bergerie-lives-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-bergerie-lives-raw-skills-revue1/home/planche.png` |
| Séjourner `/bergerie-lives/raw-skills/sejourner/` | `/home/user/KYW-test-restaurant/.shots-bergerie-lives-raw-skills-revue1/bergerie-lives-item/` | `/home/user/KYW-test-restaurant/.shots-bergerie-lives-raw-skills-revue1/bergerie-lives-item/planche.png` |
| 404 (page inconnue) | `/home/user/KYW-test-restaurant/.shots-bergerie-lives-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-bergerie-lives-raw-skills-revue1/404/planche.png` |

Le crawl a trouvé 5 pages ; les captures couvrent les 3 types ci-dessus (accueil, une page intérieure, 404).

## Chiffres par page (report.json)

| Mesure | Accueil | Séjourner | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, impact sérieux | 0 | 0 | 1 règle : `color-contrast` (2 nœuds) |
| Axe, « needs review » contraste | 34 | 21 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 120 (img) | 96 (img) | 48 (p) |
| LCP mobile (ms, élément) | 1308 (img) | 1572 (img) | 260 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 2 / 3 | 2 / 3 | 1 / 1 |
| Chargement desktop / mobile (ms) | 55 / 2000 | 55 / 1496 | 29 / 420 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus non visible / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Texte masqué (réduction de mouvement) | 1 | 1 | 0 |
| Mouvement en réduction de mouvement | non | non | non |

Détail des violations et cibles :
- Axe `color-contrast` (404 uniquement) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1, seuil 4,5:1. Même constat sur la page 404 et dans son rapport.
- Cibles tactiles petites (accueil et Séjourner, desktop) : `0493 86 10 29` (110×20) et `labergeriedelives@gmail.` (223×20).
- Cible tactile petite (404) : « la page d'accueil » (128×20).
- Notes du rapport : les FPS desktop sont mesurés sur rendu logiciel headless (plancher, pas une mesure matérielle) ; le mobile est à 4× de ralentissement CPU, 4G lente.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 4 WARN**, 5 pages crawlées, poids de la page la plus lourde : ~706 KB (images 653 KB).

WARN :
- `/bergerie-lives/raw-skills/infos/` : phrase répétée 2 fois, « Rue de Mosanville 100 5101 Lives-sur-Meuse (Namur) ».
- `/bergerie-lives/raw-skills/infos/` : phrase répétée 2 fois, « Pour les horaires, contactez le domaine par téléphone ou par e-mail. »
- site : pas de `robots.txt`.
- site : pas de `sitemap`.

Note : le `sitemap-index.xml` est bien produit par le build dans `dist/`, mais l'audit ne le trouve pas à la racine du préfixe servi (fait constaté, non analysé).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit. Seuls ont été écrits : ce fichier, les captures `.shots-bergerie-lives-raw-skills-revue1/`, et les journaux `.logs/`.
