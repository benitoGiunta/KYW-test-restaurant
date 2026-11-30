# QA build : loco-lunch / awwwards (phase test)

Build : `pnpm build:site` via `scripts/build-site.mjs` : OK (5 pages, 1,71 s). Sortie : `dist/loco-lunch/awwwards/`.
Serveur statique : port 4502, arrêté après les captures.
Journaux : `.logs/loco-lunch-awwwards-build-*.log`.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| home | /home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-build/home/ | /home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-build/home/planche.png |
| loco-lunch-item | /home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-build/loco-lunch-item/ | /home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-build/loco-lunch-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-build/404/ | /home/user/KYW-test-restaurant/.shots-loco-lunch-awwwards-build/404/planche.png |

Le crawl de l'audit compte 4 pages (`/carte/` y figure) ; le shoot n'a produit que les 3 dossiers ci-dessus.

## Chiffres (summary.json et report.json)

| Page | Erreurs console | Requêtes en échec | Violations axe (sérieuses) | Contraste à vérifier | CLS mobile | LCP mobile (ms) | Débordement | Cibles tactiles petites | FPS bureau / mobile | Focus visible absent |
|---|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 | 3 | 0 | 7700 | oui | 8 | 60 / 60 | 0 |
| loco-lunch-item | 0 | 0 | 0 | 2 | 0,002 | 972 | non | 8 | 60 / 60 | 0 |
| 404 | 0 | 0 | 1 (color-contrast, 2 nœuds) | 0 | 0 | 236 | non | 1 | 60 / 60 | 0 |

- Masquage de texte réduit (hiddenTextReduced) : 0 sur les 3 pages. Mouvement réduit (movingReduced) : false sur les 3 pages.
- LCP et CLS bureau : absents des rapports (champs `desktop.lcp` et `desktop.cls` vides).
- Clavier : home, 12 arrêts de tabulation, aucun focus invisible, pas de piège. loco-lunch-item, 12 arrêts, sans focus invisible. 404, 2 arrêts puis « body: focus left the page ». Lien d'évitement en premier : false sur les 3 pages.
- Axe 404 : color-contrast, sérieux, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
- Home : débordement horizontal signalé (overflow = true).

## Audit (audit.mjs)

- Ligne de synthèse : **1 FAIL, 2 WARN**. Poids de la page la plus lourde : ~423 Ko (HTML 4, JS 61 gz, CSS 5 gz, polices 74, images 279).
- FAIL : `/loco-lunch/awwwards/carte/` : le texte de `<h3>` est dupliqué (« T’chin T’chin ») ; déplacer les copies décoratives hors du titre.
- WARN (2) : site sans `robots.txt` ; site sans `sitemap`.
  (Le sitemap est pourtant généré par Astro dans `dist/` pendant le build : à vérifier.)

## Notes

- Captures faites sur les pages atteintes par `--crawl --nav` ; aucun fichier source modifié, aucun commit.
