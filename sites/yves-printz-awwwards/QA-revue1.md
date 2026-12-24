# QA revue 1 — yves-printz / awwwards (avocat-v1)

Build : `scripts/build-site.mjs`, rc 0, 7 pages (dist/yves-printz/awwwards/). Serveur local `serve.mjs dist --port 4502`, arrêté après contrôle.
Crawl : 6 pages (`--crawl --nav`), 3 dossiers de captures. Audit : 0 FAIL, 2 WARN.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| / (home) | `.shots-yves-printz-awwwards-revue1/home/` | `.shots-yves-printz-awwwards-revue1/home/planche.png` |
| /matieres/ (item) | `.shots-yves-printz-awwwards-revue1/yves-printz-item/` | `.shots-yves-printz-awwwards-revue1/yves-printz-item/planche.png` |
| 404 | `.shots-yves-printz-awwwards-revue1/404/` | `.shots-yves-printz-awwwards-revue1/404/planche.png` |

Planches : 1920 × 5280 px, 19 images chacune (`planche.py`, colonnes et largeur non transmises : les options `--colonnes 4 --largeur 480` ont été lues comme fichiers, la planche reste produite à la largeur par défaut).

## Chiffres (report.json)

| Mesure | home | /matieres/ | 404 |
|---|---|---|---|
| Erreurs console | 3 (ERR_CONNECTION_REFUSED, desktop) | 0 | 0 |
| Requêtes en échec | 3 (voir ci-dessous) | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 116 / 880 | 52 / 876 | 32 / 256 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) desktop | 0 | 0 | 0 |
| Cibles tactiles trop petites desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Clavier : arrêts de focus | 12 | 10 | 3 |
| Clavier : focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier : piège (stuck) | non | oui | non |
| Lien d'évitement en premier | non | non | non |

Requêtes en échec, home (desktop, net::ERR_CONNECTION_REFUSED) : `/yves-printz/awwwards/matieres/`, `/_astro/porte-manteau.DyFcJp70_Z2dXko9.avif`, `/kyw/kyw-signature-720.webp`. Le journal du serveur ne contient aucune erreur (`.logs/serve-awwwards.log`) ; cause non établie.

## Audit (.logs/yves-printz-awwwards-revue1-audit.log)

- FAIL : 0
- WARN : 2
  - site : no robots.txt
  - site : no sitemap (le build a pourtant créé `sitemap-index.xml` : à vérifier)

Journaux : `.logs/yves-printz-awwwards-revue1-build.log`, `.logs/yves-printz-awwwards-revue1-shoot.log`, `.logs/yves-printz-awwwards-revue1-audit.log`.
