# QA revue 2 — la-cittadella / portfolio (faits)

Build : `sites/la-cittadella-portfolio` → `dist/la-cittadella/portfolio/` (exit 0, 6 pages).
Serveur local : port 4501, arrêté après captures. Captures : `shoot.mjs --crawl --nav`, sortie `.shots-la-cittadella-portfolio-revue2/`.
Audit : `audit.mjs` sur la racine (5 pages crawlées, dont histoire, livraison, reservation non capturées).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/la-cittadella/portfolio/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-revue2/home/planche.png` |
| Carte `/carte/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-revue2/la-cittadella-item/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-revue2/la-cittadella-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-la-cittadella-portfolio-revue2/404/planche.png` |

Les pages histoire, livraison et reservation n'ont pas de dossier de captures (le crawl de `shoot.mjs` n'en a capturé que 3).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe contrastNeedsReview | 26 | 17 | 0 |
| CLS desktop / mobile | 0,016 / 0,053 | 0,004 / 0,002 | 0 / 0 |
| LCP desktop / mobile (ms) | 80 / 1092 | 76 / 1084 | 44 / 248 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | aucun / aucun | aucun / aucun | aucun / aucun |
| Clavier : lien d'évitement en premier / focus bloqué | non / non | non / non | non / non |
| Mouvement réduit : écran encore mobile à 1,5 s | non | non | non |
| Chargement load desktop / mobile (ms) | 124 / 3419 | n.d. | n.d. |

Notes : FPS desktop mesuré en headless logiciel (plancher, non représentatif). Mobile : 4x CPU, slow 4G.

## Audit (`audit.mjs`, racine)

- FAIL : 0
- WARN : 12
  - Phrase répétée sur 5 pages (accueil, carte, histoire, livraison, reservation) : « Horaires du jour Midi et soir, samedi le soir seulement, fermé le merc… » (2 occurrences par page).
  - Phrase répétée sur 5 pages : « 10h30 à 14h15, 17h00 à 22h45 » (5 à 10 occurrences par page).
  - Site : pas de `robots.txt`.
  - Site : pas de `sitemap`.
- Page la plus lourde : `/la-cittadella/portfolio/`, ~502 KB (HTML 6, JS 20 gz, CSS 7 gz, polices 69, images 400).
