# QA build : paermentier-avocate-awwwards

Faits seulement. Build : `dist/paermentier-avocate/awwwards/` (6 pages générées, rc 0). Serveur local port 4502, arrêté après les captures. Captures : `.shots-paermentier-avocate-awwwards-build/`.

## Pages capturées

Le shoot a produit 3 dossiers (un par page). L'audit a crawlé 5 pages.

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil (`/paermentier-avocate/awwwards/`) | `.shots-paermentier-avocate-awwwards-build/home/` | `.shots-paermentier-avocate-awwwards-build/home/planche.png` |
| Matières (`/matieres/`) | `.shots-paermentier-avocate-awwwards-build/paermentier-avocate-item/` | `.shots-paermentier-avocate-awwwards-build/paermentier-avocate-item/planche.png` |
| 404 (`/__shoot-missing-page-…`) | `.shots-paermentier-avocate-awwwards-build/404/` | `.shots-paermentier-avocate-awwwards-build/404/planche.png` |

Note : `scripts/planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers d'entrée (« ignoré 4 », « ignoré 480 »). Les planches sont sorties en 1920 × 5280 px, 19 images chacune, sans ces options.

## Chiffres par page (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 (color-contrast, serious, 2 nœuds) |
| Axe contrast à revoir (incomplete) | 32 | 24 | 0 |
| LCP desktop (ms) | 52 (h2.xl) | 52 (p) | 36 (p) |
| LCP mobile (ms) | 900 (p.tete__texte) | 904 (p) | 212 (p) |
| CLS desktop | 0,002 | 0 | 0 |
| CLS mobile | 0,001 | 0 | 0 |
| Chargement load desktop (ms) | 72 | 61 | 18 |
| Chargement load mobile (ms) | 1842 | 1826 | 398 |
| Débordement horizontal desktop / mobile | non / non | non / non | non / non |
| Éléments cachés (offenders) desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Cibles tactiles petites desktop / mobile | 6 / 6 | 6 / 6 | 1 / 1 |
| Clavier : focus invisible | 0 | 0 | 0 |
| Clavier : focus visible absent | 0 | 0 | 0 |
| Clavier : lien d'évitement en premier | non | non | non |
| Clavier : focus bloqué (stuck) | non | oui | non |
| Clavier : arrêts de tabulation | 12 | 9 | 3 |
| Survol : cibles / sans changement / couvertes | 7 / 0 / 0 | 7 / 1 / 0 | 2 / 2 / 0 |
| Mouvement réduit : écran encore animé / texte caché | non / 0 | non / 0 | non / 0 |

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 2 WARN.
- WARN site : « no robots.txt » ; « no sitemap » (contrôle fait à la racine du serveur local, `sitemap-index.xml` existe dans `dist/paermentier-avocate/awwwards/`).
- Poids de la page la plus lourde (`/matieres/`) : ~176 Ko ; HTML 3, JS 60 (gz), CSS 4 (gz), polices 98, images 11.

## Points à retenir (faits)

- Page Matières : focus clavier bloqué (`stuck: true`) sur 9 arrêts de tabulation.
- Page 404 : 1 violation axe sérieuse (color-contrast, 2 nœuds).
- Accueil : LCP mobile 900 ms, le plus élevé des trois ; LCP desktop 52 ms.
- FPS desktop mesuré sur rendu logiciel headless : non significatif (le rapport le précise).
