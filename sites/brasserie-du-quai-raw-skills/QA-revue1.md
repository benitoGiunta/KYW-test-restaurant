# QA revue 1 : brasserie-du-quai, variante raw-skills

Faits seulement. Build, serveur statique (port 4504), captures `shoot.mjs --crawl --nav`, `audit.mjs`. Aucun fichier source modifié, aucun commit.

Remarques de méthode :
- La planche (`scripts/planche.py`) a ignoré les options `--colonnes 4 --largeur 480` (journal : « ignoré 4 », « ignoré 480 »). Les planches ont été produites à la taille par défaut (1920 × 5280 px, 19 images chacune).
- Le FPS desktop est mesuré en headless sur GPU logiciel : seul le mobile (CPU ×4, 4G lente) est à lire comme mesure.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-brasserie-du-quai-raw-skills-revue1/home/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-brasserie-du-quai-raw-skills-revue1/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-du-quai-raw-skills-revue1/brasserie-du-quai-item/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-brasserie-du-quai-raw-skills-revue1/brasserie-du-quai-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-brasserie-du-quai-raw-skills-revue1/404/` (28 fichiers) | `/home/user/KYW-test-restaurant/.shots-brasserie-du-quai-raw-skills-revue1/404/planche.png` |

Le crawl `--crawl` n'a trouvé que ces pages (`summary.json` : 3 pages, 0 `shootFailed`). L'audit indique 4 pages crawlées (accueil, carte, maison, infos) ; `maison/` et `infos/` ne figurent pas dans les captures.

## Chiffres par page

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe « needs review » | 35 | 4 | 0 |
| LCP desktop | 100 ms (img) | 84 ms (h1) | 40 ms (p) |
| LCP mobile | 1572 ms (img) | 1156 ms (img) | 228 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 8 / 8 | 8 / 8 | 1 / 1 |
| Stabilisation desktop (ms) | 2584 | 2326 | 2178 |
| Animation en mouvement (réduction de mouvement) | non | non | non |
| Texte caché (réduction de mouvement) | 0 | 0 | 0 |
| Clavier : blocage | non | non | non |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Survol : pas de changement | 0 | 0 | 2 |
| Survol : couleur seule | 1 (`a "081 65 70 03"`) | 1 | 0 |
| Survol : élément recouvert | 0 | 0 | 0 |

Détail des cibles trop petites (accueil et carte, identiques) : `081 65 70 03` (98 × 21 px) et `info@brasserieduquai.be` (193 × 21 px). Sur la 404 : `la page d'accueil` (128 × 20 px).

Détail 404 : survol sans changement sur « la page d'accueil » et « Réalisé par ».

Détail clavier : sur l'accueil, la séquence de tabulation commence par « Aller au contenu » (lien d'évitement présent, mais `skipLinkFirst` vaut faux dans le rapport). Sur la 404, la dernière étape est « (body: focus left the page) ».

## Audit (`audit.mjs`)

**0 FAIL, 10 WARN.**

- `/brasserie-du-quai/raw-skills/` : titre de 82 caractères (recommandé ≤ 70).
- `/brasserie-du-quai/raw-skills/` : phrase répétée 2 fois : « Tous les jours, de 12 h à 14 h 30 et de 18 h à 21 h 30. »
- `/brasserie-du-quai/raw-skills/carte/` : phrase répétée 2 fois : « Tartare de saumon, crème au raifort et caviar de hareng 20 € ».
- `/brasserie-du-quai/raw-skills/carte/` : phrase répétée 2 fois : « Les Normandes n°4 6 pièces 15 € · 12 pièces 30 € ».
- `/brasserie-du-quai/raw-skills/carte/` : phrase répétée 2 fois : « Banc d'écailler : produits de la mer ».
- `/brasserie-du-quai/raw-skills/carte/` : phrase répétée 2 fois : « Suggestions de saison, renouvelées chaque semaine. ».
- `/brasserie-du-quai/raw-skills/maison/` : meta description de 172 caractères (cible 50 à 160).
- `/brasserie-du-quai/raw-skills/infos/` : phrase répétée 2 fois : « Tous les jours, de 12 h à 14 h 30 et de 18 h à 21 h 30. »
- site : pas de `robots.txt`.
- site : pas de `sitemap`.

Poids de la page la plus lourde : `/brasserie-du-quai/raw-skills/maison/`, environ 672 Ko (images 607 Ko, fontes 36 Ko gzip, 1 JS gz, 4 CSS gz).
