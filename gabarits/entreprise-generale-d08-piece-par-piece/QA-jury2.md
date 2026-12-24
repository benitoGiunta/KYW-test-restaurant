# QA jury 2 : entreprise-generale-d08-piece-par-piece

Build : OK (6 pages générées : 404, devis, entreprise, index, realisations, services). Journal : `.logs/entreprise-generale-d08-piece-par-piece-jury2-build.log`.
Serveur local : `dist` sur port 4514, arrêté après contrôle.

## Captures et planches

Le crawl n'a produit que trois dossiers de page. Les pages devis, entreprise et realisations ne sont pas capturées (seul `services` a été atteint par la navigation).

| Page | URL testée | Dossier | Planche |
|---|---|---|---|
| Accueil | `/gabarits/entreprise-generale-d08-piece-par-piece/` | `.shots-entreprise-generale-d08-piece-par-piece-jury2/home/` | `.shots-entreprise-generale-d08-piece-par-piece-jury2/home/planche.png` |
| Services (item) | `/gabarits/entreprise-generale-d08-piece-par-piece/services/` | `.shots-entreprise-generale-d08-piece-par-piece-jury2/gabarits-item/` | `.shots-entreprise-generale-d08-piece-par-piece-jury2/gabarits-item/planche.png` |
| 404 | `/__shoot-missing-page-…` | `.shots-entreprise-generale-d08-piece-par-piece-jury2/404/` | `.shots-entreprise-generale-d08-piece-par-piece-jury2/404/planche.png` |

Synthèse : `.shots-entreprise-generale-d08-piece-par-piece-jury2/summary.json`.
Note : `scripts/planche.py` n'interprète pas `--colonnes` ni `--largeur` (ils sont signalés « ignoré » dans le journal). Les planches sont sorties en 1920 px de large, 19 images chacune.

## Chiffres par page (report.json)

| Mesure | Accueil | Services | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| LCP desktop | 276 ms (img) | 108 ms (h1) | 168 ms (p) |
| LCP mobile (throttled) | 1088 ms (img) | 1120 ms (h1) | 372 ms (p) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments débordant (offenders) | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil » 128×20) |
| Violations axe (serious) | 0 | 0 | 1 règle : color-contrast x2 |
| Skip link premier focusable | non | non | non |
| Focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Hover sans changement | 0 | 2 | 2 |
| Texte caché réduit | 0 | 0 | 0 |
| Mouvement réduit respecté | non déclaré (`movingReduced` false) | false | false |
| Animation au repos | oui (idle à 35 %) | non | non |
| FPS scroll desktop / mobile | 60 / 59 | 60 / 61 | 60 / 60 |
| Hauteur page desktop | 8175 px | 5108 px | 900 px |

## Audit (audit.mjs)

- FAIL : 0
- WARN : 10 (journal : `.logs/entreprise-generale-d08-piece-par-piece-jury2-audit.log`)
  - 8 avertissements « phrase répétée » sur la page realisations (ex. « Un devis pour une annexe ou une extension » ×2, « Rénovation et transformations (sur ce chantier) » ×4).
  - 1 avertissement « phrase répétée 2x » sur services : « La salle de bain sous toiture ».
  - 2 avertissements site : absence de `robots.txt` et de `sitemap`.

## Fichiers

- Build : `.logs/entreprise-generale-d08-piece-par-piece-jury2-build.log`
- Capture : `.logs/entreprise-generale-d08-piece-par-piece-jury2-shoot.log`
- Audit : `.logs/entreprise-generale-d08-piece-par-piece-jury2-audit.log`
- Serveur : `.logs/serve-entreprise-generale-d08-piece-par-piece.log`
