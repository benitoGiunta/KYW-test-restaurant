# QA revue 1 : yang-guo-fu-portfolio (faits)

Build : `sites/yang-guo-fu-portfolio` → `dist/yang-guo-fu/portfolio/` (5 pages générées, exit 0).
URL testée : `http://127.0.0.1:4501/yang-guo-fu/portfolio/` (serveur local, arrêté après usage).

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-revue1/home/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-revue1/home/planche.png` |
| Carte (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-revue1/yang-guo-fu-item/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-revue1/yang-guo-fu-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-revue1/404/` | `/home/user/KYW-test-restaurant/.shots-yang-guo-fu-portfolio-revue1/404/planche.png` |

Note : le shoot a produit 3 pages (accueil, carte, 404) ; l'audit annonce « 4 pages crawled » (écart non expliqué, à vérifier si besoin).
Les pages `/malatang/` et `/venir/` ne figurent pas dans les captures.

## Chiffres par page (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 (`color-contrast`, 4 nœuds) | 0 | 1 (`color-contrast`, 2 nœuds) |
| CLS desktop / mobile | 0,005 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 80 / 1008 | 48 / 1008 | 44 / 224 |
| Élément LCP mobile | `p.hero__baseline` | `p.lead` | `p` |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (smallTargets) desktop / mobile | 0 / 0 | 0 / 0 | 1 (« la page d'accueil » 128x20) / 1 |
| Offenders desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| FPS scroll desktop / mobile (plancher headless) | 60 / 60 | 60 / 60 | 60 / 60 |
| Clavier : focus invisible / sans focus visible / piège | 0 / 0 / non | 0 / 0 / non | 0 / 0 / non |
| Stops clavier | 12 | 12 | 3 |
| Mouvement réduit : texte masqué / animé | 0 / non | 0 / non | 0 / non |

Violations axe détaillées (page d'accueil) :
- `.is-on[data-empile-item=""] > small` : #15110f sur #1f8a4c, 4,28:1 (exigé 4,5:1), 4 nœuds.
- `.kyw-footer__note` et `span` : #6b787d sur #fbfaf8, 4,36:1 (exigé 4,5:1), 2 nœuds sur la page.
Page 404 : `color-contrast` sur 2 nœuds (même couleur de pied de page #6b787d sur #fbfaf8, 4,36:1).

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2
  - `site` : pas de robots.txt
  - `site` : pas de sitemap (le sitemap-index.xml est pourtant généré par le build à `sites/yang-guo-fu-portfolio/dist`, à vérifier sur la page servie)

## Journaux

- Build : `.logs/yang-guo-fu-portfolio-revue1-build.log`
- Captures : `.logs/yang-guo-fu-portfolio-revue1-shoot.log`
- Audit : `.logs/yang-guo-fu-portfolio-revue1-audit.log`
