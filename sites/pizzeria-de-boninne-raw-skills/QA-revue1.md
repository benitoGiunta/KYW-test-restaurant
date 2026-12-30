# QA revue 1 : pizzeria-de-boninne, variante raw-skills (faits)

Build : exit 0, 5 pages construites (dist/pizzeria-de-boninne/raw-skills/). Serveur local port 4504, arrêté après capture.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (/pizzeria-de-boninne/raw-skills/) | /home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-revue1/home/ | /home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-revue1/home/planche.png |
| Carte (/carte/) | /home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-revue1/pizzeria-de-boninne-item/ | /home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-revue1/pizzeria-de-boninne-item/planche.png |
| 404 | /home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-revue1/404/ | /home/user/KYW-test-restaurant/.shots-pizzeria-de-boninne-raw-skills-revue1/404/planche.png |

Note : `shoot.mjs --crawl` n'a capturé que 3 dossiers (accueil, carte, 404). L'audit a crawlé 4 pages (accueil, carte, maison, infos) ; maison et infos n'ont pas de dossier de captures.

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (serious : color-contrast, `.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe contrast à vérifier | 35 | 49 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 128 | 108 | 48 |
| LCP mobile (ms) | 1004 | 972 | 260 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (texte) | 0 | 0 | 0 |
| Cibles tactiles petites (mobile) | 7 | 8 | 1 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 60 |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Survol : réactions | color 1, moves 6 | color 1, moves 6 | aucune (2) |
| Mouvement réduit : texte caché / mouvement | 0 / non | 0 / non | 0 / non |

Cibles petites (accueil) : téléphone 83x19, Accueil 53x19, La carte 57x19, La maison 72x19, Venir 37x19, Facebook 87x19, Instagram 88x19. Carte : puces I à VIII 48x20.

## Audit (audit.mjs)

Résultat : 0 FAIL, 8 WARN.
- Accueil : tirets cadratins/demi-cadratins dans le texte visible (5)
- Carte : tirets (3) ; phrases répétées 2 fois : « I Pizzas au feu de bois », « II Pizzas spéciales au feu de bois »
- Maison : tirets (3)
- Infos : tirets (5)
- Site : pas de robots.txt ; pas de sitemap (le build a pourtant créé sitemap-index.xml dans dist/ : à vérifier)

Journaux : .logs/pizzeria-de-boninne-raw-skills-revue1-{build,shoot,audit}.log
