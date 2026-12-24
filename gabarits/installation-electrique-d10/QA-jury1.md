# QA jury 1 : installation-electrique-d10

## Build

- Commande : `scripts/q.sh installation-electrique-d10-jury1-build node scripts/build-site.mjs gabarits/installation-electrique-d10`
- Résultat : exit 0, 13 pages construites en 3,03 s (journal `.logs/installation-electrique-d10-jury1-build.log`).
- Sortie : `dist/gabarits/installation-electrique-d10/`.

## Serveur local

- Lancement : `serve.mjs dist --port 4518`. Le PID 29442 a échoué (`EADDRINUSE` sur 127.0.0.1:4518, journal `.logs/serve-installation-electrique-d10.log`).
- Les mesures ci-dessous ont été prises sur un serveur déjà présent sur le port (PID 12103, démarré à 08:22, non lancé par cette exécution). Il sert le même `dist/`.
- Le PID 12103 n'a pas été arrêté : il n'a pas été lancé par cette exécution.

## Captures (shoot)

- Le crawl a trouvé 12 pages, mais le shoot n'en a capturé que 3 (`--crawl --nav`) :
  - `/gabarits/installation-electrique-d10/` (dossier `home`)
  - `/gabarits/installation-electrique-d10/photovoltaique/` (dossier `gabarits-item`)
  - `/__shoot-missing-page-…` (page 404 de sonde, dossier `404`)
- Dossiers : `.shots-installation-electrique-d10-jury1/<page>/` (`d-*`, `m-*`, `h-*`, `k-*`, `r-*`, `report.json`). Synthèse : `.shots-installation-electrique-d10-jury1/summary.json`.

## Planches

- Commande : `python3 scripts/planche.py <dossier>/planche.png <dossier>/d-*.png <dossier>/m-*.png --colonnes 4 --largeur 480`.
- Les options `--colonnes 4` et `--largeur 480` ont été lues comme des fichiers (« ignoré », journal `.logs/planche-installation-electrique-d10-*.log`). Planches produites à 1920 px de large, 19 images chacune.
- Fichiers :
  - `.shots-installation-electrique-d10-jury1/home/planche.png`
  - `.shots-installation-electrique-d10-jury1/gabarits-item/planche.png`
  - `.shots-installation-electrique-d10-jury1/404/planche.png`

## Mesures par page (report.json)

| Mesure | home | gabarits-item (photovoltaique) | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 : `color-contrast` x2 |
| CLS bureau / mobile | 0,001 / 0,001 | 0,032 / 0 | 0 / 0 |
| LCP bureau (élément) | 224 ms (h1) | 160 ms (p.lead) | 112 ms (p) |
| LCP mobile (élément) | 984 ms (h1) | 964 ms (p.lead) | 324 ms (p) |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Cibles tactiles trop petites | 0 | 0 | 1 : « la page d'accueil » 128x20 |
| Éléments cachés (texte réduit) | 0 | 0 | 0 |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 2 | 2 | 2 |
| Information par couleur seule | 2 | 3 | 0 |
| FPS défilement bureau / mobile | 58 / 42 | 60 / 57 | 60 / 61 |
| Mouvement réduit respecté | non | non | non |
| Mouvement au repos | oui | oui | non |

## Audit (audit.mjs)

- Résultat : 0 FAIL, 4 WARN.
- WARN :
  - `/services/` : phrase répétée 2 fois, « à partir de 55 € HTVA ».
  - `/zone/` : phrase répétée 2 fois, « Axe E411 et sud de Bruxelles ; certaines pages citent aussi Liège, Cha… ».
  - site : pas de `robots.txt`.
  - site : pas de `sitemap`.
- Poids de la page la plus lourde : `/realisations/`, environ 2206 Ko (images 2130 Ko, polices 55 Ko, 9 JS et 6 CSS compressés).
- Le build a écrit `sitemap-index.xml` dans `gabarits/installation-electrique-d10/dist`, mais l'audit ne le trouve pas à la racine du site servi.

## Lignes FAIL

Aucune.
