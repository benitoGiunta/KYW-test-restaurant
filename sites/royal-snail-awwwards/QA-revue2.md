# QA revue 2 — royal-snail / awwwards

Build : `scripts/q.sh royal-snail-awwwards-revue2-build` exit 0 (5 pages, sortie `dist/royal-snail/awwwards/`).
Serveur local : `dist` sur 127.0.0.1:4502 (arrêté après les captures).
Captures : `shoot.mjs --crawl --nav` exit 0, 3 dossiers de page.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| home | /home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue2/home/ | /home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue2/home/planche.png |
| royal-snail-item | /home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue2/royal-snail-item/ | /home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue2/royal-snail-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue2/404/ | /home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue2/404/planche.png |

Résumé global : /home/user/KYW-test-restaurant/.shots-royal-snail-awwwards-revue2/summary.json

## Chiffres par page (report.json)

| Mesure | home | royal-snail-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0, contrast à revoir 6) | 0 (serious 0, contrast à revoir 2) | 1 : color-contrast, serious, 2 nœuds (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 96 | 132 | 52 |
| LCP mobile (ms, throttled) | 1068 | 996 | 264 |
| Hauteur desktop / mobile (px) | 7410 / 6451 | 7755 / 5735 | 900 / 844 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments GL cachés | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| FPS scroll desktop / mobile | 60 / 60 | 59 / 60 | 60 / 60 |
| Hover sans changement | 0 | 1 | 2 |
| Clavier : tabulations | 12 | 12 | 3 |
| Clavier : focus sans visibilité / invisible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Mouvement en reduced motion | non | non | non |

Notes des rapports : mesures FPS desktop en rendu logiciel headless (plancher uniquement) ; mobile en ralentissement CPU 4x, slow 4G.

## Audit (audit.mjs, 4 pages crawlées)

- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap »)
- Page la plus lourde : /royal-snail/awwwards/ (~642 KB ; html 5, JS 61 gz, CSS 6 gz, polices 45, images 525)
