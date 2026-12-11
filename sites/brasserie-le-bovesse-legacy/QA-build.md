# QA build : brasserie-le-bovesse-legacy (passe build, phase test)

Build : `sites/brasserie-le-bovesse-legacy` → `dist/brasserie-le-bovesse/legacy/`, 4 pages construites (404, contact, index, menu), sans erreur.
Serveur local : `dist` sur 127.0.0.1:4503 (arrêté après les captures).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/brasserie-le-bovesse/legacy/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-build/home/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-build/home/planche.png` |
| Carte `/brasserie-le-bovesse/legacy/menu/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-build/brasserie-le-bovesse-item/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-build/brasserie-le-bovesse-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-build/404/` | `/home/user/KYW-test-restaurant/.shots-brasserie-le-bovesse-legacy-build/404/planche.png` |

Rapports bruts : `<dossier>/report.json` ; synthèse : `.shots-brasserie-le-bovesse-legacy-build/summary.json`.
Les planches sont 1920 px de large, 4 colonnes ; 19 images chacune (`d-*` bureau, `m-*` mobile).

## Chiffres par page (report.json)

| Mesure | Accueil | Carte (menu) | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (`color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau / mobile (ms) | 400 / 764 | 400 / 708 | 28 / 212 |
| LCP élément (bureau / mobile) | img / img | p.figure-xl / p.figure-xl | n.d. |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil » 128x20, lien) |
| Focus clavier : arrêts | 12 | 12 | 3 |
| Focus clavier : sans focus visible | 0 | 0 | 0 |
| Focus clavier : focus invisible | 1 (« Voir toute la carte ») | 0 | 0 |
| Lien d'évitement en premier | non | non | non |
| Piège clavier | non | non | non |
| Survol : cibles sans réaction | 3 sur 5 | 0 sur 5 | 2 sur 2 |
| FPS défilement bureau / mobile | 60 / 61 (pire trame 33 ms bureau) | n.d. | n.d. |
| Mouvement au repos | non | non | n.d. |

Titres : accueil `h1` « Brasserie Le Bovesse ».

## Audit SEO et métadonnées (audit.mjs)

- Résultat : **0 FAIL, 28 WARN** (3 pages explorées : accueil, menu, contact ; la page 404 n'est pas dans l'audit).
- WARN page contact : og:title, og:description, og:image et twitter:card absents ; phrase répétée 2 fois « 9 h 00 à 23 h 00 » (2 occurrences).
- WARN site : pas de `robots.txt`, pas de `sitemap` (le build a pourtant produit `sitemap-index.xml` dans `sites/brasserie-le-bovesse-legacy/dist`).
- WARN fontes : 3 fichiers `.ttf` servis sur chacune des 3 pages (« use woff2 »), soit 9 WARN.
- Poids de la page la plus lourde (accueil) : ~883 Ko ; HTML 4, JS 1 (gz), CSS 5 (gz), fontes 286, images 586.

## Lignes FAIL

Aucune.
