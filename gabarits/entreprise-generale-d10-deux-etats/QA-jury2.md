# QA jury 2 : entreprise-generale-d10-deux-etats

Build : `scripts/q.sh entreprise-generale-d10-deux-etats-jury2-build node scripts/build-site.mjs gabarits/entreprise-generale-d10-deux-etats` : exit 0, 13 pages construites, `dist/gabarits/entreprise-generale-d10-deux-etats/`.
Serveur local : port 4518, arrêté après les mesures.

Audit (`audit.mjs`, 12 pages crawlées) : 0 FAIL, 4 WARN.
- WARN `/gabarits/entreprise-generale-d10-deux-etats/` : phrase répétée 2x « Voir la fiche Un état comparable chez vous ? »
- WARN `/gabarits/entreprise-generale-d10-deux-etats/realisations/` : phrase répétée 3x « Voir la fiche Un état comparable chez vous ? »
- WARN site : pas de robots.txt
- WARN site : pas de sitemap
- Page la plus lourde : `/gabarits/entreprise-generale-d10-deux-etats/services/`, ~1160 KB (images 1114 KB).

Shoot (`shoot.mjs --crawl --nav`) : 3 pages capturées sur 12 crawlées. Sortie : `.shots-entreprise-generale-d10-deux-etats-jury2/`.

## Page 1 : accueil (`/gabarits/entreprise-generale-d10-deux-etats/`)
- Captures : `.shots-entreprise-generale-d10-deux-etats-jury2/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d10-deux-etats-jury2/home/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Bureau : LCP 440 ms (img), CLS 0,001, débordement horizontal non, éléments cachés 0, petites cibles 0.
- Mobile (ralenti) : LCP 1848 ms (img), CLS 0, débordement horizontal non, petites cibles 0, FPS défilement 45 (pire image 67 ms).
- Axe : 0 violation. 34 contrastes à vérifier (needs review).
- Clavier : pas bloqué, focus visible partout, pas de lien d'évitement en premier.
- Survol : 0 cible sans changement.

## Page 2 : réalisations (`/gabarits/entreprise-generale-d10-deux-etats/realisations/`)
- Captures : `.shots-entreprise-generale-d10-deux-etats-jury2/gabarits-item/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d10-deux-etats-jury2/gabarits-item/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Bureau : LCP 228 ms (img), CLS 0, débordement non, éléments cachés 0, petites cibles 0.
- Mobile (ralenti) : LCP 2860 ms (img), CLS 0, débordement non, petites cibles 0, FPS défilement 54 (pire image 50 ms).
- Axe : 0 violation. 20 contrastes à vérifier (needs review).
- Clavier : pas bloqué, focus visible partout.
- Survol : 1 cible sans changement (« Tout »). Autres cibles réagissent.

## Page 3 : 404 (`/__shoot-missing-page-…`, page introuvable)
- Captures : `.shots-entreprise-generale-d10-deux-etats-jury2/404/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d10-deux-etats-jury2/404/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Bureau : LCP 56 ms (p), CLS 0, débordement non.
- Mobile (ralenti) : LCP 292 ms (p), CLS 0, débordement non, FPS défilement 61.
- Axe : 1 violation sérieuse `color-contrast` (2 nœuds) : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
- Petites cibles : 1 (« la page d'accueil », 128x20).
- Clavier : 2 arrêts seulement, puis sortie de la page ; pas de lien d'évitement.
- Survol : 0 changement sur les 2 cibles testées.

## Notes de méthode
- `planche.py` : les options `--colonnes 4 --largeur 480` ont été lues comme fichiers (« ignoré 4 », « ignoré 480 ») ; les trois planches ont été produites (19 images, 1920x5280) sans ces réglages.
- Les FPS bureau sont mesurés en logiciel headless (plancher, pas une mesure matérielle).
