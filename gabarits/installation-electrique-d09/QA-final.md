# QA final — gabarits/installation-electrique-d09

Faits relevés après build et service statique (port 4516, arrêté ensuite). Aucune source modifiée.

## Build

- Commande : `scripts/q.sh installation-electrique-d09-final-build node scripts/build-site.mjs gabarits/installation-electrique-d09`
- Résultat : exit 0, 15 pages construites en 2,42 s, sitemap créé. Journal : `.logs/installation-electrique-d09-final-build.log`
- `build_ok` : true

## Captures et planches

Le crawl a énuméré 14 pages (audit), mais `shoot.mjs --crawl --nav` n'a capturé que 3 dossiers.

| Dossier | Page | Captures | Planche |
|---|---|---|---|
| `.shots-installation-electrique-d09-final/home/` | `/gabarits/installation-electrique-d09/` | d-*, m-*, h-*, k-*, r-* | `.shots-installation-electrique-d09-final/home/planche.png` |
| `.shots-installation-electrique-d09-final/gabarits-item/` | `/gabarits/installation-electrique-d09/conformite/` | d-*, m-*, h-*, k-*, r-* | `.shots-installation-electrique-d09-final/gabarits-item/planche.png` |
| `.shots-installation-electrique-d09-final/404/` | `/__shoot-missing-page-*` (sonde 404) | d-*, m-*, h-*, k-*, r-* | `.shots-installation-electrique-d09-final/404/planche.png` |

Rapports : `.shots-installation-electrique-d09-final/<dossier>/report.json`.

## Chiffres par page

| Mesure | home | conformite | 404 (sonde) |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 2 `color-contrast` (sérieux, 1) |
| CLS desktop / mobile | 0,001 / 0,001 | 0,001 / 0,001 | 0 / 0 |
| LCP desktop (ms) | 184 (h1) | 108 (h1.titre-page) | 40 (p) |
| LCP mobile (ms) | 1768 (img.objet) | 1076 (h1.titre-page) | 256 (p) |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (glHidden) | 0 | 0 | 0 |
| Cibles tactiles petites | 0 | 0 | 1 |
| Clavier : arrêts de focus | 12 | 12 | 3 |
| Focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Focus bloqué | non | non | non |
| Lien d'évitement premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Survol changement couleur seul | 3 | 3 | 0 |
| Texte caché (reduced motion) | 0 | 0 | 0 |
| Mouvement en reduced motion | non | non | non |
| settledMs desktop / mobile | 2837 / 6466 | 2508 / 4965 | 2217 / 2510 |
| FPS scroll desktop / mobile | 59 / 60 | 60 / 60 | 60 / 60 |

Détail axe (404) : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
Contrôle contraste à vérifier (needsReview) : home 88, conformite 25, 404 0.

## Audit (`scripts/audit.mjs`)

- Lignes FAIL : aucune (0 FAIL).
- Nombre de WARN : 4.
  - Phrase répétée 2x « À partir de 55 € HTVA » sur `/gabarits/installation-electrique-d09/`
  - Phrase répétée 2x « À partir de 55 € HTVA » sur `/gabarits/installation-electrique-d09/lots/tableau/`
  - Pas de `robots.txt`
  - Pas de `sitemap`
- Page la plus lourde : `/gabarits/installation-electrique-d09/realisations/`, environ 2789 Ko (images 2713 Ko).
- Journal : `.logs/installation-electrique-d09-final-audit.log`

## Processus

- Serveur : `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4516`, PID 11996, journal `.logs/serve-installation-electrique-d09.log`. Arrêté (kill -9).
- Journaux shoot : `.logs/installation-electrique-d09-final-shoot.log`
