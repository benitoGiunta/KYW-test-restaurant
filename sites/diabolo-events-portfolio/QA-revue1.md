# QA revue 1 : diabolo-events, variante portfolio

Faits seulement (build, captures, audit). Serveur local 127.0.0.1:4501, arrêté après usage.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| `/diabolo-events/portfolio/` (accueil) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue1/home/planche.png` |
| `/diabolo-events/portfolio/carte/` (dossier nommé `diabolo-events-item`) | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue1/diabolo-events-item/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue1/diabolo-events-item/planche.png` |
| Page 404 | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-diabolo-events-portfolio-revue1/404/planche.png` |

Couverture de la capture : 3 dossiers (accueil, carte, 404). Les pages la-piste, entreprises et reservation ont été crawlées par l'audit mais n'ont pas de dossier de captures.

## Chiffres (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe à vérifier (contrastNeedsReview) | 53 | 8 | 0 |
| CLS desktop | 0,011 | 0,001 | 0 |
| LCP desktop (ms) | 52 | 44 | 32 |
| CLS mobile | 0 | 0,01 | 0 |
| LCP mobile (ms) | 888 | 904 | 212 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments cachés (texte masqué au mouvement réduit) | 0 | 0 | non mesuré |
| Clavier : focus invisible / bloqué | 0 / non | 0 / non | 0 / non |
| Clavier : lien d'évitement en premier | non | non | non |
| Load desktop / mobile (ms) | 111 / 1979 | (non relevé) | (non relevé) |

Élément LCP desktop : `span.loader__name` sur accueil et carte, `p` sur 404.
Clavier sur 404 : focus sorti de la page après « Réalisé par » (`body: focus left the page`).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 7
  - Phrase répétée 2 fois « Du jeudi au dimanche dès 18 h, jusqu’au 7 février » sur accueil, carte, la-piste, entreprises, reservation (5 WARN)
  - Pas de robots.txt (1 WARN)
  - Pas de sitemap (1 WARN)
- Pages crawlées : 5. Poids le plus lourd : `/la-piste/`, environ 554 Ko.

## Pièges rencontrés

- `scripts/planche.py` : les options `--colonnes` et `--largeur` sont mal lues (`opts` décalé, valeurs « 4 » et « 480 » traitées comme images). La planche a été refaite sans option, avec les valeurs par défaut (3 colonnes, 640 px).
- `shoot.mjs --crawl --nav` n'a produit que 3 dossiers de pages alors que l'audit en voit 5.
