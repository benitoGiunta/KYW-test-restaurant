# QA revue 1 — napoli-jambes / raw-skills (faits, sans analyse de design)

Build : `sites/napoli-jambes-raw-skills` → `dist/napoli-jambes/raw-skills/` (exit 0, 5 pages construites).
Serveur : `dist/` sur http://127.0.0.1:4504/napoli-jambes/raw-skills/ (arrêté après la passe).
Captures : `.shots-napoli-jambes-raw-skills-revue1/` (non commitées).
Note : une première passe de captures lancée avant le démarrage du serveur a échoué (ERR_CONNECTION_REFUSED) ; seule la passe relancée sur serveur actif est retenue ici.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/napoli-jambes/raw-skills/` | `.shots-napoli-jambes-raw-skills-revue1/home/` | `.shots-napoli-jambes-raw-skills-revue1/home/planche.png` |
| Carte `/napoli-jambes/raw-skills/carte/` | `.shots-napoli-jambes-raw-skills-revue1/napoli-jambes-item/` | `.shots-napoli-jambes-raw-skills-revue1/napoli-jambes-item/planche.png` |
| 404 (page inexistante) | `.shots-napoli-jambes-raw-skills-revue1/404/` | `.shots-napoli-jambes-raw-skills-revue1/404/planche.png` |

Page « infos » : détectée par le crawl de l'audit, non capturée par `shoot.mjs` (3 pages capturées sur 4 crawlées).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 grave) ; 38 à revoir (contraste) | 0 (0 grave) ; 229 à revoir (contraste) | 1 (color-contrast, grave) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (min. 4,5:1) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 80 (img.scene__photo) | 60 (h1.ouverture__titre) | 40 (p) |
| LCP mobile (ms) | 1768 (img.scene__photo) | 920 (h1.ouverture__titre) | 220 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (texte, mode réduit) | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier / focus bloqué | oui / non | oui / non | oui / non |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| FPS bureau (plancher, rendu logiciel) / pire image | 60 / 33 ms | 60 / 17 ms | 60 / 17 ms |
| FPS mobile / pire image | 60 / 17 ms | 60 / 17 ms | 61 / 17 ms |

## Audit (`audit.mjs`, 4 pages crawlées)

- FAIL : 0 (la ligne « HTTP fetch failed » de la passe précédente ne concerne que le serveur non démarré).
- WARN : 5
  - `/napoli-jambes/raw-skills/carte/` : phrase répétée 2 fois : « 30 cm 13,00 € Fior di latte Tomates, mozzarella fior di latte. »
  - `/napoli-jambes/raw-skills/infos/` : 12 tirets em/en dans le texte visible.
  - site : pas de robots.txt.
  - site : pas de sitemap (le build indique pourtant `sitemap-index.xml` créé dans `dist/` ; à vérifier au chemin servi).
  - `/napoli-jambes/raw-skills/` : image de 780 Ko (`pizzas-illustration…webp`) ; compression AVIF/WebP possible.
- Page la plus lourde : accueil, ~897 Ko (images 841 Ko).
