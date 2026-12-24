# QA jury 3 : entreprise-generale-d06-projet-en-quatre-questions

Build : OK (7 pages, `dist/gabarits/entreprise-generale-d06-projet-en-quatre-questions/`). Serveur local : port 4510, arrêté après les captures.

Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d06-projet-en-quatre-questions-jury3/`
Journaux : `.logs/entreprise-generale-d06-projet-en-quatre-questions-jury3-{build,shoot,audit}.log`

## Page d'accueil (`home/`)

- Captures : `.shots-entreprise-generale-d06-projet-en-quatre-questions-jury3/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d06-projet-en-quatre-questions-jury3/home/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- Violations axe : 0 (serious 0 ; contraste à vérifier : 36).
- CLS : bureau 0 ; mobile 0,001.
- LCP : bureau 368 ms (h2.question__titre) ; mobile 1400 ms (h2.question__titre).
- Débordement horizontal : non (bureau et mobile). Éléments hors champ : 0.
- Éléments cachés : 0 (texte masqué en mouvement réduit : 0).
- Clavier : 12 arrêts de tabulation, focus visible partout, focus invisible 0, piège 0. Lien d'évitement en premier : non.
- Cibles tactiles trop petites : 0.
- Survol : 7 cibles ; 2 changements de couleur seulement (h-06, h-07) ; aucune cible sans réaction.
- FPS défilement : bureau 60 ; mobile 52 (pire image 50 ms).

## Page services (`gabarits-item/`)

- Captures : `.shots-entreprise-generale-d06-projet-en-quatre-questions-jury3/gabarits-item/`
- Planche : `.shots-entreprise-generale-d06-projet-en-quatre-questions-jury3/gabarits-item/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- Violations axe : 0 (serious 0 ; contraste à vérifier : 61).
- CLS : bureau 0 ; mobile 0.
- LCP : bureau 88 ms (img) ; mobile 2224 ms (img).
- Débordement horizontal : non. Éléments hors champ : 0. Éléments cachés : 0.
- Clavier : 12 arrêts, focus visible partout, focus invisible 0, piège 0.
- Cibles tactiles trop petites : 0.
- Survol : 7 cibles ; 2 changements de couleur seulement (h-01, h-03).
- FPS défilement : bureau 60 ; mobile 60 (pire image 17 ms).

## Page 404 (`404/`)

- Captures : `.shots-entreprise-generale-d06-projet-en-quatre-questions-jury3/404/`
- Planche : `.shots-entreprise-generale-d06-projet-en-quatre-questions-jury3/404/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- Violations axe : 1 (color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, minimum 4,5:1).
- CLS : bureau 0 ; mobile 0.
- LCP : bureau 48 ms (p) ; mobile 220 ms (p).
- Débordement horizontal : non. Éléments hors champ : 0. Éléments cachés : 0.
- Clavier : 3 arrêts (lien d'accueil, « Réalisé par », sortie du document), focus visible partout.
- Cibles tactiles trop petites : 1 (« la page d'accueil », 128 x 20).
- Survol : 2 cibles, aucun changement.

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 2 WARN.
- Page la plus lourde du crawl : `/gabarits/entreprise-generale-d06-projet-en-quatre-questions/realisations/`, environ 2134 Ko (HTML 5, JS 6 gz, CSS 7 gz, polices 119, images 1997).
- Pages crawlées : 6.
- Note : la captures de la page 404 et la violation de contraste sont liées au pied de page KYW (`kyw-footer`), commun à toutes les pages.

## Remarques d'outillage

- `scripts/planche.py` a affiché « ignoré » pour `--colonnes 4` et `--largeur 480` (arguments non reconnus) ; les planches ont été produites avec les paramètres par défaut.
- La capture `shoot.mjs` a dépassé le délai de 120 s de l'outil ; elle a été relancée en arrière-plan jusqu'à la fin, sans relance concurrente.
