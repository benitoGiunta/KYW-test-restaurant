# QA build : yang-guo-fu / awwwards

Étape : build, passe 1. Source : dist/yang-guo-fu/awwwards/ servi sur http://127.0.0.1:4502/yang-guo-fu/awwwards/ (serveur arrêté).

## Build
- `node scripts/build-site.mjs sites/yang-guo-fu-awwwards` : exit 0, 5 pages construites en 1,10 s.

## Pages capturées

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | /home/user/KYW-test-restaurant/.shots-yang-guo-fu-awwwards-build/home/ | /home/user/KYW-test-restaurant/.shots-yang-guo-fu-awwwards-build/home/planche.png |
| Carte (yang-guo-fu-item) | /home/user/KYW-test-restaurant/.shots-yang-guo-fu-awwwards-build/yang-guo-fu-item/ | /home/user/KYW-test-restaurant/.shots-yang-guo-fu-awwwards-build/yang-guo-fu-item/planche.png |
| 404 (page introuvable, sonde du crawl) | /home/user/KYW-test-restaurant/.shots-yang-guo-fu-awwwards-build/404/ | /home/user/KYW-test-restaurant/.shots-yang-guo-fu-awwwards-build/404/planche.png |

Rapports : `report.json` dans chaque dossier.

## Chiffres (report.json)

| Indicateur | Accueil | Carte | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 1 (label-content-name-mismatch, serious, 1 nœud) | 1 (label-content-name-mismatch, serious, 1 nœud) | 1 (color-contrast, serious, 2 nœuds) |
| Axe : contrastNeedsReview | 17 | 14 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 64 (img) | 88 (div.split-line) | 44 (p) |
| LCP mobile (ms, throttled) | 1384 (img) | 992 (p) | 228 (p) |
| FPS défilement desktop / mobile | 60 / 60 | 60 / 60 | 60 / 61 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) mobile | 0 | 0 | 0 |
| Cibles tactiles < 24 px (desktop) | 7 | 7 | 1 |
| Focus clavier sans indicateur visible | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Mouvement idle | oui | non | non |
| Mouvement en mode réduit | 0 texte masqué, animation : non | idem | idem |

Cibles tactiles < 24 px, desktop, accueil : CARTE 46x24, LE MALATANG 96x24, VENIR 41x24, Carte 35x24, Le malatang 76x24, Venir 32x24, Site de l'enseigne 108x24.

Note du rapport : le FPS desktop tourne en headless sur GPU logiciel (plancher, pas une mesure réelle) ; les chiffres mobiles (4x ralentissement CPU, 4G lente) font foi.

## Audit (audit.mjs)
- FAIL : 0
- WARN : 2 (site : pas de robots.txt, pas de sitemap)
- 4 pages explorées ; page la plus lourde : /yang-guo-fu/awwwards/, ~829 Ko (images 690 Ko, JS 60 Ko gz, CSS 5 Ko gz, polices 68 Ko).

## Notes
- La sonde 404 est incluse dans le crawl comme page à part ; ses captures n'ont pas de valeur de contenu.
- Planches générées avec scripts/planche.py : les options --colonnes et --largeur ont été passées, mais planche.py les lit mal (zip sur argv) et les a traitées comme fichiers ignorés ; les planches sont produites en largeur par défaut (1920 px), 19 images chacune.
