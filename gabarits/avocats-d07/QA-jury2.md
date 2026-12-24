# QA jury 2 : gabarits/avocats-d07

Build : `scripts/build-site.mjs gabarits/avocats-d07` exit 0, 40 pages construites dans `dist/gabarits/avocats-d07/`.
Serveur : `serve.mjs dist --port 4512`. Un premier lancement (PID 2740) s'est arrêté avant les captures ; les chiffres ci-dessous viennent du second lancement (PID 5827), arrêté ensuite.

## Pages capturées (dossiers `.shots-avocats-d07-jury2/`)

| Page | URL | Dossier | Planche |
|---|---|---|---|
| Accueil | /gabarits/avocats-d07/ | `.shots-avocats-d07-jury2/home/` | `.shots-avocats-d07-jury2/home/planche.png` |
| Matières (gabarit item) | /gabarits/avocats-d07/matieres/ | `.shots-avocats-d07-jury2/gabarits-item/` | `.shots-avocats-d07-jury2/gabarits-item/planche.png` |
| 404 | /__shoot-missing-page-… | `.shots-avocats-d07-jury2/404/` | `.shots-avocats-d07-jury2/404/planche.png` |

Chaque planche : 1920 × 5280 px, 19 images. `scripts/planche.py` n'a pas lu `--colonnes 4 --largeur 480` : ces options ont été prises pour des fichiers (« ignoré 4 », « ignoré 480 »), la largeur est donc celle par défaut.

## Chiffres (report.json)

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe (sérieuses) | 0 | 0 | 1 : `color-contrast` ×2 (`.kyw-footer__note`, `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1) |
| Needs review axe | 14 | 3 | 0 |
| CLS desktop / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP desktop (ms) | 116 (`a#cran-tribunal-de-police`) | 72 (`h1`) | 40 (`p`) |
| LCP mobile (ms, throttlé) | 1040 (`p`) | 1008 (`h1`) | 256 (`p`) |
| Débordement horizontal | non | non | non |
| Cibles tactiles trop petites | 0 | 0 | 1 (« la page d'accueil » 128×20, desktop et mobile) |
| Texte masqué réduit | 0 | 0 | 0 |
| Focus clavier invisible / absent | 0 / 0 | 0 / 0 | 0 / 0 |
| Lien d'évitement en premier | non | non | non |
| Survol sans changement | 0 | 0 | 2 |
| Indication par couleur seule | 1 | 1 | 0 |
| FPS scroll (desktop / mobile) | 60 / 60 | 60 / 60 | 60 / 60 |
| Hero stabilisé (ms) | 2388 | 2298 | 2192 |
| Mouvement réduit | non | non | non |
| Mouvement au repos | oui | non | non |
| Hauteur page desktop / mobile (px) | 3866 / 5207 | 3845 / 5923 | 900 / 844 |

Notes : la page 404 a un `skipLinkFirst` à false et une navigation clavier qui sort de la page après « Réalisé par » (`body: focus left the page`). Le rapport desktop indique que les FPS sont mesurés sur GPU logiciel headless (plancher, pas une mesure matérielle).

## Audit (`audit.mjs`)

Résultat : **0 FAIL, 15 WARN**, 39 pages explorées, page la plus lourde ~168 KB.

WARN :
- `site` : pas de robots.txt
- `site` : pas de sitemap
- 13 WARN « phrase répétée » sur les pages :
  - `/gabarits/avocats-d07/` : « Extrait de la FAQ du cabinet » (16×) ; « Du lundi au vendredi : 08h30 à 17h30 · Mercredi : à bureau fermé » (23×) ; « Isabelle Laloux , assistante +32 81 23 08 13 » (23×) ; « Bail, voisinage et dégâts de gibier » (3×) ; « Une situation familiale difficile est souvent le résultat d’une histoi… » (2×) ; « Le cabinet vous indique l’avocat à l’ouverture de votre demande. » (4×) ; « Au terme d’une information répressive menée par le Parquet du Procureu… » (2×) ; « Obligations professionnelles : créances et contrats » (2×) ; « Droit de l’indemnisation des dommages corporels » (2×)
  - `/gabarits/avocats-d07/avocats/` : « Titulaire d’un master en droit de l’UCL » (2×) ; « Prestation de serment au Barreau de Namur » (2×) ; « Collaboratrice au sein du cabinet depuis 2026 » (2×)
  - `/gabarits/avocats-d07/matieres/construction/` : « Que vous soyez maître d’ouvrage, architecte, ingénieur ou entrepreneur » (2×)

Journaux : `.logs/avocats-d07-jury2-build.log`, `.logs/avocats-d07-jury2-shoot.log`, `.logs/avocats-d07-jury2-audit.log`, `.logs/serve-avocats-d07.log`. Aucune source modifiée.
