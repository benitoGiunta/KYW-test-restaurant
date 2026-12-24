# QA revue 1 — themis-ambre legacy (avocat-v1)

Serveur local : `dist/` servi sur http://127.0.0.1:4517/themis-ambre/legacy/ (arrêté après la QA).
Build : `scripts/q.sh themis-ambre-legacy-revue1-build` — exit 0, 14 pages, `dist/themis-ambre/legacy/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/themis-ambre/legacy/`) | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-revue1/home/planche.png` |
| Cabinet (`/cabinet/`, gabarit fiche) | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-revue1/themis-ambre-item/` | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-revue1/themis-ambre-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-revue1/404/` (pas de report.json) | `/home/user/KYW-test-restaurant/.shots-themis-ambre-legacy-revue1/404/planche.png` |

Note : le shoot ne capture que 3 gabarits (accueil, fiche, 404). Aucun fichier `m-*.png` n'a été produit ; les chiffres mobiles viennent de `report.json`. `planche.py` a traité `--colonnes` et `--largeur` comme des fichiers (argument ignoré), planches générées avec les valeurs par défaut.

## Chiffres (report.json)

| Mesure | Accueil | Cabinet (fiche) |
|---|---|---|
| Erreurs console | 0 | 0 |
| Requêtes en échec | 0 | 0 |
| Violations axe | 0 | 0 |
| LCP desktop (ms) | 340 (h1) | 348 |
| CLS desktop | 0,016 | 0,005 |
| LCP mobile (ms, 4x CPU, slow 4G) | 820 (p.lead) | 660 |
| CLS mobile | 0,036 | 0,004 |
| Débordement horizontal desktop / mobile | non / non | non / non |
| Éléments cachés (texte masqué en mouvement réduit) | 0 | 0 |
| Cibles tactiles trop petites | 0 / 0 | 0 / 0 |
| Fps scroll desktop / mobile | 61 / 61 | 60 / 60 |
| Clavier : focus invisible / focus non visible / piège | 0 / 0 / non | 0 / 0 / non |
| Lien d'évitement en premier | non | non |

Hauteur de page : desktop 4 759 px, mobile 6 350 px (accueil).

## Audit (audit.mjs)

- Pages explorées : 13 (heaviest : `/themis-ambre/legacy/`, ~607 KB).
- Lignes FAIL : **0**.
- Lignes WARN : **150**. Catégories observées : polices livrées en TTF/OTF (format woff2 suggéré) sur les pages `cabinet/informations-legales/` et `cabinet/deontologie/`, et poids des polices (435 KB, variable font, subset).

## Journaux

Dans `/home/user/KYW-test-restaurant/.logs/` : `themis-ambre-legacy-revue1-build.log`, `-shoot.log`, `-audit.log`, `-planche-*.log`.

Erreurs d'outillage rencontrées : (1) premier serveur lancé sur 4503 mais `serve.mjs` a écouté sur 4517 ; le premier audit a échoué (exit 7) et a été relancé sur 4517 ; (2) la première capture, faite sur 4503, est remplacée par celle du 4517.
