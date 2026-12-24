# QA revue 1 — englebert-law, variante portfolio (avocat-v1)

Mécanique, sans analyse de design. Source : build `dist/englebert-law/portfolio/`, serveur statique port 4501 (arrêté après contrôle).

## Build

- `scripts/build-site.mjs sites/englebert-law-portfolio` : exit 0, 12 pages, sitemap généré.

## Captures et planches

Crawl : 11 pages découvertes ; `shoot.mjs` a capturé 3 pages (journal `.logs/englebert-law-portfolio-revue1-shoot.log`).

| Page | Dossier de captures | Planche |
|---|---|---|
| Accueil `/englebert-law/portfolio/` | `.shots-englebert-law-portfolio-revue1/home/` | `.shots-englebert-law-portfolio-revue1/home/planche.png` |
| Matières `/englebert-law/portfolio/matieres/` | `.shots-englebert-law-portfolio-revue1/englebert-law-item/` | `.shots-englebert-law-portfolio-revue1/englebert-law-item/planche.png` |
| 404 (URL inexistante) | `.shots-englebert-law-portfolio-revue1/404/` | `.shots-englebert-law-portfolio-revue1/404/planche.png` |

Note : `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (messages « ignoré » dans le journal) ; les planches ont été produites (19 images chacune, 1920 × 5280).

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Axe : violations | 0 | 0 | 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis) |
| Axe : needs review (contraste) | 6 | 5 | 0 |
| Bureau — LCP (ms) | 88 | 48 | 28 |
| Bureau — CLS | 0 | 0 | 0 |
| Bureau — débordement X | non | non | non |
| Bureau — éléments hors écran / cibles < 24 px | 0 / 0 | 0 / 0 | 0 / 1 (`la page d'accueil` 128×20) |
| Mobile — LCP (ms) | 908 | 888 | 208 |
| Mobile — CLS | 0 | 0 | 0 |
| Mobile — débordement X | non | non | non |
| Mobile — cibles < 24 px | 0 | 0 | 1 (128×20) |
| Clavier — arrêts de tabulation | 12 | 12 | 3 |
| Clavier — focus invisible / sans focus visible | 0 / 0 | 0 / 0 | 0 / 0 |
| Clavier — blocage | non | non | non |
| Clavier — champ `skipLinkFirst` | false | false | false |
| Hauteur de page bureau / mobile (px) | 6844 / 5945 | — | 900 / 844 |

Fréquence d'images (défilement, bureau headless) : 60 fps, pire trame 17 ms sur les pages mesurées. Les mesures bureau FPS sont un plancher (rendu logiciel) ; les chiffres mobiles font foi (rapport lui-même).

## Audit (`audit.mjs`)

- Résultat : **0 FAIL, 5 WARN** (journal `.logs/englebert-law-portfolio-revue1-audit.log`).
- WARN : phrase répétée 2 fois sur `/matieres/liberte-expression/` (« Liberté d’expression et droit de l’information »), `/matieres/droit-d-auteur/` (« Droit de la création, droits d’auteur et droits voisins »), `/matieres/procedure-civile/` (« Droit de la procédure civile et de l’exécution ») ; absence de `robots.txt` ; absence de `sitemap`.
- Poids de la page la plus lourde : `/matieres/liberte-expression/`, ~297 Ko.

## Lignes à traiter (faits)

1. Page 404 : contraste insuffisant (`.kyw-footer__note` et un `span`, 4,36:1 contre 4,5:1) — seule violation axe relevée.
2. Page 404 : cible tactile 128×20 px (« la page d'accueil ») sous 24 px, bureau et mobile.
3. Audit : WARN répétition de phrase sur 3 pages de matières ; WARN absence de `robots.txt` et de `sitemap` (le sitemap est pourtant généré par le build, `sitemap-index.xml` — à vérifier côté audit).
4. Crawl : 11 pages découvertes, 3 seulement capturées (accueil, matières, 404) : les autres pages n'ont pas de captures dans cette passe.

Aucun fichier source modifié, aucun commit.
