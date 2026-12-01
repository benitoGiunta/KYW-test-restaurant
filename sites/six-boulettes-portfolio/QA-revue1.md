# QA revue 1 — six-boulettes / portfolio (faits, sans analyse de design)

Build : `scripts/q.sh six-boulettes-portfolio-revue1-build` exit 0 (6 pages, sortie `dist/six-boulettes/portfolio/`).
Serveur de test : `http://127.0.0.1:4501/six-boulettes/portfolio/` (arrêté après les captures).
Crawl shoot : 2 dossiers de page seulement (home, six-boulettes-item = /carte/) + 404 ; audit : 5 pages explorées.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home (/six-boulettes/portfolio/) | /home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue1/home/ | /home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue1/home/planche.png |
| carte (/carte/) | /home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue1/six-boulettes-item/ | /home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue1/six-boulettes-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue1/404/ | /home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue1/404/planche.png |

Résumé des captures : /home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue1/summary.json

## Chiffres par page (report.json)

| Indicateur | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0,001 | 0 / 0 |
| LCP desktop (ms) | 172 (span.loader__name) | 56 (span.loader__name) | 32 (p) |
| LCP mobile (ms) | 948 (p.hero__baseline) | 964 (p.lead) | 228 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles < 24 px desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| FPS scroll desktop (headless) / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Mouvement réduit (reduced.moving) | false | false | false |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | non | non |
| Survol sans changement visuel | 4 sur 6 cibles | 5 sur 7 cibles | 2 sur 2 cibles |
| Mouvement au repos (idleMotion) | true | false | false |

Note du rapport : les FPS desktop sont ceux d'un GPU logiciel headless (plancher, non mesure matérielle) ; les chiffres mobiles sont ceux à retenir (4x ralentissement CPU, 4G lente).

## Audit (audit.mjs, http://127.0.0.1:4501/six-boulettes/portfolio/)

- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap » sur le site servi en local)
- Poids de la page la plus lourde (/six-boulettes/portfolio/) : ~801 KB ; html 7, JS 62 (gz), CSS 6 (gz), fonts 88, images 638 (unité non précisée par l'audit)
