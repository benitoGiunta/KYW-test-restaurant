# QA build : brasserie-francois / legacy

Passe build, phase test. Faits seulement, pas d'analyse de design.

## Build

- `scripts/q.sh ... build-site.mjs sites/brasserie-francois-legacy` : exit 0, 7 pages construites, `dist/brasserie-francois/legacy/`.
- Journal : `.logs/brasserie-francois-legacy-build-build.log`.

## Serveur

- `serve.mjs dist --port 4503` lancé (PID 20097), HTTP 200 vérifié. Arrêté (`kill`) après l'audit.

## Captures

Statut : incomplètes. Le shoot (`shoot.mjs --crawl --nav`) a été bloqué après la page `brasserie-francois-item` (`/salle-de-receptions/`), sans nouvelle sortie depuis plusieurs minutes. Le processus n'a pas pu être arrêté (refus de la commande `pkill`). Il tourne peut-être encore : `.logs/brasserie-francois-legacy-build-shoot.log`.

| Page | Dossier captures | Planche | Rapport |
|---|---|---|---|
| home (`/brasserie-francois/legacy/`) | `.shots-brasserie-francois-legacy-build/home/` | `.shots-brasserie-francois-legacy-build/home/planche.png` (19 images) | `report.json` présent |
| brasserie-francois-item (`/salle-de-receptions/`) | `.shots-brasserie-francois-legacy-build/brasserie-francois-item/` (pas de `m-*.png`, pas de `report.json`) | `.shots-brasserie-francois-legacy-build/brasserie-francois-item/planche.png` (13 images) | absent |
| 404 | `.shots-brasserie-francois-legacy-build/404/` vide | non faite | absent |

Erreur du shoot pour la page 404 et la page d'accueil : `ERR_CONNECTION_REFUSED` (le premier essai a eu lieu avant le démarrage du serveur). Un second essai est à relancer, la page d'accueil étant ensuite capturée.

Note planche : `scripts/planche.py` n'a pas reconnu `--colonnes` et `--largeur` (traités comme fichiers, « ignoré »). Les planches ont été produites avec les options par défaut.

## Chiffres de `home/report.json`

- Erreurs console : 0. Requêtes en échec : 0.
- Axe (a11y) : 0 violation, 0 serious, 41 `contrastNeedsReview` (à vérifier, non confirmés).
- LCP bureau : 392 ms (élément `img`). LCP mobile : 908 ms (élément `h1#h-hero`).
- CLS bureau : 0,122. CLS mobile : 0,14.
- Chargement (load) : bureau 694 ms, mobile 1631 ms (mobile throttled : vrai).
- FPS au scroll : bureau 61 fps (pire trame 17 ms), mobile 61 fps (pire trame 17 ms). Bureau : rendu logiciel headless, valeur plancher.
- Débordement horizontal : non (bureau et mobile).
- Cibles trop petites : 4 (bureau et mobile) : `+32 81 22 11 23` (92×22), `Toute la carte` (94×19), `Le brunch en détail` (132×19), `Réceptions et réunions` (160×19).
- Éléments hors champ (offenders) : 0 bureau, 0 mobile.
- Clavier : 0 focus invisible, 0 focus non visible, lien d'évitement en premier : non, bloqué : non, 12 arrêts de tabulation.
- Titre : « Brasserie François, brasserie parisienne à Namur ». H1 : « BRASSERIE FRANÇOIS ». WebGL : inactif.
- Survol : 5 éléments testés. Mouvement réduit : pas de texte caché, pas d'animation.

## Audit (`audit.mjs`, 6 pages crawlées)

- Résultat : 0 FAIL, 46 WARN.
- Les WARN portent sur les polices : fichiers `.ttf`/`.otf` livrés (non woff2) sur `brunchs`, `contact`, `reserver`, et des polices de 375 KB (variables, sous-ensemble) sur `la-carte`, `brunchs`, `contact`, `reserver`.
- Page la plus lourde : `/brasserie-francois/legacy/`, environ 639 KB (HTML 5, JS 1 gz, CSS 6 gz, polices 375, images 252).

Journal : `.logs/brasserie-francois-legacy-build-audit.log`.
