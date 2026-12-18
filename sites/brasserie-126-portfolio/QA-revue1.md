# QA revue 1 — brasserie-126 (portfolio)

Faits uniquement (mécanique, sans analyse de design). Build via `scripts/build-site.mjs`, serveur local `dist/` sur le port 4501, chemin `/brasserie-126/portfolio/`.

## Build

- `scripts/q.sh brasserie-126-portfolio-revue1-build` : exit 0, 6 pages (404, carte, histoire, index, reservation, terrasse), sitemap créé.

## Captures

Dossiers et planches (la planche est générée, mais `scripts/planche.py` ne lit pas `--colonnes`/`--largeur` : ces options ont été prises pour des images, la planche est sortie en largeur 1920 px, 19 images) :

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/brasserie-126/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-portfolio-revue1/home/planche.png` |
| brasserie-126-item (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-portfolio-revue1/brasserie-126-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-portfolio-revue1/brasserie-126-item/planche.png` |
| 404 (URL inconnue) | `/home/user/KYW-test-restaurant/.shots-brasserie-126-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-126-portfolio-revue1/404/planche.png` |

Le crawl (`shoot.mjs --crawl --nav`) n'a produit que ces 3 pages. Les pages histoire, reservation et terrasse ne sont pas capturées par ce run. L'audit, lui, en a parcouru 5 (voir plus bas).

## Chiffres par page (report.json)

| Mesure | home | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds) |
| LCP mobile (ms) | 1952 | 1048 | 212 |
| CLS mobile | 0,006 | 0 | 0 |
| LCP desktop (ms) | 60 | 48 | 28 |
| CLS desktop | 0,021 | 0,005 | 0 |
| Débordement horizontal mobile / desktop | non / non | non / non | non / non |
| Cibles tactiles petites mobile / desktop | 0 / 0 | 0 / 0 | 1 / 1 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Piège clavier | non | non | non (focus sort de la page) |
| Survol sans changement | 0 | 0 | 2 |
| FPS desktop / mobile (valeurs de l'audit) | 60 / 60 | 60 / 60 | 61 / 61 |

Détail :
- 404 : violation `color-contrast` sur `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis). Cible petite : « la page d'accueil » 128×20 px.
- 404 : deux survols sans réaction (« la page d'accueil », « Réalisé par »).
- carte : `colorOnly` = 1 dans summary.json (non détaillé ici).

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 12 WARN**. Pages crawlées par l'audit : 5.
- WARN répétés sur chaque page : phrase répétée « Horaires du jour Ouvert du mardi au dimanche Avenue du Bourgmestre Jea » (2 fois) et « 12:00 à 14:30, 18:00 à 20:30 » (5 à 10 fois selon la page).
- WARN site : pas de `robots.txt`, pas de `sitemap` (le sitemap est pourtant généré au build dans `dist/`, à vérifier côté URL servie).
- Poids de la page home : ~583 Ko (images 426 Ko, polices 69 Ko, JS 74 Ko gz, CSS 6 Ko gz).

## Journaux

- Build : `.logs/brasserie-126-portfolio-revue1-build.log`
- Captures : `.logs/brasserie-126-portfolio-revue1-shoot.log`
- Audit : `.logs/brasserie-126-portfolio-revue1-audit.log`

Serveur arrêté après les captures (PID enregistré dans `.logs/serve-portfolio.pid`).
