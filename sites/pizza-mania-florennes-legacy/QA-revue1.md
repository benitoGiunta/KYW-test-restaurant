# QA revue1 — pizza-mania-florennes / legacy (faits uniquement)

Build : `sites/pizza-mania-florennes-legacy` → `dist/pizza-mania-florennes/legacy/` (exit 0, 5 pages générées).
Serveur local : port 4503 (arrêté après usage).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/pizza-mania-florennes/legacy/` | `.shots-pizza-mania-florennes-legacy-revue1/home/` (40 fichiers) | `.shots-pizza-mania-florennes-legacy-revue1/home/planche.png` |
| Avis `/review/` (page item) | `.shots-pizza-mania-florennes-legacy-revue1/pizza-mania-florennes-item/` (38 fichiers) | `.shots-pizza-mania-florennes-legacy-revue1/pizza-mania-florennes-item/planche.png` |
| 404 | `.shots-pizza-mania-florennes-legacy-revue1/404/` (28 fichiers) | `.shots-pizza-mania-florennes-legacy-revue1/404/planche.png` |

Non capturées : `/contact/` et `/colofon/` (trouvées par le crawl de l'audit, absentes des captures).
Planches : 1920 × 5280 px, 19 images chacune. Les options `--colonnes` et `--largeur` de `scripts/planche.py` ne sont pas lues (bug de l'analyse des arguments : ces valeurs sont prises pour des fichiers) ; les planches ont donc les valeurs par défaut (3 colonnes, 640 px).

## report.json (desktop / mobile throttled)

| Page | Erreurs console | Requêtes en échec | axe (violations) | LCP desktop / mobile (ms) | CLS desktop / mobile | Débordement X | Éléments hors-cadre (offenders) | Petites cibles desktop / mobile | Clavier : arrêts / focus invisible / saut / bloqué |
|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | 0 | 0 | 484 / 804 (h1#titre) | 0,004 / 0,013 | non / non | 0 / 0 | 1 (« Øyvind Holmstad » 111×17) / 0 | 12 / 0 / non / non |
| Avis `/review/` | 0 | 0 | 0 | 392 / 836 (p.affiche__nb ; p) | 0,035 / 0,039 | non / non | 0 / 0 | 0 / 0 | 12 / 0 / non / non |
| 404 | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) | 36 / 220 (p) | 0 / 0 | non / non | 0 / 0 | 1 (« la page d'accueil » 128×20) / 1 (même élément) | 3 / 0 / non / non |

Chargement (loadMs) : accueil 786 ms, avis 692 ms, 404 20 ms (desktop). FPS et scroll : non analysés (valeurs présentes dans report.json, floor headless).

## audit.mjs (`/pizza-mania-florennes/legacy/`, crawl de 4 pages)

- FAIL : 0
- WARN : 40 au total, répartis en 16 « ttf/otf font shipped » (4 polices par page, pages accueil, avis, contact, colofon), 12 « missing og » et 4 « missing twitter » (accueil, avis…), 4 « no canonical link » (une par page crawlée : accueil, avis, contact, colofon), 2 « sentence repeated 7x » (« 17 h 30 à 22 h 00 »), « no robots.txt », « no sitemap ».
- Poids de la page la plus lourde : `/contact/` ~463 KB (fonts 281, images 174).

## Pièges rencontrés

- Premier lancement de `shoot.mjs` lancé avant le serveur (ERR_CONNECTION_REFUSED) : relancé après démarrage du serveur ; le journal du premier essai a été écrasé.
- `shoot.mjs` sort en code 0 même quand une page échoue : vérifier le champ `shootFailed` dans report.json.
- Le crawl de `shoot.mjs --crawl` n'a retenu que 3 pages (accueil, avis, 404) ; `/contact/` et `/colofon/` ne sont pas capturées.
