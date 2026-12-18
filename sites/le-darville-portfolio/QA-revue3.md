# QA revue 3 : le-darville / portfolio (captures et audit, faits seulement)

Serveur local : `dist/` sur http://127.0.0.1:4501 (arrêté après les mesures). Build : `sites/le-darville-portfolio`, exit 0, 7 pages.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/le-darville/portfolio/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue3/home/planche.png` |
| Carte `/le-darville/portfolio/carte/` (dossier `le-darville-item`) | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue3/le-darville-item/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue3/le-darville-item/planche.png` |
| Page 404 (URL inexistante, contrôle) | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue3/404/planche.png` |

Résumé de capture : `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue3/summary.json`. Journal de capture : 3 pages shootées (la capture a été lancée avec `--crawl --nav`).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (contraste à vérifier : 20) | 0 (contraste à vérifier : 3) | 1 serious : color-contrast (2 nœuds, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis, `.kyw-footer__note` et un span) |
| CLS bureau / mobile | 0 / 0 | 0 / 0,019 | 0 / 0 |
| LCP bureau (ms) | 64 (img) | 56 (p) | 24 (p) |
| LCP mobile throttlé (ms) | 1260 (p.hero__accroche) | 1128 (p) | 212 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (texte masqué, reduced-motion) | 0 | 0 | 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol (cibles testées) | 7 | 7 | 2 |
| FPS défilement bureau (pire trame) | 60 (17 ms) | 60 (17 ms) | 61 (17 ms) |
| Titre | « Le D'Arville \| Restaurant gastronomique à Wierde (Namur) » | « La carte \| Le D'Arville » | « Page introuvable · KYW » |

Clavier, ordre des arrêts (accueil) : lien d'évitement, logo, La carte, Menus, La maison, Villa Barabas, Réserver, puis les liens du contenu et l'article final. La page 404 n'a que deux arrêts : « la page d'accueil » puis « Réalisé par » (le focus sort de la page).

## Audit (audit.mjs)

Résultat : **0 FAIL, 3 WARN**, 6 pages explorées.

- WARN `/le-darville/portfolio/reservation/` : phrase répétée 2 fois, « 12:00 à 14:00, 19:00 à 21:00 ».
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap` (sur le serveur local, le sitemap généré par le build se trouve sous le préfixe du site, `sitemap-index.xml`).

Poids de la page la plus lourde : `/le-darville/portfolio/`, environ 1761 Ko (HTML 5, JS 7 gz, CSS 6 gz, polices 109, images 1634).

## Lignes FAIL

Aucune.
