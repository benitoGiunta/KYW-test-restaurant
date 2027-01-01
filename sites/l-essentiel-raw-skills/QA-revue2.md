# QA revue 2 : l-essentiel / raw-skills

Faits uniquement (build, captures, audit). Serveur : `dist/` sur 127.0.0.1:4504, arrêté après capture.
Build : exit 0, 5 pages construites (`sites/l-essentiel-raw-skills/dist/l-essentiel/raw-skills/`).
Journaux : `.logs/l-essentiel-raw-skills-revue2-{build,shoot,audit,planche-*}.log`.

## Captures et planches par page

| Page | Dossier de captures | Planche |
|---|---|---|
| home (`/l-essentiel/raw-skills/`) | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue2/home/` | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue2/home/planche.png` |
| l-essentiel-item (`/carte/`) | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue2/l-essentiel-item/` | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue2/l-essentiel-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue2/404/` | `/home/user/KYW-test-restaurant/.shots-l-essentiel-raw-skills-revue2/404/planche.png` |

Remarque : la capture a produit 3 pages (home, l-essentiel-item, 404) et non 4 ; l'audit a crawlé 4 URL (dont `/maison/` et `/infos/`) sans dossier de captures pour elles.
Planches : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (avertissement "ignoré"), les planches sont sorties en 1920 x 5280 px, 19 images chacune.

## Chiffres (report.json / summary.json)

| Page | Erreurs console | Requêtes en échec | Axe serious | Axe violations | LCP desktop (ms) | CLS desktop | LCP mobile (ms) | CLS mobile | Débordement X | Éléments cachés (glHidden) | Cibles tactiles petites |
|---|---|---|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 0 | 0 | 72 | 0 | 1088 | 0 | non | 0 | 0 |
| l-essentiel-item | 0 | 0 | 0 | 0 | 72 | 0 | 924 | 0 | non | 0 | 0 |
| 404 | 0 | 0 | 1 | color-contrast x2 | 40 | 0 | 244 | 0 | non | 0 | 1 |

Clavier :
- home : 0 focus invisible, 0 focus sans indicateur visible, skip link présent en premier.
- l-essentiel-item : 0 focus invisible, 0 focus sans indicateur visible.
- 404 : skip link non présent en premier ; 2 arrêts puis "focus left the page" (pas de piège) ; 0 focus sans indicateur visible ; 0 focus invisible.

Autres signaux (summary.json) : FPS scroll 60 sur les pages mesurées ; mouvement réduit non respecté : non (`movingReduced` false) sur les trois pages ; `hiddenTextReduced` 0.

Détail 404 : axe color-contrast sur `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1, 4,5:1 requis) ; 2 éléments sans changement au survol (`noHoverChange` 2) ; cible petite : "la page d'accueil" 128 x 20 px.

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 6 WARN**.

WARN :
1. `/l-essentiel/raw-skills/` : 4 tirets em/en dans le texte visible
2. `/l-essentiel/raw-skills/carte/` : 2 tirets em/en
3. `/l-essentiel/raw-skills/maison/` : 2 tirets em/en
4. `/l-essentiel/raw-skills/infos/` : 12 tirets em/en
5. site : pas de robots.txt
6. site : pas de sitemap (le build indique pourtant `sitemap-index.xml` créé dans `dist/`)

Poids : page la plus lourde `/maison/`, environ 523 KB (5 HTML, 1 JS gz, 6 CSS gz, 49 polices, 463 images).
