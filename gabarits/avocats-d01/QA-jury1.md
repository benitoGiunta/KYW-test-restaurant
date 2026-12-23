# QA jury 1 — gabarits/avocats-d01

Build : `scripts/build-site.mjs gabarits/avocats-d01` OK, 66 pages (sortie `dist/gabarits/avocats-d01/`).
Captures : `.shots-avocats-d01-jury1/` (serveur local port 4500, arrêté). Audit : 40 pages crawlées, 0 FAIL, 103 WARN.

## home
- URL : http://127.0.0.1:4500/gabarits/avocats-d01/
- Captures : `/home/user/KYW-test-restaurant/.shots-avocats-d01-jury1/home/` (d-*, m-*, h-*, k-*, r-*) ; planche : `/home/user/KYW-test-restaurant/.shots-avocats-d01-jury1/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 serious (aucune)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 444 ms (h1) ; mobile 1376 ms
- Débordements : False ; cibles tactiles petites : 0
- Texte caché (réduction) : 0 ; mouvement réduit : False
- Clavier : focus visible manquant 0, focus invisible 0, lien d'évitement en premier : False
- Survol sans changement : 1 ; contraste hors couleur : 0
- FPS : desktop 49, mobile 54

## gabarits-item
- URL : http://127.0.0.1:4500/gabarits/avocats-d01/matieres/
- Captures : `/home/user/KYW-test-restaurant/.shots-avocats-d01-jury1/gabarits-item/` (d-*, m-*, h-*, k-*, r-*) ; planche : `/home/user/KYW-test-restaurant/.shots-avocats-d01-jury1/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 0 serious (aucune)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 164 ms (h1) ; mobile 1016 ms
- Débordements : False ; cibles tactiles petites : 0
- Texte caché (réduction) : 0 ; mouvement réduit : False
- Clavier : focus visible manquant 0, focus invisible 0, lien d'évitement en premier : False
- Survol sans changement : 2 ; contraste hors couleur : 1
- FPS : desktop 60, mobile 57

## 404
- URL : http://127.0.0.1:4500/__shoot-missing-page-1797996073738
- Captures : `/home/user/KYW-test-restaurant/.shots-avocats-d01-jury1/404/` (d-*, m-*, h-*, k-*, r-*) ; planche : `/home/user/KYW-test-restaurant/.shots-avocats-d01-jury1/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1 serious (color-contrast x2)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 168 ms (p) ; mobile 280 ms
- Débordements : False ; cibles tactiles petites : 1
- Texte caché (réduction) : 0 ; mouvement réduit : False
- Clavier : focus visible manquant 0, focus invisible 0, lien d'évitement en premier : False
- Survol sans changement : 2 ; contraste hors couleur : 0
- FPS : desktop 61, mobile 60

## Notes
- La planche a été générée avec `--colonnes 4 --largeur 480` ; `scripts/planche.py` ne lit pas ces options et les traite comme des fichiers (« ignoré ») : la planche est en 1920 px de large, 19 images.
- Audit, WARN récurrents : titres de page de plus de 70 caractères (memos, ex. 149 caractères sur `co-dans-le-cadre-d-une-construction-...`) ; absence de robots.txt et de sitemap.
- Contraste : `404` a 2 nœuds `color-contrast` sur `.kyw-footer__note` (#6b787d sur #fbfaf8, 4,36:1) ; `home` a 82 contrastes à vérifier (needs review) et 0 violation.
