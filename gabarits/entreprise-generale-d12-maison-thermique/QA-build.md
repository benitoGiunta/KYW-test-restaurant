# QA build — entreprise-generale-d12-maison-thermique

Build : `scripts/q.sh entreprise-generale-d12-maison-thermique-build-build` exit 0, 6 pages (404, devis, index, postes, realisations, tva-et-demarches). Serveur local `dist` port 4522, arrêté après contrôle.
Shoot : 3 pages capturées (crawl 5 pages). Audit : 0 FAIL, 3 WARN.

Dossiers : `.shots-entreprise-generale-d12-maison-thermique-build/<page>/` (report.json, captures d-*/m-*/h-*/k-*/r-*).
Journaux : `.logs/entreprise-generale-d12-maison-thermique-build-{build,shoot,audit}.log`.

## Page `home` (/gabarits/entreprise-generale-d12-maison-thermique/)
- Captures : `.shots-entreprise-generale-d12-maison-thermique-build/home/`
- Planche : `.shots-entreprise-generale-d12-maison-thermique-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation, 0 serious, 27 contrastNeedsReview
- CLS : desktop 0 ; mobile 0
- LCP : desktop 120 ms (h1#outil-titre) ; mobile 1052 ms (p.lead)
- Débordement horizontal : aucun (desktop et mobile)
- Éléments cachés : glHidden vide ; smallTargets vide
- Clavier : 10 arrêts ; 0 focus non visible ; 3 focus invisibles ; stuck = true
- FPS scroll desktop 60 (pire frame 17 ms) ; mobile 60 (pire frame 33 ms)

## Page `gabarits-item` (/gabarits/entreprise-generale-d12-maison-thermique/postes/)
- Captures : `.shots-entreprise-generale-d12-maison-thermique-build/gabarits-item/`
- Planche : `.shots-entreprise-generale-d12-maison-thermique-build/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation, 0 serious, 6 contrastNeedsReview
- CLS : desktop 0 ; mobile 0
- LCP : desktop 80 ms (h1.titre) ; mobile 1004 ms (p.lead)
- Débordement horizontal : aucun
- Éléments cachés : glHidden vide ; smallTargets vide
- Clavier : 10 arrêts ; 0 focus non visible ; 0 focus invisible ; stuck = true
- FPS scroll desktop 60 (pire frame 17 ms) ; mobile 60 (pire frame 17 ms)

## Page `404` (/__shoot-missing-page-*, rendu de la 404)
- Captures : `.shots-entreprise-generale-d12-maison-thermique-build/404/`
- Planche : `.shots-entreprise-generale-d12-maison-thermique-build/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious (color-contrast, 2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 152 ms (p) ; mobile 224 ms (p)
- Débordement horizontal : aucun
- Éléments cachés : smallTargets « la page d'accueil » 128x20 (desktop et mobile)
- Clavier : 3 arrêts ; 0 focus non visible ; 0 focus invisible ; stuck = false

## Audit (`audit.mjs`, 5 pages crawlées)
- Résultat : 0 FAIL, 3 WARN
- WARN : `/realisations/` phrase répétée 2 fois « Postes visibles : murs et bardage. »
- WARN : site sans robots.txt
- WARN : site sans sitemap
- Page la plus lourde : `/` ~365 KB ; html 5, JS 10 (gz), CSS 6 (gz), polices 44, images 300

## Remarques d'exécution
- `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré ») ; les planches ont été produites en 1920 px de large, 19 images chacune.
- Les 3 captures sont des pages du crawl effectivement tournées par `shoot.mjs` ; les 2 autres pages du crawl n'ont pas de dossier de captures.
