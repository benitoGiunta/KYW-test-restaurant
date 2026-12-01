# ETAT · pho-bo legacy · phase 1 (construction-1)

## Fait
Audit (AUDIT.md), approche, deal/draw (Halftone, Split Studio, seed b6a70a), scaffold, stamp, comp (c1), DESIGN.md, contenu (`src/data/site.ts`, `carte.json`, 40 articles), pages `/`, `/carte/`, `404`, composants, photos WebP dans `public/photos/`, build OK (`dist/pho-bo/legacy/`), sloplint rendu : 0 FAIL réel (le FAIL 34 est un faux positif).

## Reste (phase 2 et 3)
Nav mobile et état « jour courant » des horaires ; reveal unique ; états :active/:hover complets ; QA navigateur 375/768/1440, planche contact ; mesure de la trame ; les trois questions de reproduction du comp ; revue Sweep ; RAPPORT.md ; entrée `dist/index` (`pnpm index`) ; sloplint REFLEX restants (49b à 320 px résolus par nowrap, 59, 78 à revoir en capture).

## Décisions et hypothèses
- Routes : accueil et carte ; les huit catégories d'origine deviennent des ancres de la carte. CGV et confidentialité (pages Order & Eat) non reproduites (`dropped`).
- Données : tout vient de `donnees.json` ; aucun avis, aucune note, aucun réseau social, aucun e-mail (personnel, non repris). Aucun placeholder, aucun slot `.fill`.
- Corrections de copie (gate 54, fautes) : « boeuf » en « bœuf », « legumes » en « légumes », « vegi » en « végé », « menth » en « menthe », « poussde » en « pousses de », « Pâte de riz » en « Pâtes de riz », « Maison » titre « Spécialités maison » (original « Nos spécialistés maison »), « L’eau » en « Eau ». Phrase du phở : « Bœuf charale numéro 1 de France » retirée (faute et affirmation non vérifiable), description réduite à la composition donnée par le dossier. À vérifier avec le client : « cocasseries », « perils » (R5), « charale ».
- Émoji feuille de la carte d'origine remplacé par un tag texte « Végétarien » (Floor 11).
- Nav : barre de mât au lieu du « search-led » tiré (swap dit au DESIGN).
- Photo d'emporter (600 px, floue, réelle) : en petit dans la bande, pas en plein cadre. Pas de photo de salle ni de façade : aucune inventée.
- Baseline « Vietnamese Streetfood & Drinks » gardée au pied.
- Catégorie boissons sans photo (Coca-Cola, marque tierce, écartée par le dossier) ; l'intitulé d'origine « bières japonaises » ne correspond pas aux deux eaux : conservé « Boissons ».
- Serveur de test : PID noté dans /tmp/claude-0/phobo-legacy-serve.pid, arrêté en fin de phase.

## Pièges
`sloplint src` ne rend pas sans `--url` ; servir `dist/` (serve.mjs --port) puis passer `--url http://127.0.0.1:<port>/pho-bo/legacy/`. Supprimer `.hallmark/` dans `dist/` avant commit.
