# QA revue 1 : toque-chez-vous (awwwards)

Build : `sites/toque-chez-vous-awwwards` → `dist/toque-chez-vous/awwwards/` (exit 0, 5 pages).
Serveur local : `dist` sur 127.0.0.1:4502 (arrêté après les captures).
Captures : `.shots-toque-chez-vous-awwwards-revue1/`, 3 dossiers de pages crawlées (`home`, `toque-chez-vous-item`, `404`).
Crawl de l'audit : 4 pages (le shoot n'en a capturé que 3 : accueil, carte, 404 ; la 4e n'est pas identifiée dans ce rapport).

## Pages

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/toque-chez-vous/awwwards/` | `.shots-toque-chez-vous-awwwards-revue1/home/` | `.shots-toque-chez-vous-awwwards-revue1/home/planche.png` |
| Carte (item) `/toque-chez-vous/awwwards/carte/` | `.shots-toque-chez-vous-awwwards-revue1/toque-chez-vous-item/` | `.shots-toque-chez-vous-awwwards-revue1/toque-chez-vous-item/planche.png` |
| 404 (page inexistante) | `.shots-toque-chez-vous-awwwards-revue1/404/` | `.shots-toque-chez-vous-awwwards-revue1/404/planche.png` |

Fichiers par dossier : 39 captures (d-*, m-*, h-*, k-*) et `report.json`.

## Chiffres par page (report.json)

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console (desktop / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Requêtes en échec (desktop / mobile) | 0 / 0 | 0 / 0 | 0 / 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| À vérifier axe (contrastNeedsReview) | 20 | 11 | 0 |
| LCP desktop / mobile (ms) | 180 / 2348 | 316 / 2228 | 40 / 228 |
| Élément LCP | `p.lede` | `p.lede` | `p` |
| CLS desktop / mobile | 0 / 0 | 0,002 / 0 | 0 / 0 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Cibles tactiles trop petites (desktop / mobile) | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué (`stuck`) | non | **oui** (9 arrêts, fin sur le lien téléphone) | non (focus sort de la page après « la page d'accueil » et « Réalisé par ») |
| Lien d'évitement en premier arrêt | non | non | non |

Notes : les FPS desktop sont mesurés sur rendu logiciel (plancher, non représentatifs). Le LCP mobile est mesuré en throttling 4x CPU / 4G lent.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2 — « no robots.txt », « no sitemap ».
- Poids de la page la plus lourde : `/toque-chez-vous/awwwards/`, ~1242 KB (html 5, JS 60 gz, CSS 6 gz, polices 146, images 1025).

## Constats factuels à traiter

1. 404 : contraste insuffisant du pied de page KYW (`.kyw-footer__note`, `span`), 4,36:1 au lieu de 4,5:1.
2. 404 : une cible tactile de 128x20 px (lien « la page d'accueil »).
3. Carte : parcours clavier bloqué en fin de page (`stuck: true`) ; le dernier arrêt est le lien téléphone.
4. Site : pas de `robots.txt` ni de `sitemap` (WARN audit).
