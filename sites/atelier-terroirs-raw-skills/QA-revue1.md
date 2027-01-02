# QA revue 1 : atelier-terroirs / raw-skills

Build : OK (exit 0, 5 pages). Serveur statique port 4504 arrêté après la capture.
URL testée : http://127.0.0.1:4504/atelier-terroirs/raw-skills/ (4 pages explorées par l'audit).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| accueil (home) | /home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue1/home/ | /home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue1/home/planche.png |
| atelier-terroirs-item | /home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue1/atelier-terroirs-item/ | /home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue1/atelier-terroirs-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue1/404/ | /home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue1/404/planche.png |

## Chiffres (report.json)

| Mesure | home | atelier-terroirs-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, impact serious) |
| Contraste à vérifier (axe) | 4 | 0 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 52 | 48 | 44 |
| LCP mobile (ms) | 920 | 1336 | 216 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments cachés (glHidden) desktop | aucun | aucun | aucun |
| FPS scroll desktop / mobile | 60 / 60 | 61 / 60 | 60 / 61 |
| Navigation clavier | non bloquée | non bloquée | non bloquée ; pas de lien d'évitement en premier (skipLinkFirst false) |

Détail des points relevés :
- 404 : contraste insuffisant (color-contrast). Cible trop petite : « la page d'accueil », 128x20 px.
- home : 4 éléments signalés « contraste à vérifier » (non comptés comme violations).

## Audit (audit.mjs)

Résultat : 0 FAIL, 6 WARN.
- WARN accueil `/atelier-terroirs/raw-skills/` : 5 tirets em/en dans le texte visible.
- WARN `/carte/` : 5 tirets em/en.
- WARN `/atelier/` : 5 tirets em/en.
- WARN `/infos/` : 11 tirets em/en.
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap (le build a pourtant écrit sitemap-index.xml dans dist ; à vérifier côté déploiement).

Poids de la page la plus lourde : /atelier/ (~509 KB, 455 images).

Logs : .logs/atelier-terroirs-raw-skills-revue1-{build,shoot,audit}.log
