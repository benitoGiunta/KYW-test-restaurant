# QA revue 2 : brasserie-francois, variante legacy

Faits seulement, extraits des captures et des rapports. Serveur local : `dist/` servi sur 127.0.0.1:4503 (arrêté après usage).

## Captures et planches

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /brasserie-francois/legacy/ | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-legacy-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-legacy-revue2/home/planche.png` (19 images) |
| Salle de réceptions | /brasserie-francois/legacy/salle-de-receptions/ (dossier `brasserie-francois-item`) | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-legacy-revue2/brasserie-francois-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-legacy-revue2/brasserie-francois-item/planche.png` (1 image) |
| 404 | URL inexistante | `/home/user/KYW-test-restaurant/.shots-brasserie-francois-legacy-revue2/404/` (report.json seul, aucune capture PNG) | aucune |

## Chiffres par page (report.json)

| Donnée | Accueil | Salle de réceptions | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 serious, 41 contrastNeedsReview) | 0 (0 serious, 6 contrastNeedsReview) | 1 (color-contrast, serious) |
| LCP desktop / mobile (ms) | 160 (img) / 1000 (h1#h-hero) | 92 (img) / 1336 (img) | 32 (p) / 224 (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : tabulations d'arrêt | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : piège (stuck) | non | non | non |
| Défilement FPS desktop (headless) / mobile | 61 / 61 | non relevé ici | non relevé ici |

Notes : le shoot du site a été relancé deux fois (le premier serveur s'était arrêté). La deuxième passe a produit les captures ci-dessus. Le FPS desktop vient d'un GPU logiciel (plancher, non mesure réelle).

## Audit (audit.mjs)

- Résultat : **0 FAIL**, **10 WARN**.
- Les 8 WARN « sentence repeated » portent sur le bloc horaires (« 10 h 00 à 23 h 00 Repas : 12 h 00 à 15 h 00, 18 h 00 à 23 h 00 » ou « … 23 h 30 … ») répété sur accueil, brunchs, contact et réserver (2 variantes d'horaires).
- WARN site : pas de `robots.txt`, pas de `sitemap`.
- Crawl : 6 pages. Page la plus lourde : `/brasserie-francois/legacy/` (~331 KB ; HTML 5, JS 1 gz, CSS 6 gz, polices 67, images 252).

## Problème d'outil observé

- `scripts/planche.py` lit `--colonnes 4 --largeur 480` comme des fichiers (avertissements « ignoré 4 », « ignoré 480 ») ; la planche est produite avec la mise en page par défaut (1920 px de large pour l'accueil).
- `serve.mjs` lancé en arrière-plan dans un appel Bash s'arrête à la fin de l'appel : le lancer avec `run_in_background` ou dans un processus détaché.
