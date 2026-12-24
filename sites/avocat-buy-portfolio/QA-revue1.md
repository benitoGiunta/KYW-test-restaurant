# QA revue1 — avocat-buy / portfolio (faits, sans analyse de design)

Build : `scripts/q.sh avocat-buy-portfolio-revue1-build` exit 0 (19 pages, `dist/avocat-buy/portfolio/`).
Serveur local : `dist` sur 127.0.0.1:4501 (arrêté après contrôle).
Capture : `--crawl --nav` a produit 3 dossiers de pages (le crawl de shoot.mjs n'a pas listé les autres pages).
Journal : `.logs/avocat-buy-portfolio-revue1-shoot.log`.

## Pages capturées

| Page | Dossier de captures | Planche (4 col × 480 px, 19 images) |
|---|---|---|
| Accueil `/avocat-buy/portfolio/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue1/home/planche.png` |
| Item `/avocat-buy/portfolio/matieres/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue1/avocat-buy-item/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue1/avocat-buy-item/planche.png` |
| 404 `/__shoot-missing-page-…` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-avocat-buy-portfolio-revue1/404/planche.png` |

Note : les planches ont été produites avec les bons paramètres (1920 px de large). Le script `planche.py` affiche des lignes « ignoré 4 / ignoré 480 » car il lit les valeurs des options comme des images ; sans effet sur le rendu.

## Chiffres par page (report.json)

| Mesure | Accueil | Item matieres | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| LCP desktop (ms, élément) | 88 (h1) | 84 (h1) | 88 (p) |
| LCP mobile (ms, élément) | 948 (p) | 904 (span.ligne__detail) | 208 (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0,005 | 0 / 0 |
| Chargement desktop / mobile (ms) | 2501 / 124 | n.d. | n.d. |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 desktop, 0 mobile | 0, 0 | 1 desktop, 1 mobile (« la page d'accueil 128x20 ») |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : lien d'évitement en premier | non | non | n.d. |
| Clavier : blocage du focus | non | non | n.d. |

Les champs `loadMs` et `vitals` mobile sont lus tels quels dans les report.json (accueil desktop loadMs 2501 ms, mobile 124 ms, à interpréter avec prudence).

## Audit (`scripts/q.sh avocat-buy-portfolio-revue1-audit`, journal `.logs/avocat-buy-portfolio-revue1-audit.log`)

- Pages explorées par l'audit : 18.
- Résultat : **0 FAIL, 4 WARN**.
- WARN :
  1. `/avocat-buy/portfolio/` — phrase répétée 7 fois : « § 1 § 2 § 3 § 4 § 5 § 6 § 7 ».
  2. `/avocat-buy/portfolio/publications/` — 12 tirets cadratins/demi-cadratins dans le texte visible.
  3. site — pas de `robots.txt`.
  4. site — pas de `sitemap` (l'audit ne le trouve pas, alors que le build indique `sitemap-index.xml` créé).

## Fichiers non modifiés

Aucun fichier source modifié, aucun commit.
