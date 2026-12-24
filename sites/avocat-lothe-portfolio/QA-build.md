# QA build : avocat-lothe / portfolio (faits, sans analyse de design)

Build : `scripts/build-site.mjs sites/avocat-lothe-portfolio` : exit 0, 14 pages, sitemap créé. Sortie `dist/avocat-lothe/portfolio/`.
Serveur de prévisualisation : `dist` sur 127.0.0.1:4501 (arrêté après contrôle).

## Captures

Dossiers : `/home/user/KYW-test-restaurant/.shots-avocat-lothe-portfolio-build/<page>/` (report.json + d-*.png / m-*.png).
Planches : `/home/user/KYW-test-restaurant/.shots-avocat-lothe-portfolio-build/<page>/planche.png` (1920 x 5280, 19 images chacune ; les options `--colonnes`/`--largeur` ont été lues comme fichiers par `scripts/planche.py`, planche faite avec les valeurs par défaut).

| Page | Dossier | Planche |
|---|---|---|
| home (`/avocat-lothe/portfolio/`) | `.shots-avocat-lothe-portfolio-build/home/` | `.shots-avocat-lothe-portfolio-build/home/planche.png` |
| avocat (`/avocat-lothe/portfolio/avocat/`) | `.shots-avocat-lothe-portfolio-build/avocat-lothe-item/` | `.shots-avocat-lothe-portfolio-build/avocat-lothe-item/planche.png` |
| 404 | `.shots-avocat-lothe-portfolio-build/404/` | `.shots-avocat-lothe-portfolio-build/404/planche.png` |

Note : `shoot.mjs --crawl` n'a capturé que 3 pages (home, avocat, 404) ; `audit.mjs` en a parcouru 13.

## Chiffres par page (report.json)

| Mesure | home | avocat | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1) |
| Axe : à revoir (contrastNeedsReview) | 13 | n/d | n/d |
| LCP desktop (ms) | 144 | 48 | 32 |
| CLS desktop | 0,009 | 0,001 | 0 |
| LCP mobile (ms, throttle) | 928 | 916 | 224 |
| CLS mobile | 0,003 | 0,020 | 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordants desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Éléments WebGL masqués (desktop) | 0 | 0 | 0 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Clavier : focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |

Titre desktop home : « Pierre Lothe | Avocat à Namur » ; H1 : « Pierre Lothe, avocat au barreau de Namur ».

## Audit (audit.mjs)

- Pages parcourues : 13 (`/avocat-lothe/portfolio/` et sous-pages). Poids le plus lourd : `/avocat-lothe/portfolio/contact/`, ~304 Ko.
- FAIL : 0.
- WARN : 7.
  - Phrase répétée 7x : « Pierre Lothe, avocat au barreau de Namur » (accueil).
  - Phrase répétée 6x : « Rue Fernand Danhaive 6, 5002 Saint-Servais (Namur) » (accueil).
  - Phrase répétée 6x : « Rendez-vous pour cette matière Lire la matière » (accueil).
  - Phrase répétée 2x : « Droit civil et droit des biens » (accueil).
  - Phrase répétée 2x : « Une convention de frais et honoraires est présentée à la signature apr… » (`/honoraires/`).
  - Site : pas de robots.txt.
  - Site : pas de sitemap (signalé par l'audit, alors que le build a créé `sitemap-index.xml`).
