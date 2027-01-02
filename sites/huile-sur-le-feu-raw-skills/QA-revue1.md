# QA revue 1 — huile-sur-le-feu / raw-skills (faits)

Build : `scripts/build-site.mjs` exit 0, 5 pages (journal `.logs/huile-sur-le-feu-raw-skills-revue1-build.log`).
Serveur : `dist` sur le port 4504, arrêté après capture.
Captures : `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue1/` (journal `.logs/huile-sur-le-feu-raw-skills-revue1-shoot.log`).
Audit : `.logs/huile-sur-le-feu-raw-skills-revue1-audit.log`.

Note : la capture a produit 3 dossiers (home, huile-sur-le-feu-item = /carte/, 404). L'audit a crawlé 4 pages (/, /carte/, /maison/, /infos/).

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/huile-sur-le-feu/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue1/home/planche.png` |
| Carte `/huile-sur-le-feu/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue1/huile-sur-le-feu-item/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue1/huile-sur-le-feu-item/planche.png` |
| 404 (page inexistante) | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-huile-sur-le-feu-raw-skills-revue1/404/planche.png` |

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 29 | 150 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 144 | 128 | 40 |
| LCP mobile (ms) | 952 | 1036 | 248 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll mobile (pire frame ms) | 60 (17) | 60 (17) | 60 (17) |
| Éléments GL cachés mobile | 0 | 0 | 0 |
| Clavier : arrêts de tabulation | 12 | 12 | 3 |
| Clavier : focus sans visibilité / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : bloqué | non | non | non |
| Mouvement réduit : texte caché / écran animé | 0 / non | 0 / non | 0 / non |

Détails :
- 404 : color-contrast, `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8` = 4.36:1 (requis 4.5:1). Cible petite : `la page d'accueil 128x20`.
- Accueil : cible petite signalée par le 404 seulement ; l'accueil n'en a aucune.
- Mobile : débit throttlé (4x CPU, 4G lente), `throttled: true`. Les chiffres mobile sont ceux qui comptent selon le rapport.
- Desktop : FPS en rendu logiciel headless, à prendre comme plancher.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 8 WARN**. Crawl : 4 pages, poids le plus lourd `/carte/` (~813 KB).
- WARN :
  1. `/` : 4 tirets em/en dans le texte visible
  2. `/` : phrase répétée 2x « Du mardi au samedi, 12 h – 14 h 30 et 18 h – 21 h 15. »
  3. `/` : phrase répétée 2x « Fermé le lundi et le dimanche. »
  4. `/carte/` : 2 tirets em/en
  5. `/maison/` : 2 tirets em/en
  6. `/infos/` : 12 tirets em/en
  7. site : pas de robots.txt
  8. site : pas de sitemap (le sitemap-index est pourtant créé au build, à vérifier côté audit)
