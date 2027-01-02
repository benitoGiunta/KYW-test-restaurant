# QA revue 2 : sushi-world-namur / raw-skills

Faits uniquement. Serveur local dist/ sur http://127.0.0.1:4504/sushi-world-namur/raw-skills/ (arrêté après usage). Build : exit 0, 5 pages construites.

## Captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /sushi-world-namur/raw-skills/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-revue2/home/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-revue2/home/planche.png |
| Carte | /sushi-world-namur/raw-skills/carte/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-revue2/sushi-world-namur-item/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-revue2/sushi-world-namur-item/planche.png |
| 404 | /__shoot-missing-page | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-revue2/404/ | /home/user/KYW-test-restaurant/.shots-sushi-world-namur-raw-skills-revue2/404/planche.png |

Le crawl de l'audit a trouvé 4 pages (accueil, carte, maison, infos). Les pages maison et infos n'ont pas de dossier de captures : le shoot a produit 3 dossiers (accueil, carte, 404).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 règle : color-contrast (serious), 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1) |
| CLS mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP mobile / desktop (ms) | 1020 / 124 | 1016 / 120 | 252 / 52 |
| Débordement horizontal mobile / desktop | non / non | non / non | non / non |
| Éléments débordants mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites mobile / desktop | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés mobile (glHidden) | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |

Le troisième nombre de la liste `a11y` (21 accueil, 45 carte, 0 sur 404) est lu comme un compte de règles passées ; le rapport ne le libelle pas explicitement.

## Audit (audit.mjs)

Résultat : 0 FAIL, 16 WARN.

Détail des WARN :
- Accueil : 2 tirets cadratins ou demi-cadratins dans le texte visible.
- Carte : 3 tirets cadratins ou demi-cadratins ; 9 phrases répétées 2 fois (prix des rolls : Sakura roll, Budda Roll, Tiger Roll Poulet, Tiger Roll Tempura, Dynamite Roll, Fuji Roll, Ozaka Roll, Tiger Roll saumon grillé) ; « Allergènes : produit laitier, œuf, céréale, sésame, poisson. » répétée 3 fois.
- Maison : 2 tirets cadratins ou demi-cadratins.
- Infos : 9 tirets cadratins ou demi-cadratins ; « Rue de la Monnaie 12, 5000 Namur » répétée 2 fois.
- Site : pas de robots.txt ; pas de sitemap.

Poids de la page la plus lourde (accueil) : environ 548 Ko ; 6 HTML, 1 JS (gz), 6 CSS (gz), 34 polices, 500 images.
