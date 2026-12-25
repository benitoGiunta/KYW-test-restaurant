# QA revue 2 — lydie-potelle / portfolio (avocat-v3)

Build : `scripts/build-site.mjs` exit 0, 17 pages dans `dist/lydie-potelle/portfolio/`.
Serveur : port 6005, journal « serving » vérifié, arrêté après les captures.
Captures : pas de page d'erreur navigateur sur les planches consultées (accueil, matières, 404 du site).

## Captures par page

| Page | Dossier de captures | Planche |
|---|---|---|
| / (accueil) | `.shots-lydie-potelle-portfolio-revue2/home/` | `.shots-lydie-potelle-portfolio-revue2/home/planche.png` |
| /matieres/ | `.shots-lydie-potelle-portfolio-revue2/lydie-potelle-item/` | `.shots-lydie-potelle-portfolio-revue2/lydie-potelle-item/planche.png` |
| /404.html du site | `.shots-lydie-potelle-portfolio-revue2/404-site/` | `.shots-lydie-potelle-portfolio-revue2/404-site/planche.png` |

Dossier `404/` (racine restaurants, crawl) ignoré comme demandé.

## Chiffres (report.json, summary.json)

| Page | Erreurs console | Requêtes en échec | Axe serious / violations | LCP mobile / desktop (ms) | CLS mobile / desktop | Débordement X | Petites cibles | Focus invisible / absent | Hover sans effet | FPS desk / mobile |
|---|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 / 0 (35 contrastNeedsReview) | 992 / 88 | 0 / 0 | non | 0 | 0 / 0 | 1 | 60 / 60 |
| matieres | 0 | 0 | 0 / 0 | 992 / 56 | 0 / 0 | non | 0 | 0 / 0 | 0 | 60 / 60 |
| 404 site | 0 | 0 | 0 / 0 | 972 / 72 | 0 / 0 | non | 0 | — | 2 | — |

Clavier (home) : 5 arrêts de tabulation relevés, dont « Aller au contenu » et les liens de navigation.
Note : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, pas une mesure réelle). Les chiffres mobiles sont ceux qui comptent (4x CPU, 4G lente).

## Audit (`audit.mjs`)

0 FAIL, 7 WARN (16 pages crawlées).
- WARN répétition de phrase (2x) : « Infractions au code de la route » (accueil), « Défense pénale devant le tribunal de police » (accueil), « Indemnisation des victimes d’accidents de la route » (accueil), « L’écoute attentive est fondamentale dans ma pratique. » (/a-propos/), « Infractions au code de la route » (/message/code-de-la-route/).
- WARN site : pas de robots.txt, pas de sitemap (le sitemap est pourtant généré dans `dist/` ; à vérifier côté audit).

## Contrôle métier (`agents/avocat/v3/controle-metier.sh`)

- lien 200 https://avocats.be/aide-juridique
- lien 200 https://avocats.be/deontologie
- code de déontologie lié sur 17 page(s)
- polices tierces : 0
- 404 du site : dist/lydie-potelle/portfolio/404.html
- §9 : « Master en droit à finalité spécialisée en gestion, ULiège (2020) » (ligne de formation, à juger)
- §9 : « choix des experts, coordination des évaluations. » répété (accueil et /a-propos/ ; à juger)
- §9 : « Master en gestion à finalité spécialisée en droit, ULiège (2019) » (à juger)
- Mentions : protection des données présente
- pied KYW : surcharge ≥ 17 px (font-size:1.0625rem), à juger

## Pages non capturées par le crawl (à capturer par l'agent suivant)

- /a-propos/
- /contact/
- /honoraires/
- /mentions/
- /rendez-vous/
- /message/accident-du-travail/
- /message/assurances/
- /message/construction/
- /message/decheance/
- /message/dommage-corporel/
- /message/responsabilite-medicale/
- /message/tribunal-de-police/
- /message/victimes-de-la-route/
- (/message/code-de-la-route/ : présent dans l'audit, non capturé)
