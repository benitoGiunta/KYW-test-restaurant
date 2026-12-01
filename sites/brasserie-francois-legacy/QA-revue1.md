# QA revue1 — brasserie-francois / legacy (captures)

Build : `sites/brasserie-francois-legacy` → `dist/brasserie-francois/legacy/` (exit 0, 7 pages Astro).
Serveur local : `dist` sur `http://127.0.0.1:4503/brasserie-francois/legacy/` (arrêté ensuite).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/brasserie-francois/legacy/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-legacy-revue1/home/planche.png` |
| Salle de réceptions (`/salle-de-receptions/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-legacy-revue1/brasserie-francois-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-legacy-revue1/brasserie-francois-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-legacy-revue1/404/planche.png` |

Remarque : l'audit a crawlé 6 pages ; la capture (`shoot.mjs --crawl --nav`) a produit 3 dossiers (ci-dessus). Les pages `la-carte`, `brunchs`, `contact`, `reserver` ne sont pas dans les dossiers de captures.

## Chiffres par page (report.json)

| Mesure | Accueil | Salle de réceptions | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop (ms, élément) | 452 (img) | 436 (img) | 48 (p) |
| CLS desktop | 0,121 | 0,065 | 0 |
| LCP mobile (ms, élément) | 856 (h1#h-hero) | 1008 (img) | 220 (p) |
| CLS mobile | 0,131 | 0,07 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Violations axe | 0 | 0 | 1 (color-contrast, sérieux, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Contraste « à vérifier » axe | 41 | 6 | 0 |
| Clavier : premier arrêt = lien d'évitement | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non (focus sort de la page sur le lien « Réalisé par ») |
| Survol : sans changement | 3 | 3 | 2 |
| Survol : changement de couleur seul | 4 | 4 | 0 |
| Mouvement en réduit (éléments en mouvement / texte caché) | 0 / 0 | 0 / 0 | 0 / 0 |

Détail clavier, accueil : premier arrêt « Aller au contenu » (lien d'évitement présent dans la séquence), puis téléphone, marque, nav, « RÉSERVER UNE TABLE » ×2, « VOIR LA CARTE ».

## Audit (audit.mjs)

- Résultat : **0 FAIL, 46 WARN**.
- Aucune ligne FAIL.
- WARN (46 au total ; lignes vues dans la sortie tronquée, journal complet : `.logs/brasserie-francois-legacy-revue1-audit.log`) : polices ttf/otf livrées (au lieu de woff2) sur `brunchs`, `contact`, `reserver` ; « fonts 375 KB (fewer weights, variable font, subset) » sur `la-carte`, `brunchs`, `contact`, `reserver`.
- Poids de la page la plus lourde : `/brasserie-francois/legacy/` ~639 KB (HTML 5, JS 1 gz, CSS 6 gz, polices 375 KB, images 252 KB).
