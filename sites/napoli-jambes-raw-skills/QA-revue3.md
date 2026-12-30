# QA revue 3 : napoli-jambes / raw-skills (faits)

Build : `scripts/q.sh napoli-jambes-raw-skills-revue3-build` : exit 0, 5 pages, `dist/napoli-jambes/raw-skills/`.
Serveur : `serve.mjs dist --port 4504`, arrêté après captures.
Captures : `shoot.mjs --crawl --nav`, dossier `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue3/`.

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/napoli-jambes/raw-skills/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue3/home/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue3/home/planche.png` |
| Carte `/napoli-jambes/raw-skills/carte/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue3/napoli-jambes-item/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue3/napoli-jambes-item/planche.png` |
| Page 404 (sondée par le crawl) | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue3/404/` | `/home/user/KYW-test-restaurant/.shots-napoli-jambes-raw-skills-revue3/404/planche.png` |

Non capturée par `shoot.mjs` : `/napoli-jambes/raw-skills/infos/` (présente dans l'audit uniquement).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe, violations sérieuses | 0 | 0 | 1 (color-contrast, 2 nœuds) |
| Axe, contrôles « needs review » (mobile) | 33 | 229 | 0 |
| LCP mobile (ms) | 1776 | 996 | 252 |
| LCP desktop (ms) | 92 | 76 | 44 |
| CLS mobile / desktop | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal mobile / desktop | non / non | non / non | non / non |
| Éléments cachés mobile (glHidden) | 0 | 0 | 0 |
| Petites cibles mobile | 0 | 0 | 1 (128x20) |
| Clavier : saut de contenu en premier | non | non | non |
| Clavier : focus invisible / sans indicateur visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Mouvement réduit : texte caché / mouvement | 0 / non | 0 / non | 0 / non |
| Survol : cibles testées / sans réaction | 7 / 0 | 7 / 0 | 2 / 2 |
| FPS défilement mobile | 61 | 61 | 60 |

Détail utile :
- Accueil, axe : aucune violation ; 33 contrôles de contraste à vérifier.
- 404, axe : `color-contrast` sur `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
- 404 : titre « Page introuvable · KYW », sans réaction au survol sur les 2 cibles.
- Carte : titre « La carte · Pizzeria Napoli Jambes », LCP mobile sur `h1.ouverture__titre`.

## Audit (`audit.mjs`)

- FAIL : 0
- WARN : 4
  - `/napoli-jambes/raw-skills/infos/` : 12 tirets em/en dans le texte visible.
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.
  - `/napoli-jambes/raw-skills/` : image `pizzas-illustration` de 780 Ko (compression AVIF/WebP possible).
- Poids de la page la plus lourde (accueil) : ~897 Ko ; images 841 ; fonts 45 ; CSS 6 (gz) ; JS 1 (gz).
- 4 pages crawlées.

## Notes de l'exécution

- `planche.py` : les options `--colonnes 4 --largeur 480` ont produit des planches de 1920 px, 19 images chacune ; les messages « ignoré » sur `4` et `480` sont sans effet.
- Les planches ont été faites par page, à partir des `d-*.png` et `m-*.png` du dossier.
- Aucun fichier source modifié, aucun commit.
