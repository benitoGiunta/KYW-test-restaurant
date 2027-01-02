# QA build : li-micougni / raw-skills (passe build, phase test)

Serveur : `dist/` servi sur http://127.0.0.1:4504/li-micougni/raw-skills/ (arrêté après la passe).
Build : exit 0, 5 pages construites (journal `.logs/li-micougni-raw-skills-build-build.log`).

## Pages capturées

| Page | URL | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /li-micougni/raw-skills/ | `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-build/home/` | `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-build/home/planche.png` |
| Carte | /li-micougni/raw-skills/carte/ | `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-build/li-micougni-item/` | `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-build/li-micougni-item/planche.png` |
| Page 404 (atteinte par le crawl) | /__shoot-missing-page-… | `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-build/404/` | `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-build/404/planche.png` |

Résumé des captures : `/home/user/KYW-test-restaurant/.shots-li-micougni-raw-skills-build/summary.json`.
Les planches ont été produites (19 images chacune, 1920 x 5280 px) ; `planche.py` a signalé « ignoré » pour les valeurs `4`, `480` de `--colonnes`/`--largeur`, ce qui indique que ces options ne sont pas lues par le script.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 1 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 0 (1 règle : color-contrast, 2 nœuds) |
| Axe contrastNeedsReview | 32 | 31 | — |
| CLS desktop | 0 | 0.001 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP desktop (ms) | 124 | 84 | 52 |
| LCP mobile (ms) | 976 | 988 | 248 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments GL cachés desktop | 0 | 0 | 0 |
| Clavier : focus invisible / focus sans indicateur visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non (focus quitte la page après « Réalisé par ») |

Détails utiles :
- Carte, erreur console : `[desktop] pageerror: Transition was aborted because of invalid state. ViewTransition opt-in disabled`
- 404, axe color-contrast : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4.36:1, seuil 4.5:1)
- Accueil, ordre de tabulation : « Aller au contenu », « Li Micougni », « La carte », « La maison », « Infos et accès », « Réserver », …
- Les valeurs FPS de scroll et les notes du rapport indiquent que le FPS desktop est mesuré sur GPU logiciel (plancher, non représentatif) et que le mobile est à 4x de ralentissement CPU.

## Audit (`audit.mjs`)

4 pages crawlées, poids le plus lourd : /li-micougni/raw-skills/carte/ (~1122 KB).
Résultat : **0 FAIL, 4 WARN**.

Lignes WARN :
- `/li-micougni/raw-skills/` : phrase répétée 2x : « Du mardi 17 h au dimanche 17 h, fermé le lundi. »
- `/li-micougni/raw-skills/infos/` : même phrase répétée 2x
- `site` : pas de robots.txt
- `site` : pas de sitemap

Journal complet : `/home/user/KYW-test-restaurant/.logs/li-micougni-raw-skills-build-audit.log`.
