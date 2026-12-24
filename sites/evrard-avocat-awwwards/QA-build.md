# QA build : evrard-avocat / awwwards (faits, sans analyse de design)

URL testée : http://127.0.0.1:4502/evrard-avocat/awwwards/ (serveur local sur `dist/`, arrêté après test).
Build : `node scripts/build-site.mjs sites/evrard-avocat-awwwards` → exit 0, 7 pages construites, `dist/evrard-avocat/awwwards/`.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-build/home/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-build/home/planche.png` |
| Fiche matière (`matieres/`) | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-build/evrard-avocat-item/` (40 fichiers) | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-build/evrard-avocat-item/planche.png` |
| 404 | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-build/404/` (28 fichiers) | `/home/user/KYW-test-restaurant/.shots-evrard-avocat-awwwards-build/404/planche.png` |

Note : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (options non reconnues en position actuelle) ; les planches ont été produites en 1920 px de large, 19 images chacune, sans ces options.

## Chiffres (report.json)

| Mesure | Accueil | Fiche matière | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (impact serious/critical) | 0 | 0 | 1 (`color-contrast`) |
| Violations axe, total | 0 | 0 | 1 |
| Contraste « à revoir » (axe) | 14 | 13 | 0 |
| LCP desktop (ms) | 508 (`p.chapo`) | 80 (`h2.groupe__titre`) | 28 (`p`) |
| LCP mobile (ms) | 1972 (`p.chapo`) | 904 (`p`) | 252 (`p`) |
| CLS desktop | 0.004 | 0.003 | 0 |
| CLS mobile | 0.003 | 0.003 | 0 |
| FPS scroll mobile | 60 | 60 | n/a (desktop 61) |
| Éléments cachés (texte, reduced motion) | 0 | 0 | 0 |
| Débordement horizontal | champ absent du report.json (non mesuré par ce champ) | idem | idem |
| Tabulations clavier (arrêts) | 12 | 12 | 3 |
| Hauteur mobile (px) | 4754 | 5629 | 844 |

Pages crawlées par l'audit : 6 (heaviest : `/evrard-avocat/awwwards/matieres/`, ~203 KB ; JS 60 KB gz ; CSS 5 KB gz ; fonts 38 ; images 96).
Le shoot a rapporté 3 pages (home, fiche matière, 404) ; les autres pages crawlées n'ont pas de dossier de captures.

## Audit (audit.mjs)

- FAIL : 0
- WARN : 2 (« no robots.txt », « no sitemap » sur le site servi en local ; le sitemap-index.xml existe pourtant dans le build)

## Fichiers
- Journaux : `/home/user/KYW-test-restaurant/.logs/evrard-avocat-awwwards-build-*.log`
- Aucun fichier source modifié, aucun commit.
