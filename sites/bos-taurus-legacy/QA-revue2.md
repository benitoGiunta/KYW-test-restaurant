# QA revue 2 : bos-taurus / legacy (captures, faits)

Serveur : `dist/` servi sur `http://127.0.0.1:4503/bos-taurus/legacy/` (arrêté après la passe).
Build : `scripts/q.sh bos-taurus-legacy-revue2-build` exit 0 (journal `.logs/bos-taurus-legacy-revue2-build.log`).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/bos-taurus/legacy/` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-revue2/home/` (35 fichiers, dont `report.json`) | `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-revue2/home/planche.png` (14 images) |
| 404 `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-revue2/404/` (28 fichiers, dont `report.json`) | `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-revue2/404/planche.png` (19 images) |

Résumé global : `/home/user/KYW-test-restaurant/.shots-bos-taurus-legacy-revue2/summary.json`.

## Chiffres par page (report.json)

| Indicateur | Accueil | 404 |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Débordement horizontal | false | false |
| Cibles tactiles petites | 0 | 1 |
| Violations axe (sérieuses) | 0 | 1 (`color-contrast` x2) |
| Needs review axe (contraste) | 11 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 |
| LCP bureau (ms, élément) | 120 (img) | 36 (p) |
| LCP mobile (ms, élément) | 1144 (img) | 276 (p) |
| FPS bureau / mobile | 61 / 61 | 60 / 60 |
| Premier écran stabilisé (ms) | 2590 | 2184 |
| Éléments cachés (mouvement / texte réduit) | 0 / 0 | 0 / 0 |
| Mouvement persistant (réduit) | false | false |
| Focus clavier : sans focus visible / focus invisible / bloqué | 0 / 0 / false | 0 / 0 / false |
| Lien d'évitement en premier | false | false |
| Survol sans changement | 0 sur 7 | 2 sur 2 |
| Survol : cas « couleur seule » (summary) | 6 | 0 |

Détail des violations axe :
- 404 : `color-contrast` (sérieux), 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).

Accueil : aucune violation axe ; 11 contrastes marqués « à vérifier » par axe.

Note du crawl : `--nav` n'a trouvé aucun lien vers une autre page (aucune navigation interne cliquable, un seul HTML dans le site).

## Audit (audit.mjs)

Journal : `.logs/bos-taurus-legacy-revue2-audit.log`. Résultat : **0 FAIL, 4 WARN**.
- WARN : phrase répétée 2x sur `/bos-taurus/legacy/` : « Côte à l’os Rubia Gallega Espagne 130 € le kilo ».
- WARN : phrase répétée 5x sur `/bos-taurus/legacy/` : « 18 h 00 à 22 h 00 ».
- WARN : pas de `robots.txt` (site).
- WARN : pas de `sitemap` (site).

Poids de la page d'accueil : ~674 Ko ; HTML 6, JS 1 (gz), CSS 5 (gz), polices 56, images 606.

## Journaux

- Build : `.logs/bos-taurus-legacy-revue2-build.log`
- Captures : `.logs/bos-taurus-legacy-revue2-shoot.log`
- Audit : `.logs/bos-taurus-legacy-revue2-audit.log`
- Planches : `.logs/bos-taurus-legacy-revue2-planche-home.log`, `.logs/bos-taurus-legacy-revue2-planche-404.log`
- Serveur : `.logs/serve-legacy.log`

Aucun fichier source modifié, aucun commit.
