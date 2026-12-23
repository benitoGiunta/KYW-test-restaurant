# QA jury 1 — gabarit avocats-d15

Sources : `gabarits/avocats-d15/` (aucune source modifiée). Build : `scripts/build-site.mjs`, exit 0, 18 pages construites, sortie `dist/gabarits/avocats-d15/`. Serveur local `http://127.0.0.1:4528/gabarits/avocats-d15/` (arrêté après les captures).

Journaux : `.logs/avocats-d15-jury1-build.log`, `.logs/avocats-d15-jury1-shoot.log`, `.logs/avocats-d15-jury1-audit.log`, `.logs/planche-avocats-d15*.log`.

Crawl : 17 pages. Poids le plus lourd : `/gabarits/avocats-d15/` (~179 KB ; HTML 14, JS 5 gz, CSS 5 gz, polices 92, images 63).

## Pages captées

### Accueil — `/gabarits/avocats-d15/`
- Captures : `.shots-avocats-d15-jury1/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-avocats-d15-jury1/home/planche.png`
- Titre : « HEGER Association d'avocats | Avocats à Namur » ; H1 : « HEGER Association d'avocats »
- Erreurs console : 0 ; requêtes en échec : 0
- Desktop : LCP 232 ms ; CLS 0 ; débordement horizontal : non ; éléments hors écran : 0 ; cibles tactiles petites : 0
- Mobile (throttled) : LCP 2116 ms ; CLS 0,018 ; débordement horizontal : non ; cibles tactiles petites : 8 liens « A » de 161×21 px
- Axe : 0 violation ; 0 serious
- Clavier : 12 arrêts de focus, lien d'évitement en premier : non (le premier arrêt est « Aller au contenu ») ; focus visible manquant : 0 ; focus invisible : 0 ; focus bloqué : non
- Hover : 6 cibles ; réaction « pixels » sur 1, « couleur » sur 1, « aucune » sur les autres (selon le rapport)
- Mouvement réduit : 0 texte caché ; animation active : non

### Page gabarit — `/gabarits/avocats-d15/questions/`
- Captures : `.shots-avocats-d15-jury1/gabarits-item/` (d-*, m-*, h-01…h-06, k-01…k-04, r-*, report.json)
- Planche : `.shots-avocats-d15-jury1/gabarits-item/planche.png`
- Titre : « Questions | HEGER Association d'avocats » ; H1 : « Vos questions »
- Erreurs console : 0 ; requêtes en échec : 0
- Desktop : LCP 276 ms ; CLS 0 ; débordement horizontal : non ; éléments hors écran : 0 ; cibles tactiles petites : 0
- Mobile (throttled) : LCP 1052 ms ; CLS 0 ; débordement horizontal : non ; cibles tactiles petites : 8 liens « A » de 161×21 px
- Axe : 0 violation ; 0 serious ; 5 contrastes à vérifier manuellement (contrastNeedsReview)
- Clavier : 12 arrêts de focus ; focus visible manquant : 0 ; focus invisible : 0 ; focus bloqué : non
- Mouvement réduit : 0 texte caché ; animation active : non

### Page 404 — `/__shoot-missing-page-1797996537599` (page 404 servie)
- Captures : `.shots-avocats-d15-jury1/404/` (d-*, m-*, h-01/02, k-01/02, r-*, report.json)
- Planche : `.shots-avocats-d15-jury1/404/planche.png`
- Titre : « Page introuvable · KYW » ; H1 : « Page introuvable »
- Erreurs console : 0 ; requêtes en échec : 0
- Desktop : LCP 200 ms ; CLS 0 ; débordement : non ; cibles tactiles petites : 1 (« la page d'accueil » 128×20)
- Mobile : LCP 268 ms ; CLS 0 ; débordement : non ; cibles tactiles petites : 1 (même lien)
- Axe : 1 violation **serious** — `color-contrast`, 2 nœuds : `.kyw-footer__note` et un `span` (#6b787d sur #fbfaf8, 4,36:1 ; seuil 4,5:1)
- Clavier : 2 arrêts de focus (« la page d'accueil », « Réalisé par ») puis sortie de la page ; focus visible manquant : 0 ; bloqué : non

## Audit (`audit.mjs`)
- Bilan : **0 FAIL, 41 WARN**
- 39 WARN « phrase répétée » (2 à 4 occurrences) sur 10 pages : `avocats/` (2), `matieres/circulation/` (4), `matieres/dommage-corporel/` (3), `matieres/responsabilite-medicale/` (3), `matieres/assurances/` (5), `matieres/construction/` (4), `matieres/bail-voisinage/` (5), `matieres/famille/` (5), `matieres/penal/` (5), `matieres/entreprises/` (3)
- 2 WARN au niveau du site : « no robots.txt », « no sitemap ». Ces fichiers existent pourtant dans `dist/gabarits/avocats-d15/` (`robots.txt`, `sitemap-index.xml`, `sitemap-0.xml`) ; l'audit les cherche probablement à la racine du serveur, ce qui n'est pas le cas ici (chemin de test `/gabarits/avocats-d15/`).

## Remarques de méthode
- Les FPS desktop sont mesurés sur rendu logiciel headless (plancher, pas une mesure matérielle). Les chiffres mobiles retenus sont ceux du profil throttled.
- `gabarits/avocats-d15/dist/` (sitemap de l'Astro) a été créé par le build ; aucun fichier source n'a été modifié.
- `scripts/planche.py` ne reconnaît pas les options `--colonnes` et `--largeur` : elles ont été lues comme des fichiers (« ignoré 4 », « ignoré 480 » dans les journaux). Les planches ont été produites quand même, 19 images chacune, 1920×5280 px.
