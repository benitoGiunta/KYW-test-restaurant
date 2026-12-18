# QA build : brasserie-126 / portfolio

Passe : build · Phase : test · Rôle : captures. Faits seulement, sans analyse de design.

## Build

- Commande : `node scripts/build-site.mjs sites/brasserie-126-portfolio` (via `scripts/q.sh`) : exit 0.
- Sortie : `dist/brasserie-126/portfolio/` ; 6 pages Astro construites (404, carte, histoire, index, reservation, terrasse).
- Serveur de contrôle : `dist` sur `127.0.0.1:4501`, arrêté après les captures.

## Captures et planches

| Dossier de captures | Planche | Contenu |
|---|---|---|
| `.shots-brasserie-126-portfolio-build/home/` | `.shots-brasserie-126-portfolio-build/home/planche.png` | 19 images (d-*, m-*) |
| `.shots-brasserie-126-portfolio-build/404/` | `.shots-brasserie-126-portfolio-build/404/planche.png` | 19 images |
| `.shots-brasserie-126-portfolio-build/brasserie-126-item/` | `.shots-brasserie-126-portfolio-build/brasserie-126-item/planche.png` | 19 images (page carte, premier item du crawl) |

Remarque : `shoot.mjs --crawl --nav` a écrit 3 dossiers de pages (home, 404, brasserie-126-item) ; l'audit a crawlé 5 pages (`/`, `/carte/`, `/histoire/`, `/terrasse/`, `/reservation/`). Les pages carte, histoire, terrasse et réservation n'ont pas de dossier de captures ni de `report.json`.
Remarque sur la planche : `planche.py` lit `--colonnes` et `--largeur` comme des images (« ignoré 4 », « ignoré 480 ») ; la planche sort quand même en 1920 px de large (4 × 480).

## Chiffres des report.json (desktop / mobile)

| Indicateur | home | 404 | brasserie-126-item |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 1 (`color-contrast`, serious, 2 nœuds) | 0 |
| axe contrastNeedsReview | 27 | 0 | 17 |
| LCP desktop (ms) / élément | 76 / `p.hero__slogan` | 28 / `p` | 52 / `p.lead` |
| LCP mobile (ms) / élément | 1892 / `img` | 232 / `p` | 1048 / `p.lead` |
| CLS desktop / mobile | 0,021 / 0,006 | 0 / 0 | 0,005 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 1 / 1 (`la page d'accueil 128x20`) | 0 / 0 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Mouvement réduit : éléments en mouvement | 0 | 0 | 0 |
| Survol : sans changement / couleur seule | 0 / 0 | 2 / 0 | 0 / 1 (`h-02 a "Brasserie 126"`) |

Détail axe, page 404 : `color-contrast` (serious), 2 nœuds.

## Audit (`audit.mjs`, racine `/brasserie-126/portfolio/`)

- Résultat : **0 FAIL, 12 WARN** ; 5 pages crawlées ; page la plus lourde ~583 KB.
- WARN répétés sur les 5 pages : phrase répétée (« Horaires du jour Ouvert du mardi au dimanche Avenue du Bourgmestre Jea » ×2 ; « 12:00 à 14:30, 18:00 à 20:30 » ×2 à ×10 selon la page).
- WARN site : pas de `robots.txt`, pas de `sitemap` (le build a pourtant écrit `sitemap-index.xml` dans `dist/`, à vérifier).
- Logs : `.logs/brasserie-126-portfolio-build-audit.log`, `.logs/brasserie-126-portfolio-build-shoot.log`.
