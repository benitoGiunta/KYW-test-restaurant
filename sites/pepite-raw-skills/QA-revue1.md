# QA revue 1 — pepite / raw-skills (faits)

Build : `scripts/q.sh pepite-raw-skills-revue1-build` — exit 0, 6 pages, `dist/pepite/raw-skills/`.
Serveur : `dist` sur http://127.0.0.1:4504/pepite/raw-skills/ (arrêté, PID 7496).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-pepite-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-pepite-raw-skills-revue1/home/planche.png` |
| Fiche carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-pepite-raw-skills-revue1/pepite-item/` | `/home/user/KYW-test-restaurant/.shots-pepite-raw-skills-revue1/pepite-item/planche.png` |
| 404 (crawl) | `/home/user/KYW-test-restaurant/.shots-pepite-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-pepite-raw-skills-revue1/404/planche.png` |

Résumé global : `/home/user/KYW-test-restaurant/.shots-pepite-raw-skills-revue1/summary.json`.

Planches : 1920 px de large (4 colonnes de 480 px), 19 images par planche, 13 captures desktop (`d-*`) et 6 mobiles (`m-*`).
Note : `scripts/planche.py` ne lit pas `--largeur` (le `480` est pris pour un fichier et ignoré) ; les planches sont produites avec la largeur par défaut.

## Chiffres par page (summary.json et report.json)

| Mesure | Accueil | Fiche carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast` x2) |
| Contraste à vérifier (axe) | non détaillé | 34 | 0 |
| CLS mobile | 0 | 0 | 0 |
| LCP mobile (ms) | 1204 | 932 | 248 |
| Hero stabilisé (ms) | 2824 | 2400 | 2196 |
| FPS desktop / mobile (scroll) | 60 / 61 | 61 / 61 | 60 / 61 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128x20) |
| Texte caché réduit | 0 | 0 | 0 |
| Focus visible absent | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Changement au survol absent | 0 | 0 | 2 |
| Changement par couleur seule | 0 | 1 | 0 |
| Mouvement au repos | non | non | non |
| Clavier : blocage du focus | non | non | non |

Le lien d'évitement (« Aller au contenu ») est bien le premier arrêt clavier sur l'accueil et la fiche, mais `skipLinkFirst` vaut `false` dans summary.json : à vérifier dans le détail du champ avant de conclure.

## Audit (audit.mjs)

- 5 pages explorées, poids de la page la plus lourde : ~674 KB (`/pepite/raw-skills/`).
- **0 FAIL, 2 WARN** :
  - WARN site : pas de `robots.txt`
  - WARN site : pas de `sitemap`

## Remarques de périmètre

- Le crawl a aussi capturé une page 404 (`__shoot-missing-page-…`) ; elle figure dans les captures et l'audit ne la prend pas en compte dans les 5 pages explorées.
- Aucun fichier source modifié, aucun commit.
