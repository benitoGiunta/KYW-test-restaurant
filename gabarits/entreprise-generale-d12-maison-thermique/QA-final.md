# QA final : entreprise-generale-d12-maison-thermique

Build : OK (`dist/gabarits/entreprise-generale-d12-maison-thermique/`, 6 pages Astro).
Serveur : `dist` sur 127.0.0.1:4522 (arrêté après usage).
Crawl : 5 pages. Shoot : 3 dossiers de pages (404, accueil, postes).

## Captures et planches

| Page | Dossier captures | Planche |
|---|---|---|
| Accueil | `.shots-entreprise-generale-d12-maison-thermique-final/home/` | `.shots-entreprise-generale-d12-maison-thermique-final/home/planche.png` |
| Postes (gabarits-item) | `.shots-entreprise-generale-d12-maison-thermique-final/gabarits-item/` | `.shots-entreprise-generale-d12-maison-thermique-final/gabarits-item/planche.png` |
| 404 | `.shots-entreprise-generale-d12-maison-thermique-final/404/` | `.shots-entreprise-generale-d12-maison-thermique-final/404/planche.png` |

Note : `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (avertissements `ignoré 4` et `ignoré 480`). Les planches ont été produites en 1920 x 5280, 19 images chacune.

## Chiffres des report.json

| Mesure | Accueil | Postes | 404 |
|---|---|---|---|
| URL | `/gabarits/entreprise-generale-d12-maison-thermique/` | `/gabarits/entreprise-generale-d12-maison-thermique/postes/` | `/__shoot-missing-page-*` |
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 1 règle (`color-contrast`, sérieux, 2 nœuds) | 0 | 1 règle (`color-contrast`, sérieux, 2 nœuds) |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop / mobile (ms) | 96 / 1092 | 112 / 988 | 68 / 216 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments hors cadre (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Petites cibles desktop / mobile | 0 / 0 | 0 / 0 | 1 / 1 |
| Clavier : focus invisible | 3 | 0 | 0 |
| Clavier : blocage | oui (`stuck` true) | oui (`stuck` true) | non |
| Mouvement réduit : texte caché / en mouvement | 0 / non | 0 / non | 0 / non |
| Hover sans changement | 2 cibles sur 2 | non signalé | non signalé |

Détail des violations :
- Accueil : `.outil__chapo` et `.outil__compte`, `#fbf4f1` sur `#e0301e`, 4,18:1 (seuil 4,5:1).
- 404 : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (seuil 4,5:1).
- Accueil : 32 contrastes à vérifier (`contrastNeedsReview`). Postes : 14.

Éléments signalés hors seuil, sans violation : 404, une petite cible (`la page d'accueil`, 128 x 20).

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 2 WARN.
- WARN site : pas de `robots.txt`.
- WARN site : pas de `sitemap`.
- Page la plus lourde : `/gabarits/entreprise-generale-d12-maison-thermique/realisations/`, environ 2412 Ko (2344 Ko d'images, 44 polices).
- Journal : `.logs/entreprise-generale-d12-maison-thermique-final-audit.log`.

Aucune source modifiée.
