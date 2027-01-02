# QA revue 2 : brasserie-du-quai, variante raw-skills

Faits uniquement. Build : `sites/brasserie-du-quai-raw-skills` → `dist/brasserie-du-quai/raw-skills/` (exit 0, 5 pages).
Serveur de test : `dist` sur `http://127.0.0.1:4504/brasserie-du-quai/raw-skills/` (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-brasserie-du-quai-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-du-quai-raw-skills-revue2/home/planche.png` |
| Carte (`carte/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-du-quai-raw-skills-revue2/brasserie-du-quai-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-du-quai-raw-skills-revue2/brasserie-du-quai-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-brasserie-du-quai-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-du-quai-raw-skills-revue2/404/planche.png` |

Le shoot n'a capturé que ces 3 dossiers (`--crawl` ne couvre pas `maison/` ; l'audit, lui, en crawle 4).

## Chiffres par page (report.json)

| Donnée | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations / serious / contrastNeedsReview | 0 / 0 / 35 | 0 / 0 / 4 | 1 / 1 / 0 |
| Axe : règle en violation | — | — | `color-contrast` (serious, 2 nœuds) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms, élément) | 104 (img) | 120 (h1#titre-carte.titre-page) | 44 (p) |
| LCP mobile (ms, élément) | 1476 (img) | 1104 (img) | 252 (p) |
| Chargement bureau / réglé (ms) | 81 / 2616 | 72 / 2388 | 33 / 2208 |
| Chargement mobile / réglé (ms) | 1949 / 4157 | 1929 / 4008 | 410 / 2402 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites bureau / mobile | 8 / 8 | 8 / 8 | 1 / 1 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué / focus invisible / focus sans indicateur visible | non / 0 / 0 | non / 0 / 0 | non / 0 / 0 |

Cibles tactiles petites (accueil et carte, identiques) : « 081 65 70 03 98 » (21 px de haut), « info@brasserieduquai.be » (193×21), « Réserver une table (nouvel onglet) » (166×21), « Bon cadeau (nouvel onglet) » (111×21), « Instagram (nouvel onglet) » (96×21), « Facebook (nouvel onglet) » (94×21), « Accueil » (57×21), « La carte » (63×21). Page 404 : « la page d'accueil » (128×20).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 10
  - Titre de l'accueil : 82 caractères (cible ≤ 70).
  - Phrase répétée 2× sur l'accueil : « De novembre à avril : 12 h à 14 h 30 et de 18 h à 21 h 30. » et « De mai à octobre : 12 h à 14 h 30 et de 18 h à 22 h. »
  - Phrases répétées 2× sur la carte (4 WARN) : « Tartare de saumon, crème au raifort et caviar de hareng 20 € », « Les Normandes n°4 6 pièces 15 € · 12 pièces 30 € », « Banc d'écailler : produits de la mer », « Suggestions de saison, renouvelées chaque semaine. »
  - Meta description de `maison/` : 172 caractères (cible 50 à 160).
  - Site : pas de `robots.txt`, pas de `sitemap`.
- Pages crawlées par l'audit : 4. Page la plus lourde : `maison/`, ~673 Ko.
