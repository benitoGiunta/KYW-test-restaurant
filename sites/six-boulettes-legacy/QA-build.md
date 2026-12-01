# QA build : six-boulettes / legacy (passe build, phase test)

Faits seulement. Build : `scripts/q.sh six-boulettes-legacy-build-build` exit 0, sortie `dist/six-boulettes/legacy/`.
Serveur local : port 4503 (arrêté après usage). Pages crawlées : `/six-boulettes/legacy/` et `/six-boulettes/legacy/carte/` (+ 404).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/six-boulettes/legacy/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-legacy-build/home/planche.png` |
| Carte `/six-boulettes/legacy/carte/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-legacy-build/six-boulettes-item/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-legacy-build/six-boulettes-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-six-boulettes-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-six-boulettes-legacy-build/404/planche.png` |

Résumé des captures : `/home/user/KYW-test-restaurant/.shots-six-boulettes-legacy-build/summary.json`.
Accueil : 19 fichiers PNG d-* / k-* / m-* (scroll, transition, retour, focus clavier).

## Chiffres par page (report.json / summary.json)

| Page | Erreurs console | Requêtes en échec | Débordement X (desk/mob) | Cibles tactiles petites | LCP desktop / mobile (ms) | CLS desktop / mobile | FPS desk / mob | Violations axe sérieuses | Skip link en premier | Focus invisible | Hover sans changement | colorOnly |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | non / non | 0 | 64 / 2928 | 0 / 0 | 60 / 61 | 0 | non | 0 | 2 | 5 |
| Carte | 0 | 0 | non / non | 0 | 60 / 816 | 0 / 0 | 61 / 61 | 0 | non | 0 | 2 | 2 |
| 404 | 0 | 0 | non / non | 1 | 32 / 216 | 0 / 0 | 60 / 61 | 1 (color-contrast x2) | non | 0 | 2 | 0 |

Autres champs relevés, identiques sur les 3 pages : `noVisibleFocus` 0, `overflow` false, `idleMotion` false, `movingReduced` false, `hiddenTextReduced` 0, `heroSettledMs` 2323 (accueil), 2204 (carte), 2167 (404).
Détail : accueil `smallTargets` vide ; 404 `smallTargets` = « la page d'accueil 128x20 ».
Axe 404 : `color-contrast` x2.
Clavier : `k-01` à `k-04` produites sur l'accueil (parcours focus) ; `noVisibleFocus` = 0 et `invisibleFocus` = 0 sur les trois pages.

## Audit (`scripts/q.sh six-boulettes-legacy-build-audit`)

- Journal : `/home/user/KYW-test-restaurant/.logs/six-boulettes-legacy-build-audit.log`
- Résultat : **0 FAIL, 8 WARN**
- Poids : page la plus lourde ~1573 KB ; html 4, JS 1 (gz), CSS 5 (gz), fonts 127, images 1437.
- WARN :
  1. `/six-boulettes/legacy/` : phrase répétée 5x « 11:45 à 14:00 et 17:45 à 20:00 »
  2. `/six-boulettes/legacy/carte/` : titre de 75 caractères (limite 70)
  3. site : pas de robots.txt
  4. site : pas de sitemap
  5. `/six-boulettes/legacy/` : police ttf/otf livrée (ultra-400.ttf)
  6. `/six-boulettes/legacy/` : police ttf/otf livrée (chivo-400.ttf)
  7. `/six-boulettes/legacy/carte/` : police ttf/otf livrée (ultra-400.ttf)
  8. `/six-boulettes/legacy/carte/` : police ttf/otf livrée (chivo-400.ttf)

Note : `scripts/planche.py` n'accepte pas les options `--colonnes` et `--largeur` (message « ignoré » dans le journal) ; les planches ont été produites en 4 colonnes de 480 px (1920 px de large, 5280 px de haut), 19 images chacune.
