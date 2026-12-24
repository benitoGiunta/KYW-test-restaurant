# QA final : entreprise-generale-d07-pierre-du-pays

Build : OK (exit 0), 13 pages construites dans `dist/gabarits/entreprise-generale-d07-pierre-du-pays/`. Journal : `.logs/entreprise-generale-d07-pierre-du-pays-final-build.log`.

Serveur : le lancement de `serve.mjs` sur le port 4512 a échoué (EADDRINUSE, le port est déjà occupé par le processus 27297, qui sert ce même dépôt). Les captures et l'audit ont donc été faits contre ce serveur existant, sur le `dist/` que le build vient de réécrire. Aucun processus lancé par cette tâche n'a été arrêté.

Crawl : 12 pages trouvées par l'audit. Le shoot n'a capturé que 3 dossiers : `home`, `gabarits-item` (realisations/) et `404` (URL de sonde `__shoot-missing-page-*`).

## Pages

### home : `/gabarits/entreprise-generale-d07-pierre-du-pays/`
- Captures : `.shots-entreprise-generale-d07-pierre-du-pays-final/home/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `.shots-entreprise-generale-d07-pierre-du-pays-final/home/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 serious, 16 contrastNeedsReview.
- CLS : desktop 0, mobile 0.
- LCP : desktop 116 ms (img.facade__calque), mobile 1712 ms (img.facade__calque).
- Scroll FPS : desktop 60 (pire frame 17 ms), mobile 60 (pire frame 17 ms).
- Débordements horizontaux : aucun (desktop et mobile).
- Éléments cachés (glHidden) : aucun. Cibles tactiles trop petites : aucune.
- Clavier : aucun focus invisible, aucun focus bloqué, skipLinkFirst false (le premier arrêt est "Aller au contenu").
- Mouvement réduit : pas de mouvement, 0 texte caché.
- Hauteur : desktop 2785 px, mobile 3056 px.

### gabarits-item : `/gabarits/entreprise-generale-d07-pierre-du-pays/realisations/`
- Captures : `.shots-entreprise-generale-d07-pierre-du-pays-final/gabarits-item/`
- Planche : `.shots-entreprise-generale-d07-pierre-du-pays-final/gabarits-item/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 0 violation, 0 serious, 4 contrastNeedsReview.
- CLS : desktop 0, mobile 0.
- LCP : desktop 72 ms (img), mobile 1724 ms (img).
- Scroll FPS : desktop 60, mobile 60 (pire frame 17 ms).
- Débordements horizontaux : aucun. Éléments cachés : aucun. Cibles tactiles trop petites : aucune.
- Clavier : aucun focus invisible, aucun focus bloqué, skipLinkFirst false.
- Hauteur : desktop 6950 px, mobile 5071 px.

### 404 : URL de sonde `/__shoot-missing-page-*`
- Captures : `.shots-entreprise-generale-d07-pierre-du-pays-final/404/`
- Planche : `.shots-entreprise-generale-d07-pierre-du-pays-final/404/planche.png`
- Erreurs console : 0. Requêtes en échec : 0.
- Axe : 1 violation serious, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour un seuil de 4,5:1).
- CLS : desktop 0, mobile 0.
- LCP : desktop 40 ms (p), mobile 236 ms (p).
- Scroll FPS : desktop 60, mobile 60.
- Cible trop petite : "la page d'accueil" 128x20 (desktop et mobile).
- Débordements horizontaux : aucun. Éléments cachés : aucun.
- Clavier : arrêts "la page d'accueil", "Réalisé par", puis sortie du document.

## Audit (`scripts/audit.mjs`)
Log : `.logs/entreprise-generale-d07-pierre-du-pays-final-audit.log`
- Résultat : 0 FAIL, 3 WARN.
- WARN : `/rendez-vous/` : phrase répétée 2 fois ("Bureau : lundi au vendredi, 08:00-19:00").
- WARN : site : pas de robots.txt.
- WARN : site : pas de sitemap.
- Poids le plus lourd : `/realisations/`, environ 1194 Ko.

## Non vérifié
- Les 9 pages hors des 3 dossiers ci-dessus (rendez-vous, savoir-faire, realisations/[slug], etc.) n'ont ni captures ni planche dans ce passage.
- Planche : `planche.py` a affiché "ignoré 480" pour `--largeur 480`. Les planches ont été produites en 1920 px de large (19 images chacune), donc l'option de largeur n'a pas été prise en compte.
