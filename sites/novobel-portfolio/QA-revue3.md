# QA revue 3 : novobel, variante portfolio (phase test, rôle captures)

Build : `pnpm build:site sites/novobel-portfolio` OK (7 pages, dist/novobel/portfolio/). Serveur local port 4501, arrêté après usage.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (/novobel/portfolio/) | `/home/user/KYW-test-restaurant/.shots-novobel-portfolio-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-novobel-portfolio-revue3/home/planche.png` |
| Service (/services/) | `/home/user/KYW-test-restaurant/.shots-novobel-portfolio-revue3/novobel-item/` | `/home/user/KYW-test-restaurant/.shots-novobel-portfolio-revue3/novobel-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-novobel-portfolio-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-novobel-portfolio-revue3/404/planche.png` |

Les captures de `shoot.mjs --crawl --nav` ne couvrent que ces 3 pages. L'audit a crawlé 6 pages (accueil, services, projets, maison, carriere, contact), sans captures pour projets, maison, carriere et contact.

## Chiffres par page (summary.json, report.json)

Valeurs : erreurs console, débordement horizontal, cibles tactiles petites, violations axe (sérieuses), CLS mobile, LCP mobile, FPS desktop/mobile, violations de contraste (colorOnly), focus invisible, survol sans changement.

| Page | erreurs | débordement | cibles petites | axe sérieux | CLS mob. | LCP mob. (ms) | FPS desk/mob | focus visible manquant | focus invisible | survol sans effet | colorOnly | mouvement réduit |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Accueil | 0 | non | 0 | 0 | 0 | 1228 | 60 / 60 | 0 | 0 | 0 | 3 | non |
| Service | 0 | non | 0 | 0 | 0 | 1164 | 60 / 60 | 0 | 0 | 0 | 6 | non |
| 404 | 0 | non | 1 | 1 (color-contrast x2) | 0 | 228 | 60 / 60 | 0 | 0 | 2 | 0 | non |

Autres champs : skip-link non premier sur les 3 pages ; hero stabilisé à 3811 ms (accueil), 3664 ms (service), 2179 ms (404) ; idleMotion vrai sur accueil et service, faux sur 404.

Extraits report.json (desktop, accueil) : LCP 128 ms (élément img), CLS 0. Service : "lcpMs":144 "cls":0 

Requêtes en échec : non relevé dans les champs de summary.json (voir report.json de chaque dossier, clé de requêtes échouées).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 8 WARN**.

- WARN répétition de phrase (6 pages : accueil, services, projets, maison, carriere, contact) : « Rénovation complète · Gros œuvre · Finitions · Installations technique » répétée 6 fois.
- WARN site : pas de robots.txt.
- WARN site : pas de sitemap (le build a pourtant créé sitemap-index.xml dans dist, à vérifier).
