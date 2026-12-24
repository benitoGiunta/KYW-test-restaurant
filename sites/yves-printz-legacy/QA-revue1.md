# QA revue1 : yves-printz / legacy (faits, sans analyse de design)

Build : `scripts/q.sh yves-printz-legacy-revue1-build` exit 0 (9 pages construites, `dist/yves-printz/legacy/`).
Serveur : port 4503, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/yves-printz/legacy/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-revue1/home/planche.png` |
| Article `/nos-valeurs/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-revue1/yves-printz-item/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-revue1/yves-printz-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-yves-printz-legacy-revue1/404/planche.png` |

Planches : 1920 × 5280 px, 19 images chacune. Le script `planche.py` affiche « ignoré 4 » et « ignoré 480 » (les valeurs de `--colonnes` et `--largeur` sont aussi lues comme fichiers) ; les options sont tout de même appliquées (1920 = 4 × 480).

Le crawl de l'audit trouve 7 pages ; `shoot.mjs` n'en a capturé que 3 (accueil, `nos-valeurs`, 404).

## Chiffres par page (report.json)

| Métrique | Accueil | nos-valeurs | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 règle sérieuse : `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1) |
| CLS desktop / mobile | 0,001 / 0,002 | 0,001 / 0,001 | 0 / 0 |
| LCP desktop / mobile (ms) | 384 (img) / 736 (img) | 340 (img) / 640 (img) | 40 (p) / 224 (p) |
| Débordement horizontal | non / non | non / non | non / non |
| Éléments cachés (texte caché, reduced motion) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil », 128 × 20) |
| Clavier : saut au contenu en premier | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Survol sans changement | 0 | 0 | 2 (liens « la page d'accueil » et « Réalisé par ») |
| Animation en mouvement (reduced motion) | non | non | non |
| FPS scroll desktop / mobile | 60 / 60 | 61 / 60 | 60 / 61 |
| Titre h1 | « Cabinet d’avocat Yves Printz » | « Nos valeurs » | « Page introuvable » |

Remarques du rapport : le FPS desktop est mesuré en rendu logiciel (plancher, non représentatif) ; le mobile est en CPU 4× ralenti et 4G lente.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 51 WARN** (sur le crawl de 7 pages).
- Poids de la page la plus lourde (`/yves-printz/legacy/`) : ~686 Ko ; HTML 3, JS 1 (gz), CSS 5 (gz), polices 467 Ko, images 210.
- WARN (exemples tirés des 20 dernières lignes du journal, `.logs/yves-printz-legacy-revue1-audit.log` pour la liste complète) :
  - polices `.ttf` embarquées (`ttf/otf font shipped`, 4 fichiers) sur `contact`, `mentions-legales`, `nos-honoraires` : utiliser woff2 ;
  - `fonts 467 KB (fewer weights, variable font, subset)` sur `nos-avocats`, `nos-honoraires`, `contact`, `mentions-legales`.
