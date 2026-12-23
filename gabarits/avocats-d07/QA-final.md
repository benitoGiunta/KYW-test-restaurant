# QA final : gabarits/avocats-d07

## Build

- Commande : `scripts/q.sh avocats-d07-final-build node scripts/build-site.mjs gabarits/avocats-d07`
- Résultat : exit 0, 40 pages construites en 2,30 s, sitemap créé dans `gabarits/avocats-d07/dist`.
- Journal : `.logs/avocats-d07-final-build.log`

## Serveur

- `node .claude/skills/awwwards/scripts/serve.mjs dist --port 4512`, PID 21912, journal `.logs/serve-avocats-d07.log`.
- `GET http://127.0.0.1:4512/gabarits/avocats-d07/` : HTTP 200.
- Arrêté en fin de run (`pkill` sur le processus, confirmé absent).

## Captures et planches

Crawl (`--crawl --nav`) : 39 pages trouvées, 3 pages capturées (sortie de `shoot.mjs` : « 3 pages shot »).

| Page | Dossier captures | Planche | Captures |
|---|---|---|---|
| Accueil `/gabarits/avocats-d07/` | `.shots-avocats-d07-final/home/` | `.shots-avocats-d07-final/home/planche.png` | 39 PNG (13 d-*, 6 m-*, 8 h-*, 2 k-*, r-*) |
| `/gabarits/avocats-d07/matieres/` | `.shots-avocats-d07-final/gabarits-item/` | `.shots-avocats-d07-final/gabarits-item/planche.png` | 37 PNG |
| Page 404 (`/__shoot-missing-page-…`) | `.shots-avocats-d07-final/404/` | `.shots-avocats-d07-final/404/planche.png` | 27 PNG |

- Planches : 1920 × 5280 px, 19 images chacune (d-*.png et m-*.png).
- Les options `--colonnes 4 --largeur 480` n'ont pas été prises en compte par `scripts/planche.py` : les arguments ont été lus comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites sans ces réglages.
- Rapports : `<dossier>/report.json`.

## Chiffres par page

| Mesure | Accueil | Matières | 404 |
|---|---|---|---|
| Erreurs console | 0 | 0 | 0 |
| Requêtes en échec | 0 | 0 | 0 |
| Violations axe | 0 | 0 | 1 règle (`color-contrast`, 2 nœuds, serious) |
| CLS bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| LCP bureau (ms) | 104 | 144 | 52 |
| LCP mobile (ms) | 1052 | 1016 | 248 |
| Débordement horizontal bureau / mobile | non / non | non / non | non / non |
| Éléments hors écran (offenders) bureau / mobile | 0 / 0 | 0 / 0 | 0 / 0 |
| Texte caché en mouvement réduit | 0 | 0 | 0 |
| Focus clavier bloqué | non | non | non |
| Focus non visible / invisible | 0 / 0 | 0 / 0 | 0 / 0 |
| Survol sans changement | 0 | 0 | 2 |
| FPS défilement bureau / mobile (headless) | voir report.json | voir report.json | 60 / 61 |

Détail des violations axe (404) : `.kyw-footer__note` et un `span`, couleur `#6b787d` sur `#fbfaf8`, contraste 4,36:1 (minimum 4,5:1).

Détail des survols sans changement (404) : lien « la page d'accueil » et lien « Réalisé par ».

Notes du rapport : les FPS bureau sont ceux d'un rendu logiciel headless ; les mesures mobiles sont faites en ralentissement CPU ×4 et 4G lente.

## Audit (`scripts/q.sh avocats-d07-final-audit node .claude/skills/awwwards/scripts/audit.mjs http://127.0.0.1:4512/gabarits/avocats-d07/`)

- Résultat : **0 FAIL, 15 WARN**. 39 pages crawlées. Page la plus lourde : `/gabarits/avocats-d07/` (~169 KB ; HTML 9, JS 23 gz, CSS 5 gz, polices 90, images 41).
- WARN (répétitions de phrases, 13) :
  - `/gabarits/avocats-d07/` : « Extrait de la FAQ du cabinet. » (16 fois)
  - `/gabarits/avocats-d07/` : « Du lundi au vendredi : 08h30 à 17h30 · Mercredi : à bureau fermé » (23 fois)
  - `/gabarits/avocats-d07/` : « Isabelle Laloux , assistante +32 81 23 08 13 » (23 fois)
  - `/gabarits/avocats-d07/` : « Bail, voisinage et dégâts de gibier » (3 fois)
  - `/gabarits/avocats-d07/` : « Une situation familiale difficile est souvent le résultat d’une histoi… » (2 fois)
  - `/gabarits/avocats-d07/` : « Le cabinet vous indique l’avocat à l’ouverture de votre demande. » (4 fois)
  - `/gabarits/avocats-d07/` : « Au terme d’une information répressive menée par le Parquet du Procureu… » (2 fois)
  - `/gabarits/avocats-d07/` : « Obligations professionnelles : créances et contrats » (2 fois)
  - `/gabarits/avocats-d07/` : « Droit de l’indemnisation des dommages corporels » (2 fois)
  - `/gabarits/avocats-d07/avocats/` : « Titulaire d’un master en droit de l’UCL » (2 fois)
  - `/gabarits/avocats-d07/avocats/` : « Prestation de serment au Barreau de Namur » (2 fois)
  - `/gabarits/avocats-d07/avocats/` : « Collaboratrice au sein du cabinet depuis 2026 » (2 fois)
  - `/gabarits/avocats-d07/matieres/construction/` : « Que vous soyez maître d’ouvrage, architecte, ingénieur ou entrepreneur » (2 fois)
- WARN site : pas de `robots.txt`, pas de `sitemap` (le sitemap-index est pourtant généré dans `dist/`).

## Fichiers modifiés

Aucune source modifiée par cette session. Seuls ont été écrits : `dist/` (build), `.logs/`, `.shots-avocats-d07-final/`, et ce fichier.
