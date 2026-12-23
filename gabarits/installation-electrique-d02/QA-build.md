# QA build : gabarits/installation-electrique-d02

Build : `scripts/build-site.mjs gabarits/installation-electrique-d02`, succès (exit 0), 24 pages, sortie `gabarits/installation-electrique-d02/dist/`.
Serveur local : `dist` sur 127.0.0.1:4502 (PID 27929, arrêté après les captures).
Crawl : 23 pages ; captures par type de page (home, gabarits-item, 404).

## Captures et planches

| Page | Dossier captures | Planche |
|---|---|---|
| home (`/gabarits/installation-electrique-d02/`) | `.shots-installation-electrique-d02-build/home/` | `.shots-installation-electrique-d02-build/home/planche.png` (1920 x 5280, 19 images) |
| gabarits-item (`/realisations/`) | `.shots-installation-electrique-d02-build/gabarits-item/` | `.shots-installation-electrique-d02-build/gabarits-item/planche.png` (1920 x 5280, 19 images) |
| 404 (`/__shoot-missing-page-*`) | `.shots-installation-electrique-d02-build/404/` | `.shots-installation-electrique-d02-build/404/planche.png` (1920 x 5280, 19 images) |

Résumé : `.shots-installation-electrique-d02-build/summary.json`.
Note : la commande de planche a reçu `--colonnes 4 --largeur 480` ; `scripts/planche.py` ne connaît pas ces options (elles ont été lues comme des fichiers et ignorées), la planche est donc générée à sa largeur par défaut.

## Chiffres par page (report.json / summary.json)

| Mesure | home | gabarits-item | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 (color-contrast x2) |
| CLS desktop / mobile | 0 / 0,048 | 0 / 0,001 | 0 / 0 |
| LCP desktop / mobile (ms) | 312 / 1696 | 304 / 1128 | 108 / 420 |
| Débordement horizontal (desktop / mobile) | non / non | non / non | non / non |
| Cibles tactiles petites | 0 | 0 | 1 (lien « la page d'accueil » 128x20) |
| Texte masqué | 0 | 0 | 0 |
| Éléments GL cachés | 0 | 0 | 0 |
| Focus clavier non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement premier | non | non | non |
| Hover sans changement / changement de couleur seul | 1 / 1 | 1 / 0 | 2 / 0 |
| FPS scroll desktop / mobile | 60 / 34 | 60 / 57 | 60 / 60 |
| Mouvement en réduction / mouvement au repos | non / non | non / non | non / non |

## Audit (scripts/audit.mjs)

- FAIL : 0
- WARN : 29
  - site : pas de robots.txt, pas de sitemap (2).
  - Tiret em/en dans le texte visible (1 par page) : situations/autoconstruction, batteries, bornes, cablage, conformite, depannage, domotique, eclairage, installation, parlophonie, photovoltaique, renovation, tertiaire, videosurveillance, faq, garanties, zone, tarifs (18).
  - Phrase répétée 2 fois : tarifs « à partir de 55 € HTVA », situations/eclairage « Éclairage de la cour du château d'Annevoie » (2).
  - Les 7 WARN restants sont dans le journal d'audit (`.logs/installation-electrique-d02-build-audit.log`).

## Journaux
- Build : `.logs/installation-electrique-d02-build-build.log`
- Captures : `.logs/installation-electrique-d02-build-shoot.log`
- Audit : `.logs/installation-electrique-d02-build-audit.log`
- Serveur : `.logs/serve-installation-electrique-d02.log`
