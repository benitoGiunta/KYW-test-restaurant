# QA revue 2 — six-boulettes / portfolio (faits)

Build : `sites/six-boulettes-portfolio` → `dist/six-boulettes/portfolio/` (6 pages, sans erreur). Serveur local port 4501, arrêté après usage.
Captures : `/home/user/KYW-test-restaurant/.shots-six-boulettes-portfolio-revue2/`
Journaux : `.logs/six-boulettes-portfolio-revue2-{build,shoot,audit,planche}.log`

## Pages

| Page | URL testée | Dossier de captures | Planche |
|---|---|---|---|
| Accueil | /six-boulettes/portfolio/ | `.shots-six-boulettes-portfolio-revue2/home/` | `.shots-six-boulettes-portfolio-revue2/home/planche.png` |
| Carte | /six-boulettes/portfolio/carte/ | `.shots-six-boulettes-portfolio-revue2/six-boulettes-item/` | `.shots-six-boulettes-portfolio-revue2/six-boulettes-item/planche.png` |
| 404 (sonde, page absente) | /__shoot-missing-page-… | `.shots-six-boulettes-portfolio-revue2/404/` | `.shots-six-boulettes-portfolio-revue2/404/planche.png` |

Le crawl a relevé 5 pages ; le shoot en a photographié 3 (accueil, carte, 404 sonde).

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (dont 0 sérieuse) | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 37 | 6 | 0 |
| CLS desktop / mobile | 0,002 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 64 (`span.loader__name`) / 1016 (`p.hero__baseline`, mobile ralenti) | 76 (`span.loader__name`) / 980 (`p.lead`, mobile ralenti) | 32 / 212 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors zone (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil 128x20 ») |
| Focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| `keyboard.skipLinkFirst` (valeur brute du rapport) | false | false | false |
| `keyboard.stuck` | false | false | false |

Clavier (accueil) : 12 arrêts de tabulation ; le premier est le lien « Aller au contenu », le deuxième « 6BOULETTES ».
Mouvement : `reduced` contient `hiddenText`, `moving` ; WebGL absent (glOn = false) desktop et mobile ; `idleMotion` = true (desktop).
Hover : 5 états relevés sur l'accueil.

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 2 WARN**.
- WARN 1 : site — pas de `robots.txt`.
- WARN 2 : site — pas de `sitemap`.
- Poids de la page la plus lourde (`/six-boulettes/portfolio/`) : ~801 KB ; HTML 7, JS 62 (gz), CSS 6 (gz), polices 88, images 638.
- 5 pages crawlées.
