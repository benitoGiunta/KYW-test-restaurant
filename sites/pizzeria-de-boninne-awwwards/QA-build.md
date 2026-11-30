# QA build : pizzeria-de-boninne, variante awwwards

Faits extraits des captures et de l'audit (serveur local `dist/`, port 4502). Aucune analyse de design.

Dossiers de captures : `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-awwwards-build/`

Build : OK (exit 0), 5 pages construites. Journal : `/home/user/KYW-test-restaurant/.logs/pizzeria-de-boninne-awwwards-build-build.log`

## Pages capturées

| Page | Dossier | Planche |
|---|---|---|
| `/pizzeria-de-boninne/awwwards/` (accueil) | `.shots-pizzeria-de-boninne-awwwards-build/home/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-awwwards-build/home/planche.png` |
| `/pizzeria-de-boninne/awwwards/carte/` | `.shots-pizzeria-de-boninne-awwwards-build/pizzeria-de-boninne-item/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-awwwards-build/pizzeria-de-boninne-item/planche.png` |
| Page inexistante (témoin 404) | `.shots-pizzeria-de-boninne-awwwards-build/404/` | `/home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-awwwards-build/404/planche.png` |

Le crawl a relevé 4 pages (l'audit cite notamment `/histoire/`, `/reservation/`), mais la capture n'a produit des dossiers que pour l'accueil et la carte, plus le témoin 404.

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 témoin |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 (0 serious) ; 16 contrastNeedsReview | 0 (0 serious) ; 4 contrastNeedsReview | 1 violation, serious : `color-contrast` sur `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1) |
| LCP desktop | 156 ms | 68 ms | 36 ms |
| CLS desktop | 0 | 0,002 | 0 |
| LCP mobile (throttled) | 1044 ms | 956 ms | 244 ms |
| CLS mobile | 0 | 0 | 0 |
| Débordement horizontal | aucun détecté | aucun détecté | aucun détecté |
| Cibles tactiles petites | 1 (desktop), 1 (mobile) | 1 (desktop), 1 (mobile) | 1 (desktop), 1 (mobile) |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué | non | non | non |
| Fichiers capturés | 39 | 39 | 27 |

Note : les FPS desktop sont mesurés en headless sur GPU logiciel (plancher, non représentatif). Les chiffres mobile sont ceux qui comptent selon le rapport.

## Audit (`audit.mjs`)

Résultat : **1 FAIL, 4 WARN** (journal : `/home/user/KYW-test-restaurant/.logs/pizzeria-de-boninne-awwwards-build-audit.log`)

- FAIL `site` : `og:image` `https://kyw-test-restaurant.vercel.app/pizzeria-de-boninne/awwwards/og.png` ne charge pas (image 1200x630 à créer).
- WARN `/pizzeria-de-boninne/awwwards/` : phrase répétée 2 fois, « Des pizzas artisanales cuites au feu de bois. »
- WARN `/pizzeria-de-boninne/awwwards/reservation/` : phrase répétée 2 fois, « Route d'Hannut 242 5021 Boninne (Namur) ».
- WARN `site` : pas de `robots.txt`.
- WARN `site` : pas de `sitemap`.

Le FAIL og:image pointe vers l'URL de production, absente tant que la branche `publication` n'est pas déployée.

## Arrêt

Serveur local arrêté (PID 11842, fichier `/home/user/KYW-test-restaurant/.logs/serve-awwwards.pid`). Aucun fichier source modifié, aucun commit.
