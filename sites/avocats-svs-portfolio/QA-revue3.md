# QA revue 3 — avocats-svs / portfolio (version avocat-v1)

Faits uniquement, extraits des `report.json` (shoot) et de l'audit. Build : `dist/avocats-svs/portfolio/`, serveur local port 4501 (arrêté après usage).

Note : `shoot.mjs --crawl --nav` n'a capturé que 3 dossiers de pages (accueil, fiche matière « avocats », page 404 de contrôle). L'audit a crawlé 13 pages. Les pages `contact/` et `rendez-vous/` n'ont pas de dossier de captures.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/avocats-svs/portfolio/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-revue3/home/planche.png` |
| Fiche matière `/avocats-svs/portfolio/avocats/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-revue3/avocats-svs-item/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-revue3/avocats-svs-item/planche.png` |
| 404 de contrôle `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-avocats-svs-portfolio-revue3/404/planche.png` |

## Chiffres par page

| Mesure | Accueil | Fiche « avocats » | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (serious 0 ; 12 « needs review ») | 0 (serious 0 ; 5 « needs review ») | 2 `color-contrast` serious (`.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 44 | 44 | 24 |
| LCP mobile (ms, throttlé) | 988 (`p.affiche__situation`) | 964 | 216 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Hauteur bureau / mobile (px) | 7887 / 8087 | 2784 / 2991 | 900 / 844 |
| Réglage stable (ms) bureau / mobile | 2183 / 3825 | 2207 / 3759 | 2112 / 2316 |
| FPS défilement bureau / mobile | 60 / 60 | — / — | 61 / 61 |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier (`skipLinkFirst`) | false | false | false |
| Focus bloqué (`stuck`) | non | non | non |
| Arrêts clavier | 12 | 12 | 3 |
| Survols sans changement visuel | 0 sur 6 | 0 sur 7 | 2 sur 2 |
| Mouvement au repos (`idleMotion`) | false | false | false |

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 6 WARN**.
- WARN :
  1. `/avocats-svs/portfolio/` : phrase répétée 7 fois « Appeler le 081 22 33 26 Lire la matière ».
  2. `/avocats-svs/portfolio/` : phrase répétée 2 fois « À 500 mètres du Palais de Justice de Namur. »
  3. `/avocats-svs/portfolio/contact/` : phrase répétée 2 fois « À 500 mètres du Palais de Justice de Namur. »
  4. `/avocats-svs/portfolio/rendez-vous/` : phrase répétée 2 fois « À 500 mètres du Palais de Justice de Namur. »
  5. site : pas de `robots.txt`.
  6. site : pas de `sitemap`.
- Poids de la page la plus lourde (accueil) : ~160 Ko ; HTML 4, JS 62 (gz), CSS 6 (gz), polices 78, images 11.
- Pages crawlées : 13.

## Journal

- Build : exit 0, 14 pages construites, sitemap créé (`.logs/avocats-svs-portfolio-revue3-build.log`).
- Capture : exit 0 (`.logs/avocats-svs-portfolio-revue3-shoot.log`).
- Audit : exit 0 (`.logs/avocats-svs-portfolio-revue3-audit.log`).
