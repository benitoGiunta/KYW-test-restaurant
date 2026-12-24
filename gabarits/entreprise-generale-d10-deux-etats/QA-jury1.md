# QA jury 1 : gabarits/entreprise-generale-d10-deux-etats

Build : `scripts/q.sh entreprise-generale-d10-deux-etats-jury1-build` exit 0 (13 pages, journal `.logs/entreprise-generale-d10-deux-etats-jury1-build.log`). `build_ok` : true.
Serveur local : `dist` sur port 4518, PID 6277, arrêté après les captures.
Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d10-deux-etats-jury1/` (crawl de 12 pages, 3 dossiers de captures écrits).

## Accueil (`/gabarits/entreprise-generale-d10-deux-etats/`)

- Dossier : `.shots-entreprise-generale-d10-deux-etats-jury1/home/` (report.json, d-*.png, m-*.png, h-*.png, k-*.png, r-*.png)
- Planche : `.shots-entreprise-generale-d10-deux-etats-jury1/home/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 sérieuse ; 32 contrastes à revoir (contrastNeedsReview).
- CLS : desktop 0, mobile 0.
- LCP : desktop 360 ms, mobile 1300 ms (throttled).
- Débordement horizontal : non (desktop et mobile).
- Éléments cachés : 0 hors écran. Cibles tactiles petites : 0. Éléments WebGL cachés : 0.
- Clavier : 12 arrêts de tabulation ; focus visible absent : 0 ; focus invisible : 0 ; piège : non ; lien d'évitement en premier : non.
- Survol : 0 changement sur 1 cible (summary), les autres cibles changent (couleur, bordure, soulignement, background-size).
- Hauteur de page : desktop 8174 px, mobile 6279 px.

## Réalisations (`/gabarits/entreprise-generale-d10-deux-etats/realisations/`)

- Dossier : `.shots-entreprise-generale-d10-deux-etats-jury1/gabarits-item/` (report.json, d-*.png, m-*.png, h-*.png, k-*.png, r-*.png)
- Planche : `.shots-entreprise-generale-d10-deux-etats-jury1/gabarits-item/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 sérieuse ; 19 contrastes à revoir.
- CLS : desktop 0, mobile 0.
- LCP : desktop 152 ms, mobile 1812 ms (throttled).
- Débordement horizontal : non (desktop et mobile).
- Éléments cachés : 0 hors écran. Cibles tactiles petites : 0. Éléments WebGL cachés : 0.
- Clavier : 12 arrêts de tabulation ; focus visible absent : 0 ; focus invisible : 0 ; piège : non.
- Survol : 3 cibles sans changement (summary), dont le bouton « Tout ».
- Hauteur de page : desktop 6943 px, mobile 5724 px.

## Page 404 (`/__shoot-missing-page-*`)

- Dossier : `.shots-entreprise-generale-d10-deux-etats-jury1/404/` (report.json, d-*.png, m-*.png, h-*.png, k-*.png, r-*.png)
- Planche : `.shots-entreprise-generale-d10-deux-etats-jury1/404/planche.png` (1920 x 5280, 19 images)
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1).
- CLS : desktop 0, mobile 0.
- LCP : desktop 40 ms, mobile 648 ms.
- Débordement horizontal : non.
- Cibles tactiles petites : 1 (desktop et mobile).
- Clavier : 2 arrêts (« la page d'accueil », « Réalisé par ») puis le focus quitte la page ; focus invisible : 0.
- Survol : 0 changement sur les 2 cibles.

## Audit (`scripts/q.sh entreprise-generale-d10-deux-etats-jury1-audit`, exit 0)

- Résultat : 0 FAIL, 6 WARN. Journal : `.logs/entreprise-generale-d10-deux-etats-jury1-audit.log`.
- WARN répétition de phrases :
  - `/gabarits/entreprise-generale-d10-deux-etats/` : « Paire à confirmer par le client. » x3 ; « Voir la fiche Un état comparable chez vous ? » x2.
  - `/gabarits/entreprise-generale-d10-deux-etats/realisations/` : « Paire à confirmer par le client. » x3 ; « Voir la fiche Un état comparable chez vous ? » x3.
- WARN site : pas de robots.txt ; pas de sitemap.
- Pages crawlées : 12. Page la plus lourde : `/realisations/`, environ 1141 KB.

## Notes sur l'outillage

- `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites avec le schéma par défaut (1920 px de large).
- `shoot.mjs` a annoncé « 3 pages shot » alors que le crawl a trouvé 12 pages ; les captures ne couvrent que 3 dossiers (accueil, réalisations, 404).
- Aucune source modifiée.
