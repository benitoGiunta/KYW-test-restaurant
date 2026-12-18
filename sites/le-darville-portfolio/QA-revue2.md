# QA revue 2 : le-darville / portfolio

Build : `scripts/q.sh le-darville-portfolio-revue2-build` (exit 0, 7 pages, `dist/le-darville/portfolio/`).
Serveur statique : port 4501, arrêté après les captures.

## Captures et planches

Dossiers de captures (un par page) et planches-contact (`planche.png`, 19 images chacune) :

| Page | Dossier | Planche |
|---|---|---|
| Accueil `/le-darville/portfolio/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue2/home/planche.png` |
| Carte `/le-darville/portfolio/menu/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue2/le-darville-item/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue2/le-darville-item/planche.png` |
| Page 404 | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-le-darville-portfolio-revue2/404/planche.png` |

Note : `scripts/planche.py` n'accepte pas les options `--colonnes` et `--largeur` (elles sont lues comme des fichiers, « ignoré »). Les planches ont été produites avec la disposition par défaut (1920 x 5280 px).
Note : le shoot n'a capturé que 3 pages (accueil, carte, 404) ; l'audit a parcouru 6 pages.

## Chiffres des report.json

| Mesure | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (total / serious) | 0 / 0 | 0 / 0 | 1 / 1 |
| Axe contrastNeedsReview | 20 | 3 | 0 |
| CLS bureau / mobile | 0 / 0 | 0 / 0,019 | 0 / 0 |
| LCP bureau (ms) | 76 | 52 | 28 |
| LCP mobile (ms) | 1340 (p.hero__accroche) | 1116 (p) | 228 (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) bureau | 0 | 0 | 0 |
| Cibles tactiles trop petites bureau / mobile | 0 / 0 | 0 / 0 | 1 / 1 (« la page d'accueil » 128x20) |
| Focus clavier sans indicateur visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué (stuck) | non | non | non |

Détail des violations axe :
- 404 : `color-contrast` (serious), 2 nœuds : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (minimum 4,5:1).

## Audit (audit.mjs, racine `/le-darville/portfolio/`)

- FAIL : 0
- WARN : 3
  - `/le-darville/portfolio/reservation/` : phrase répétée 2 fois, « 12:00 à 14:00, 19:00 à 21:00 »
  - site : pas de robots.txt
  - site : pas de sitemap

Journal complet : `/home/user/KYW-test-restaurant/.logs/le-darville-portfolio-revue2-audit.log`.
