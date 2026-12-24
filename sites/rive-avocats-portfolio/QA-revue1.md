# QA revue 1 : rive-avocats, variante portfolio

Build : `dist/rive-avocats/portfolio/` (14 pages, exit 0). Serveur local 127.0.0.1:4501, arrêté après la capture.
Captures : `/home/user/KYW-test-restaurant/.shots-rive-avocats-portfolio-revue1/`
Captures faites sur 3 pages (`--crawl --nav`) ; l'audit a parcouru 13 pages.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/rive-avocats/portfolio/` | `.shots-rive-avocats-portfolio-revue1/home/` | `.shots-rive-avocats-portfolio-revue1/home/planche.png` |
| Matières `/rive-avocats/portfolio/matieres/` | `.shots-rive-avocats-portfolio-revue1/rive-avocats-item/` | `.shots-rive-avocats-portfolio-revue1/rive-avocats-item/planche.png` |
| 404 | `.shots-rive-avocats-portfolio-revue1/404/` | `.shots-rive-avocats-portfolio-revue1/404/planche.png` |

Note : `scripts/planche.py` lit ses options `--colonnes` et `--largeur` de façon incorrecte (valeurs traitées comme fichiers, « ignoré 4 », « ignoré 480 »). Les planches sont produites avec les valeurs par défaut (1920 px de large, 19 images).

## Faits par page (report.json)

| Indicateur | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (`color-contrast`, serious, 2 nœuds) |
| Contraste à vérifier (axe) | 12 | 12 | 0 |
| CLS desktop / mobile | 0,005 / 0,001 | 0,01 / 0,004 | 0 / 0 |
| LCP desktop / mobile (ms) | 172 / 980 | 60 / 940 | 36 / 204 |
| Débordement horizontal | non (desktop et mobile) | non | non |
| Éléments cibles trop petits | 0 | 0 | 1 (desktop et mobile : « la page d'accueil » 128x20) |
| Éléments cachés (GL) | 0 | 0 | 0 |
| Clavier (arrêts de tabulation) | 12 | 12 | 3 |
| Hover | réactif (couleur) sur les liens | réactif sur certains liens | sans réaction |
| Hauteur page desktop (px) | 7894 | 5035 | 900 |
| FPS défilement desktop (headless) | 60 | 60 | 60 |

Détail 404 : les deux nœuds en échec sont `.kyw-footer__note` et un `span` ; couleur #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
Clavier 404 : 3 arrêts (« la page d'accueil », « Réalisé par », puis sortie du focus du body).

## Audit (`audit.mjs`)

- 13 pages parcourues, page la plus lourde `/rive-avocats/portfolio/mentions/` (~489 Ko).
- FAIL : 0
- WARN : 2
  - `site` : pas de robots.txt
  - `site` : pas de sitemap (le sitemap-index.xml est pourtant généré dans le build ; à vérifier côté contrôle)

## Journaux

- Build : `.logs/rive-avocats-portfolio-revue1-build.log`
- Captures : `.logs/rive-avocats-portfolio-revue1-shoot.log`
- Audit : `.logs/rive-avocats-portfolio-revue1-audit.log`
