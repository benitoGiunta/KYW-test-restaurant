# QA revue 2 — parfums-d-asie / portfolio

Faits uniquement (captures, report.json, audit.mjs). Serveur local `dist/` sur port 4501, build sans erreur (7 pages).

## Captures par page

Dossier : `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-portfolio-revue2/<page>/`
Planche : `/home/user/KYW-test-restaurant/.shots-parfums-d-asie-portfolio-revue2/<page>/planche.png` (1920 x 5280, 19 images)

| Page | Dossier | Planche |
|---|---|---|
| accueil (`/parfums-d-asie/portfolio/`) | `.../home/` | `.../home/planche.png` |
| carte (`parfums-d-asie-item`) | `.../parfums-d-asie-item/` | `.../parfums-d-asie-item/planche.png` |
| 404 | `.../404/` | `.../404/planche.png` |

Remarque : le shoot a produit 3 dossiers (home, carte, 404) ; l'audit a crawlé 6 pages (accueil, carte, formules, salle, histoire, reservation). Les pages formules, salle, histoire et reservation n'ont pas de captures dans ce run.

Note outil : `planche.py` traite `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches sont quand même produites en 4 colonnes de 480 px.

## Chiffres par page (report.json)

| Mesure | accueil | carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious : `color-contrast`, 2 nœuds `#6b787d` sur `#fbfaf8`, 4.36:1 pour 4.5:1 requis : `.kyw-footer__note`, `span`) |
| contrastNeedsReview | 4 | 1 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 156 (span) | 116 (p.lead) | 40 (p) |
| LCP mobile throttled (ms) | 1108 (span) | 1144 (p.lead) | 224 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| FPS scroll desktop (worst frame ms) | 60 (17) | 60 (17) | 60 (17) |
| FPS scroll mobile (worst frame ms) | 60 (17) | 60 (33) | 60 (17) |
| Stabilisation écran desktop / mobile (ms) | 3835 / 4391 | 3640 / 4112 | 2187 / 2398 |
| Mouvement en mode réduit | non | non | non |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 1 (`input "INPUT"`) | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Focus bloqué | non | non | non |
| Arrêts clavier | 12 | 12 | 3 |
| Titre (desktop) | « Parfums d'Asie \| Restaurant chinois et thaïlandais à Namur » | « La carte \| Parfums d'Asie » | « Page introuvable · KYW » |

## Audit (audit.mjs)

Résultat : **0 FAIL, 18 WARN**.

WARN :
- 14 × « sentence repeated 2x » (accueil, carte, formules, salle, histoire, reservation) : « Fermé le mardi midi sauf jour férié » (x6), « Tous les jours, midi et soir. » (x5 pages), et 4 lignes de plats répétées sur l'accueil : « Canard laqué Pékinois 15,00 € », « Bœuf sauté à la sauce teppan 14,00 € », « Ha kao (Raviolis aux crevettes) 6,40 € », « Fermé le mardi midi sauf jour férié » sur l'accueil.
- 2 × site : « no robots.txt », « no sitemap ».

Poids le plus lourd : `/parfums-d-asie/portfolio/salle/` (~699 KB ; 3 HTML, JS 63 Ko gz, CSS 6 Ko gz, fonts 111, images 516).

## Fichiers

- Cet écrit : `/home/user/KYW-test-restaurant/sites/parfums-d-asie-portfolio/QA-revue2.md`
- Journaux : `/home/user/KYW-test-restaurant/.logs/parfums-d-asie-portfolio-revue2-{build,shoot,audit,planche}.log`
- Aucun fichier source modifié, aucun commit.
