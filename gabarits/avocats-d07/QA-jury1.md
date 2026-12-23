# QA jury 1 : gabarits/avocats-d07

Build : `scripts/build-site.mjs gabarits/avocats-d07` OK, 40 pages construites, sorties dans `dist/gabarits/avocats-d07/`.
Serveur local : `serve.mjs dist --port 4512` (arrêté après les contrôles).
Captures : `.shots-avocats-d07-jury1/<page>/`. Planches : `.shots-avocats-d07-jury1/<page>/planche.png`.
Synthèse shoot : `.shots-avocats-d07-jury1/summary.json`.

## Page d'accueil (`/gabarits/avocats-d07/`)
- Captures : `.shots-avocats-d07-jury1/home/` (d-00 à d-07, d-90 à d-92, h-01 à h-07, k-01 à k-04, m-01 à m-06, r-01, r-02, report.json)
- Planche : `.shots-avocats-d07-jury1/home/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation.
- LCP : bureau 180 ms, mobile 1404 ms (élément p ou h1 selon report). CLS : bureau 0, mobile 0.
- Débordement horizontal : non. Éléments de débordement : 0. Cibles tactiles petites : 0. Texte masqué (mode réduit) : 0. Éléments GL masqués : 0.
- Clavier : pas de lien d'évitement en premier. Focus non visible : 0. Focus invisible : 0. Focus bloqué : non.
- Survol : 2 cibles sans changement (h-01, h-02). Changement par couleur seule : 1.
- Mouvement au repos : oui (idleMotion true). FPS bureau 60, mobile 55.

## Page matière (`/gabarits/avocats-d07/matieres/`)
- Captures : `.shots-avocats-d07-jury1/gabarits-item/` (d-00 à d-07, d-90 à d-92, h-01 à h-06, k-01 à k-04, m-01 à m-06, r-01, r-02, report.json)
- Planche : `.shots-avocats-d07-jury1/gabarits-item/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation.
- LCP : bureau 240 ms, mobile 1328 ms (élément h1). CLS : bureau 0, mobile 0.
- Débordement horizontal : non. Éléments de débordement : 0. Cibles tactiles petites : 0. Texte masqué : 0. Éléments GL masqués : 0.
- Clavier : pas de lien d'évitement en premier. Focus non visible : 0. Focus invisible : 0. Focus bloqué : non.
- Survol : 2 cibles sans changement. Changement par couleur seule : 2.
- Mouvement au repos : non. FPS bureau 56, mobile 57.

## Page 404 (`/__shoot-missing-page-*`)
- Captures : `.shots-avocats-d07-jury1/404/` (d-00 à d-07, d-90 à d-92, h-01, h-02, k-01, k-02, m-01 à m-06, r-01, r-02, report.json)
- Planche : `.shots-avocats-d07-jury1/404/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 impact sérieux, règle color-contrast, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
- LCP : bureau 188 ms, mobile 356 ms (élément p). CLS : bureau 0, mobile 0.
- Débordement horizontal : non. Éléments de débordement : 0. Cibles tactiles petites : 1 (« la page d'accueil », 128x20, bureau et mobile). Texte masqué : 0. Éléments GL masqués : 0.
- Clavier : pas de lien d'évitement en premier. Focus non visible : 0. Focus invisible : 0. Focus bloqué : non.
- Survol : 2 cibles sans changement. Changement par couleur seule : 0.
- Mouvement au repos : non. FPS bureau 61, mobile 61.

## Audit (`audit.mjs`, racine `http://127.0.0.1:4512/gabarits/avocats-d07/`)
- Résultat : 0 FAIL, 11 WARN.
- 39 pages explorées. Poids de la page la plus lourde (accueil) : environ 168 Ko.
- WARN (9 phrases répétées) : « Extrait de la FAQ du cabinet. » (16x) ; « Du lundi au vendredi : 08h30 à 17h30 · Mercredi : à bureau fermé » (23x) ; « Isabelle Laloux , assistante +32 81 23 08 13 » (23x) ; « Bail, voisinage et dégâts de gibier » (3x) ; « Une situation familiale difficile est souvent le résultat d’une histoi… » (2x) ; « Le cabinet vous indique l’avocat à l’ouverture de votre demande. » (4x) ; « Au terme d’une information répressive menée par le Parquet du Procureu… » (2x) ; « Obligations professionnelles : créances et contrats » (2x) ; « Que vous soyez maître d’ouvrage, architecte, ingénieur ou entrepreneur » (2x, `/matieres/construction/`).
- WARN (2) : pas de `robots.txt` ; pas de `sitemap`.

## Notes d'outillage
- `planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches sont sorties en 1920 × 5280 px, 19 images chacune.
- Les captures `d-*` et `m-*` ont été prises par `shoot.mjs --crawl --nav`. Le rapport a été lu depuis `report.json` par dossier.
