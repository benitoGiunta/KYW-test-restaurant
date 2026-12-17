# QA revue 1 : La Cittadella (awwwards)

Build : `scripts/build-site.mjs sites/la-cittadella-awwwards` OK (5 pages, dist/la-cittadella/awwwards/).
Serveur local : `serve.mjs dist --port 4502` (arrêté après contrôle).
Captures : `shoot.mjs --crawl --nav` ; 3 dossiers de page écrits, 2 échecs de navigation sur les URL de contrôle (accueil et 404 du serveur initial, PID 17505 mort, relancé ensuite).
Note : le crawl a trouvé 4 pages (accueil, carte, histoire, réservation) ; `shoot` n'a produit de dossiers que pour l'accueil, `carte` (dossier `la-cittadella-item`) et une page 404. Pas de dossier pour `histoire` ni `reservation`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/la-cittadella/awwwards/` | `.shots-la-cittadella-awwwards-revue1/home/` (40 fichiers) | `.shots-la-cittadella-awwwards-revue1/home/planche.png` |
| Carte `/la-cittadella/awwwards/carte/` | `.shots-la-cittadella-awwwards-revue1/la-cittadella-item/` (40 fichiers) | `.shots-la-cittadella-awwwards-revue1/la-cittadella-item/planche.png` |
| 404 (`__shoot-missing-page-…`) | `.shots-la-cittadella-awwwards-revue1/404/` (28 fichiers) | `.shots-la-cittadella-awwwards-revue1/404/planche.png` |

Chaque planche : 19 images, 1920 x 5280 px.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms, élément) | 136 (h1#hero-titre) | 56 (p.page-tete__intro) | 40 (p) |
| LCP mobile (ms, élément) | 1080 (p.hero__accroche) | 980 (p.page-tete__intro) | 232 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (la page d'accueil 128x20) |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus invisible / sans focus visible / bloqué | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Mouvement réduit (`moving`) | false | false | false |
| Survol : `noHoverChange` | h-05 (La Cittadella) | h-03 (La Cittadella) | h-01, h-02 |

Ordre de tabulation (accueil) : lien d'évitement, « La Cittadella », « La carte », « Histoire », « Réserver », « Appeler », « Appeler le 081 51 27 04 », « Voir la carte », « Lire l'histoire de la maison », trois liens pizza.
La tabulation de la 404 sort de la page après « Réalisé par » (`body: focus left the page`).

## Audit (audit.mjs)

Sortie : 0 FAIL, 9 WARN.
- 6 WARN « phrase répétée » : « Code ECO-10 : 10 % de réduction. » (accueil, x2) ; « 10 h 30 à 14 h 15 · 17 h à 22 h 45 » (accueil, carte, histoire, x5 chacun ; réservation, x10) ; « Avenue des Combattants 2 5000 Namur » (réservation, x2) ; « 17 h à 22 h 45 » (réservation, x2).
- 2 WARN site : pas de `robots.txt`, pas de `sitemap`.
- Poids : page la plus lourde ~260 Ko (accueil) ; HTML 5, JS 61 (gz), CSS 6 (gz), polices 63, images 125.

## Fichiers modifiés

Aucun fichier source modifié. Aucun commit.
