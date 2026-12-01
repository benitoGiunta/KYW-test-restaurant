# QA build : pizzeria-roma / portfolio (faits)

Serveur local : `dist/` sur 127.0.0.1:4501 (arrêté après usage). Journaux : `.logs/pizzeria-roma-portfolio-build-*.log`.

## Pages capturées (3 sur 5 pages explorées)

| Page | Dossier captures | Planche |
|---|---|---|
| home (`/pizzeria-roma/portfolio/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-build/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-build/home/planche.png` |
| carte (`/pizzeria-roma/portfolio/carte/`) | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-build/pizzeria-roma-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-build/pizzeria-roma-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-build/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-roma-portfolio-build/404/planche.png` |

Non capturées : histoire, livraison, reservation (présentes dans le crawl de l'audit, absentes du shoot : `shoot.mjs --crawl` a retenu 3 pages).

## Chiffres (report.json)

| Page | Erreurs console | Requêtes en échec | Axe serious | LCP desktop / mobile | CLS desktop / mobile | Débordement X | Petites cibles | FPS desktop / mobile | Clavier |
|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 | 72 ms / 2100 ms | 0,019 / 0,006 | non / non | 0 | 60 / 60 | 0 stop bloqué, 0 focus invisible |
| carte | 0 | 0 | 0 | 64 ms / 1124 ms | 0,007 / 0 | non / non | 0 | 60 / 60 | 0 stop bloqué, 0 focus invisible |
| 404 | 0 | 0 | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) | 36 ms / 220 ms | 0 / 0 | non / non | 1 (desktop) | 61 / 61 | focus quitte la page après 2 stops, pas de focus invisible |

Autres : mouvement réduit (`hiddenText` 0, `moving` false) sur les trois pages. Axe « needs review » : home 26, carte 15, 404 0.
Hover : réactions détectées sur les trois pages (home : couleur, soulignement, transform, bordure sur le CTA principal).
Chargement : home 98 ms desktop / 3073 ms mobile ; carte 97 / 2302 ; 404 26 / 407.

## Audit (`audit.mjs`, 5 pages crawlées)

- Résultat : **0 FAIL, 12 WARN**.
- WARN répétés par page (×5 pages) :
  - « Horaires du jour Ouvert du lundi au samedi Rue Général Michel 23, 5000 » répété 2× (toutes les pages crawlées).
  - « 11:30 à 14:00, 18:00 à 22:00 » répété 2× à 10× selon la page (home, carte, histoire, livraison, reservation).
- WARN site : `no robots.txt`, `no sitemap`.
- Poids : page la plus lourde `/pizzeria-roma/portfolio/`, ~626 KB ; 5 pages : html 7, JS 74 (gz), CSS 7 (gz), fonts 69, images 469 (valeurs de l'audit).
