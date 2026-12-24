# QA build : englebert-law / portfolio (avocat-v1)

Faits uniquement. Build : `scripts/build-site.mjs sites/englebert-law-portfolio` exit 0 (12 pages, sitemap créé).
Serveur de prévisualisation : `serve.mjs dist --port 4501`, arrêté après les captures.

## Captures et planches

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/englebert-law/portfolio/` | `.shots-englebert-law-portfolio-build/home/` | `.shots-englebert-law-portfolio-build/home/planche.png` |
| Matières `/englebert-law/portfolio/matieres/` | `.shots-englebert-law-portfolio-build/englebert-law-item/` | `.shots-englebert-law-portfolio-build/englebert-law-item/planche.png` |
| 404 `/__shoot-missing-page-…` | `.shots-englebert-law-portfolio-build/404/` | `.shots-englebert-law-portfolio-build/404/planche.png` |

Remarques :
- Le crawl a trouvé 11 pages ; `shoot.mjs` n'en a capturé que 3 (accueil, matières, 404).
- Les planches ont été générées avec `scripts/planche.py` ; les options `--colonnes` et `--largeur` ont été signalées « ignorées » par le script, la mise en page est celle par défaut (1920 × 5280 px, 19 vignettes chacune).
- Journaux : `.logs/englebert-law-portfolio-build-shoot.log`, `.logs/englebert-law-portfolio-build-audit.log`.

## Chiffres par page (report.json / summary.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (serious) | 0 | 0 | 1 (color-contrast ×2 : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe needs-review (contraste) | 6 | 5 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 92 (`span.empile__mot`) | 44 (`span.empile__mot`) | 20 (`p`) |
| LCP mobile (ms) | 932 (`p.empile__intro`) | 932 (`span.empile__mot`) | 200 (`p`) |
| FPS scroll desktop / mobile | 60 / 60 | 60 / 60 | 61 / 60 |
| Débordement horizontal | non | non | non |
| Cibles tactiles petites | 0 | 0 | 1 (« la page d'accueil » 128×20 px) |
| Texte caché réduit | 0 | 0 | 0 |
| Mouvement avec réduction | non | non | non |
| Stabilisation premier écran (ms) | 2236 | 2255 | 2111 |
| Focus visible absent | 0 | 0 | 0 |
| Focus invisible | 0 | 0 | 0 |
| Focus bloqué | non | non | non |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 1 | 3 | 2 |
| Survol : couleur seule | 4 | 4 | 0 |
| Ordre clavier | 12 arrêts, dont « Aller au contenu » en 1er | 12 arrêts, dont « Aller au contenu » en 1er | 2 arrêts puis sortie du document |

Notes :
- Accueil : le survol « Écrire au cabinet » et « +32 476 97 28 64 » change la couleur ; l'un des cas sans changement est signalé.
- Matières : survol de « Liberté d'expression… » change seulement le fond ; 3 cas sans changement.
- Mobile : ralentissement CPU 4× et 4G lente (règle du rapport).

## Audit (`audit.mjs`)

- Pages crawlées : 11 ; page la plus lourde `/matieres/liberte-expression/` (~297 Ko ; 188 images, 95 polices).
- Résultat : **0 FAIL, 5 WARN**.
- WARN (3) : phrase répétée 2× sur `/matieres/liberte-expression/` (« Liberté d’expression et droit de l’information »), `/matieres/droit-d-auteur/` (« Droit de la création, droits d’auteur et droits voisins »), `/matieres/procedure-civile/` (« Droit de la procédure civile et de l’exécution »).
- WARN (2) : site sans `robots.txt` ; site sans sitemap (le build a pourtant créé `sitemap-index.xml` dans `dist/`).

## Fichiers modifiés

Aucun fichier source modifié, aucun commit. Seuls les dossiers `.shots-englebert-law-portfolio-build/`, `.logs/` et ce fichier ont été créés. `dist/` a été régénéré par le build.
