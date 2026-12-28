# QA revue 2 — champs-elysees / raw-skills

Faits extraits des `report.json` (captures locales, serveur `dist/` sur 127.0.0.1:4504). Aucune analyse de design.

## Pages et captures

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/champs-elysees/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-champs-elysees-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-champs-elysees-raw-skills-revue2/home/planche.png` |
| Carte `/carte/` (gabarit fiche) | `/home/user/KYW-test-restaurant/.shots-champs-elysees-raw-skills-revue2/champs-elysees-item/` | `/home/user/KYW-test-restaurant/.shots-champs-elysees-raw-skills-revue2/champs-elysees-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-champs-elysees-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-champs-elysees-raw-skills-revue2/404/planche.png` |

Contenu des dossiers : 39 captures `d-*.png` et 18 captures `m-*.png` au total (les trois pages), plus `h-*` (survol), `k-*` (focus clavier) et `report.json`.

Remarques sur le processus :
- Le crawl `shoot.mjs --crawl` n'a capturé que 3 pages (accueil, carte, 404). Les pages `maison/` et `infos/` sont présentes dans l'audit mais n'ont pas de dossier de captures.
- `scripts/planche.py` lit `--colonnes` et `--largeur` comme des fichiers (ses valeurs ne sont pas filtrées de la liste d'images). Les planches ont donc été faites avec les valeurs par défaut (3 colonnes, 640 px) : planches de 1920 x 8526 px (accueil : 1920 x 5280 px avec la première tentative, remplacée). Le paramètre est à corriger dans `scripts/planche.py`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total) | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à revoir (axe, incomplet) | 26 | 23 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 88 | 64 | 28 |
| LCP mobile (ms) | 1040 | 1036 | 228 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles < 24 px bureau / mobile | 7 / 7 | 7 / 7 | 1 / 1 |
| Texte caché (`hiddenText`, bureau) | 0 | 0 | n.d. |
| Focus clavier invisible | aucun | aucun | aucun |
| Saut vers contenu (skip link) en premier | non | non | non |
| Piège clavier (`stuck`) | non | non | non |
| Survol sans changement visible | aucun | 1 (`h-03` « Réserver une table (nouvel onglet) ») | 2 (`h-01` « la page d'accueil », `h-02` « Réalisé par ») |
| Survol couvert | aucun | aucun | aucun |
| Arrêts de tabulation (`keyboard.stops`) | n.d. | 12 | 12 |

Cibles tactiles trop petites (mobile, exemples) : accueil « TOUTE LA CARTE, 94 PLATS » 357 x 23 px et « L'HISTOIRE DE LA MAISON » 233 x 23 px ; carte « VOIR : ENTRÉES ↓ » 144 x 23 px et « VOIR : PLATS BRASSERIE ↓ » 216 x 23 px.

## Audit (`audit.mjs`, racine du site)

Résultat : 0 FAIL, 6 WARN.

- WARN `/champs-elysees/raw-skills/` : 2 tirets em/en dans le texte visible.
- WARN `/champs-elysees/raw-skills/carte/` : 2 tirets em/en dans le texte visible.
- WARN `/champs-elysees/raw-skills/maison/` : 2 tirets em/en dans le texte visible.
- WARN `/champs-elysees/raw-skills/infos/` : 9 tirets em/en dans le texte visible.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.

Poids : page la plus lourde ~429 Ko ; HTML 5, JS 1 (gz), CSS 5 (gz), polices 43, images 375. Pages citées par l'audit : accueil, carte, maison, infos (les pages maison et infos n'ont pas été capturées, voir plus haut).
