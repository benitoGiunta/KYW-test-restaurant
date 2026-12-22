# QA build — entreprise-generale-d10-deux-etats

Build : `scripts/build-site.mjs gabarits/entreprise-generale-d10-deux-etats` : succès (13 pages, sortie `dist/gabarits/entreprise-generale-d10-deux-etats/`). `build_ok` : true.
Journal build : `.logs/entreprise-generale-d10-deux-etats-build-build.log` (aucune ligne « error »).
Serveur local (port 4518) : arrêté après les captures.

Captures : `.shots-entreprise-generale-d10-deux-etats-build/<page>/` (report.json dans chaque dossier).
Planches (2 colonnes non appliquées, voir note) : `.shots-entreprise-generale-d10-deux-etats-build/<page>/planche.png`.

Note planche : `scripts/planche.py` a traité `4` et `480` comme des fichiers (« ignoré ») ; les options `--colonnes` et `--largeur` n'ont pas été prises en compte. Les planches ont été produites en 1920 × 5280, 19 images chacune.

## Page `home` (`/gabarits/entreprise-generale-d10-deux-etats/`)

- Captures : `.shots-entreprise-generale-d10-deux-etats-build/home/` (d-00 à d-07, d-90 à d-92, h-01 à h-07 rest/hover, k-01 à k-04, m-01 à m-06, r-01, r-02)
- Planche : `.shots-entreprise-generale-d10-deux-etats-build/home/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (serious 0 ; contrastNeedsReview 32)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 252 ms (img) ; mobile 1312 ms (img)
- Débordement horizontal : aucun (desktop et mobile)
- Éléments cachés : aucun (hiddenText 0, glHidden vide)
- Petites cibles : aucune
- Clavier : aucun focus invisible, aucun focus sans indicateur visible
- Survol : 1 cible sans changement (h-05, « Entreprise Depasse »)
- Mouvement : aucun mouvement au repos (idleMotion false) ; reduced.moving false
- Chargement : loadMs desktop 243, mobile 3139 ; settledMs desktop 4541, mobile 8265
- FPS défilement : desktop 60, mobile 57 (pire frame 33 ms)

## Page `realisations` (`/gabarits/entreprise-generale-d10-deux-etats/realisations/`)

- Captures : `.shots-entreprise-generale-d10-deux-etats-build/gabarits-item/` (d-00 à d-07, d-90 à d-92, h-01 à h-07 rest/hover, k-01 à k-04, m-01 à m-06, r-01, r-02)
- Planche : `.shots-entreprise-generale-d10-deux-etats-build/gabarits-item/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 0 (serious 0 ; contrastNeedsReview 19)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 236 ms (img) ; mobile 1828 ms (img)
- Débordement horizontal : aucun
- Éléments cachés : aucun
- Petites cibles : aucune
- Clavier : aucun focus invisible, aucun focus sans indicateur visible
- Survol : 3 cibles sans changement (h-01 « Tout », h-05 « Entreprise Depasse », h-06 « Réalisations ») ; autres cibles avec changement
- Mouvement : aucun mouvement au repos ; reduced.moving false
- Chargement : loadMs desktop 220, mobile 2675 ; settledMs desktop 4401, mobile 7241
- FPS défilement : desktop 60, mobile 54 (pire frame 67 ms)

## Page `404` (`/__shoot-missing-page-…`, page « Page introuvable »)

- Captures : `.shots-entreprise-generale-d10-deux-etats-build/404/` (d-00 à d-07, d-90 à d-92, h-01/h-02 rest/hover, k-01/k-02, m-01 à m-06, r-01, r-02)
- Planche : `.shots-entreprise-generale-d10-deux-etats-build/404/planche.png`
- Erreurs console : 0
- Requêtes en échec : 0
- Violations axe : 1 sérieuse (color-contrast, 2 nœuds) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, 4,36:1 (minimum 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 52 ms (p) ; mobile 256 ms (p)
- Débordement horizontal : aucun
- Éléments cachés : aucun
- Petites cibles : 1 (lien « la page d'accueil », 128 × 20 px, desktop et mobile)
- Clavier : parcours « la page d'accueil », « Réalisé par », puis sortie du document ; aucun focus invisible
- Survol : 2 cibles sans changement (h-01 « la page d'accueil », h-02 « Réalisé par »)
- Mouvement : aucun mouvement au repos
- Chargement : loadMs desktop 31, mobile 432 ; settledMs desktop 2384, mobile 2504
- FPS défilement : desktop 60, mobile 60

## Audit (`.claude/skills/awwwards/scripts/audit.mjs`)

Résultat : 0 FAIL, 6 WARN. 12 pages explorées (crawl).

- FAIL : aucun
- WARN (4) : phrases répétées
  - `/gabarits/entreprise-generale-d10-deux-etats/` : « Paire à confirmer par le client. » (3 fois)
  - `/gabarits/entreprise-generale-d10-deux-etats/` : « Voir la fiche Un état comparable chez vous ? » (2 fois)
  - `/gabarits/entreprise-generale-d10-deux-etats/realisations/` : « Paire à confirmer par le client. » (3 fois)
  - `/gabarits/entreprise-generale-d10-deux-etats/realisations/` : « Voir la fiche Un état comparable chez vous ? » (3 fois)
- WARN (2) : site — aucun robots.txt ; aucun sitemap (le sitemap-index.xml est pourtant généré par le build dans `gabarits/entreprise-generale-d10-deux-etats/dist`)
- Page la plus lourde : `/gabarits/entreprise-generale-d10-deux-etats/realisations/`, ~1141 Ko (html 4, JS 6 gz, CSS 4 gz, polices 31, images 1095)

## Fichiers non modifiés

Aucune source modifiée. Fichiers produits : ce rapport, les captures et planches dans `.shots-…-build/`, les journaux dans `.logs/`.
