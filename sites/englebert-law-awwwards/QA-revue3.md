# QA revue 3 : englebert-law, variante awwwards (avocat-v1)

Build : `scripts/q.sh englebert-law-awwwards-revue3-build` (exit 0, `dist/englebert-law/awwwards/`).
Serveur : `http://127.0.0.1:4502/englebert-law/awwwards/`. Journaux : `.logs/englebert-law-awwwards-revue3-*.log`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/englebert-law/awwwards/`) | `/home/user/KYW-test-restaurant/.shots-englebert-law-awwwards-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-englebert-law-awwwards-revue3/home/planche.png` |
| Matières (`/englebert-law/awwwards/matieres/`) | `/home/user/KYW-test-restaurant/.shots-englebert-law-awwwards-revue3/englebert-law-item/` | `/home/user/KYW-test-restaurant/.shots-englebert-law-awwwards-revue3/englebert-law-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `/home/user/KYW-test-restaurant/.shots-englebert-law-awwwards-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-englebert-law-awwwards-revue3/404/planche.png` |

Le crawl de l'audit a trouvé 6 pages ; seules 3 pages ont été capturées par `shoot.mjs --crawl --nav` (voir Limites).

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (toutes) | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe contrastNeedsReview | 16 | 8 | 0 |
| LCP desktop (ms) | 52 | 96 | 24 |
| LCP mobile (ms) | 888 | 856 | 204 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles < seuil desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Survol : cibles / sans changement / changement couleur seule | 7 / 0 / 2 | 7 / 0 / 3 | 2 / 2 / 0 |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Chargement (load) desktop / mobile (ms) | 67 / 2075 | 63 / 2323 | 12 / 395 |
| Première image stable desktop / mobile (ms) | 2213 / 4033 | 2244 / 4278 | 2121 / 2312 |
| WebGL activé | non | non | non |

Détail des points notables :
- 404, axe color-contrast : `.kyw-footer__note` et un `span` en `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
- 404, cible tactile trop petite : lien « la page d'accueil », 128 x 20 px, sur desktop et mobile.
- Accueil et Matières : 16 et 8 contrôles axe classés « à vérifier » (contrastNeedsReview), non comptés comme violations.

## Audit (`audit.mjs`)

- Résultat : `0 FAIL, 2 WARN`.
- WARN (site) : « no robots.txt » ; « no sitemap ».
- Page la plus lourde : `/englebert-law/awwwards/matieres/`, environ 503 KB (html 4, JS 60 gz, CSS 4 gz, polices 91, images 344).

## Limites

- Les captures ne couvrent que 3 des 6 pages trouvées par l'audit. Les 3 autres ne sont pas capturées dans ce run.
- Les FPS desktop viennent d'un rendu logiciel headless : ce sont des planchers, non des mesures matérielles (note du rapport).
- Aucun fichier source modifié, aucun commit.
