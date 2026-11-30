# QA revue 2 — royal-snail / legacy (captures)

Build : `dist/royal-snail/legacy/` (7 pages, exit 0). Serveur local 127.0.0.1:4503, arrêté après usage.

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/royal-snail/legacy/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue2/home/planche.png` |
| Nos chambres `/nos-chambres/` (item) | `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue2/royal-snail-item/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue2/royal-snail-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue2/404/planche.png` |

Remarque : la planche a été produite avec les options par défaut de `scripts/planche.py` (1920 px de large, 5280 px de haut, 19 images). Les options `--colonnes 4 --largeur 480` n'ont pas été reconnues (signalées « ignoré » dans le journal).

Audit complet : `/home/user/KYW-test-restaurant/.shots-royal-snail-legacy-revue2/summary.json`. Journal : `.logs/royal-snail-legacy-revue2-audit.log`.

## Chiffres par page (report.json)

| Indicateur | Accueil | Nos chambres | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious : `color-contrast`, 2 nœuds, `.kyw-footer__note` #6b787d sur #fbfaf8 = 4,36:1, seuil 4,5:1) |
| Contrastes à revoir (axe) | 11 | 0 | 0 |
| CLS bureau / mobile | 0,001 / 0 | 0,001 / 0,001 | 0 / 0 |
| LCP bureau / mobile (ms) | 196 / 1032 (mobile : h1) | 112 / 984 | 48 / 236 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles petites bureau / mobile | 1 / 0 | 1 / 0 | 1 / 1 |
| Éléments cachés (mouvement réduit) | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : premier arrêt = lien d'évitement | non (1er arrêt : « Aller au contenu ») | non (1er arrêt : « Aller au contenu ») | non (1er arrêt : « la page d'accueil ») |
| Piège clavier | non | non | non |
| Survol sans changement | 2 | 4 | 2 |
| Survol changeant seulement la couleur | 4 | 2 | 0 |
| FPS défilement bureau (plancher, rendu logiciel) | 60 | — | — |
| Mobile (ralenti) : chargement / stabilisation (ms) | 1726 / 4025 | — | — |

Notes : `skipLinkFirst` est à « false » sur les trois pages alors que le premier arrêt clavier est un lien d'évitement sur les pages d'item et d'accueil (contenu du champ à vérifier). Mouvement réduit : aucun mouvement détecté, aucun texte caché.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 8
  - Phrase répétée 3 fois, « 19 h 00 à 21 h 00 » : accueil, la table du royal snail, contact (3 lignes).
  - Phrase répétée 3 fois, « 12 h 00 à 14 h 00 19 h 00 à 21 h 00 » : accueil, la table du royal snail, contact (3 lignes).
  - Pas de `robots.txt`.
  - Pas de `sitemap`.
- Poids de la page la plus lourde (accueil) : ~485 Ko ; HTML 4 ; JS 1 (gz) ; CSS 5 (gz) ; polices 139 ; images 335.
- 6 pages explorées par le crawl.

## Lignes FAIL

Aucune.
