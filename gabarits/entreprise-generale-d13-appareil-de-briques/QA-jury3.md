# QA jury 3 — entreprise-generale-d13-appareil-de-briques

Build : `scripts/build-site.mjs` OK (13 pages, sitemap créé). Serveur : `dist` sur http://127.0.0.1:4524 (PID 7412, arrêté).
Dossier des captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d13-appareil-de-briques-jury3/`

## Page 1 — accueil (`/gabarits/entreprise-generale-d13-appareil-de-briques/`)

- Captures : `.shots-entreprise-generale-d13-appareil-de-briques-jury3/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d13-appareil-de-briques-jury3/home/planche.png`
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation (0 serious), 53 contrastes à vérifier manuellement.
- CLS : desktop 0, mobile 0.
- LCP : desktop 248 ms (img), mobile 1636 ms (img, throttled).
- Scroll FPS : desktop 60 (worst 17 ms), mobile 43 (worst 83 ms).
- Débordement horizontal : non (desktop et mobile).
- Éléments cachés : glHidden 0, texte caché 0.
- Cibles tactiles trop petites : 0 desktop, 0 mobile.
- Clavier : 12 arrêts, 0 focus invisible, 0 focus absent, pas de blocage, pas de lien d'évitement en premier.
- Hover : 8 cibles, 0 sans changement.
- Mouvement réduit : pas de mouvement persistant.

## Page 2 — réalisations (`/gabarits/entreprise-generale-d13-appareil-de-briques/realisations/`)

- Captures : `.shots-entreprise-generale-d13-appareil-de-briques-jury3/gabarits-item/`
- Planche : `.shots-entreprise-generale-d13-appareil-de-briques-jury3/gabarits-item/planche.png`
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 0 violation (0 serious), 27 contrastes à vérifier manuellement.
- CLS : desktop 0, mobile 0.
- LCP : desktop 204 ms (img), mobile 1612 ms (img, throttled).
- Scroll FPS : desktop 60 (worst 17 ms), mobile 44 (worst 67 ms).
- Débordement horizontal : non.
- Éléments cachés : 0. Cibles tactiles trop petites : 0.
- Clavier : 12 arrêts, 0 focus invisible ou absent, pas de blocage.
- Hover : 7 cibles, 1 sans changement (button « Tout »).
- Mouvement réduit : pas de mouvement persistant.

## Page 3 — 404 (`/__shoot-missing-page-…`, page d'erreur servie)

- Captures : `.shots-entreprise-generale-d13-appareil-de-briques-jury3/404/`
- Planche : `.shots-entreprise-generale-d13-appareil-de-briques-jury3/404/planche.png`
- Console : 0 erreur. Requêtes en échec : 0.
- Axe : 1 violation serious, `color-contrast` sur `.kyw-footer__note` et un `span` : #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1).
- CLS : desktop 0, mobile 0.
- LCP : desktop 68 ms (p), mobile 252 ms.
- Scroll FPS : mobile 60 (worst 17 ms). Desktop : non extrait.
- Débordement horizontal : non.
- Cibles tactiles trop petites : 1 (« la page d'accueil », 128x20) desktop et mobile.
- Clavier : 3 arrêts, 0 focus invisible ou absent.
- Hover : 2 cibles, 2 sans changement.

## Audit (`audit.mjs`, 12 pages crawlées)

- Résultat : 0 FAIL, 11 WARN.
- WARN site : pas de `robots.txt`, pas de `sitemap`.
- WARN `/matieres/` : phrase « Maçonnerie en blocs, brique et pierre. » répétée 4 fois.
- WARN (saut de niveau de titre h1 vers h3) : `/entreprise/`, et 6 pages `/realisations/<slug>/` (maison-brique-baie-cintree, abords-pierre-bleue, annexe-bois-terrasse, annexe-brique-foncee, salle-de-bain-sous-toiture, garage-et-piscine, batiment-en-pierre).
- Poids le plus élevé : `/realisations/` à environ 2635 Ko.

## Notes de méthode

- Le script `planche.py` a traité `--colonnes 4 --largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 »). Les trois planches ont été produites malgré tout : 1920 x 5280 px, 19 images chacune.
- La capture `shoot.mjs` a traité trois dossiers (`home`, `gabarits-item`, `404`) ; le crawl a visité 12 pages pour l'audit.
- Le proxy a signalé une connexion échouée vers accounts.google.com pendant le shoot ; sans effet constaté sur les mesures.
