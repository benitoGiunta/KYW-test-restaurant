# QA revue1 : grill-des-amis / raw-skills

Faits extraits des report.json, sans analyse de design. Site servi sur http://127.0.0.1:4504/grill-des-amis/raw-skills/ (dist/ construit sans erreur, exit 0).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/grill-des-amis/raw-skills/` | /home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-revue1/home/ | /home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-revue1/home/planche.png |
| Carte `/carte/` | /home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-revue1/grill-des-amis-item/ | /home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-revue1/grill-des-amis-item/planche.png |
| Sonde 404 `/__shoot-missing-page-…` | /home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-revue1/404/ | /home/user/KYW-test-restaurant/.shots-grill-des-amis-raw-skills-revue1/404/planche.png |

La page `/maison/` apparaît dans le crawl de l'audit (page la plus lourde, ~496 KB) mais n'a pas de dossier de captures : le shoot a produit 3 dossiers seulement.

## Chiffres par page

| Mesure | Accueil | Carte | Sonde 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 (contraste à vérifier : 20) | 0 (contraste à vérifier : 5) | 1 règle, 2 nœuds (`color-contrast`, sérieux) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 132 | 96 | 32 |
| LCP mobile (ms, throttlé) | 968 | 940 | 224 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants (offenders) | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil », 128x20) |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| FPS défilement desktop / mobile | 61 / 61 | 60 / 60 | 60 / – |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Mouvement réduit : texte caché / animation | 0 / non | 0 / non | 0 / non |

Détail des violations :
- Sonde 404 : `.kyw-footer__note` et un `span`, couleur #6b787d sur #fbfaf8, ratio 4.36:1 (seuil 4.5:1).

Notes des rapports : le FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure réelle). Le mobile est à 4x de ralentissement CPU et 4G lente ; les chiffres mobile sont ceux qui comptent.

## Audit (audit.mjs)

Résultat : 0 FAIL, 3 WARN. 4 pages crawlées, page la plus lourde `/grill-des-amis/raw-skills/maison/` (~496 KB ; images 454 KB, polices 31 KB, CSS 6 KB gz, JS 1 KB gz).

WARN :
- `/grill-des-amis/raw-skills/` : 2 tirets em/en dans le texte visible.
- site : pas de robots.txt.
- site : pas de sitemap (le build a pourtant écrit `sitemap-index.xml` dans dist/, voir le journal de build).

Pas de FAIL à reporter.
