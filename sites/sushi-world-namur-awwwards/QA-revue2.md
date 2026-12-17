# QA revue 2 — sushi-world-namur (awwwards)

Faits extraits des report.json et de l'audit (build du jour, serveur local 127.0.0.1:4502). Aucune analyse de design.

## Audit (audit.mjs)

- Résultat : 0 FAIL, 3 WARN
- WARN : « Croquez la vie à plein sushi ! » répété 2x (/sushi-world-namur/awwwards/)
- WARN : pas de robots.txt
- WARN : pas de sitemap
- 4 pages crawlées ; page la plus lourde : /sushi-world-namur/awwwards/ (~521 KB ; JS 61 gz, CSS 6 gz, polices 79, images 371)

## Pages

### home (http://127.0.0.1:4502/sushi-world-namur/awwwards/)

- Captures : `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue2/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue2/home/planche.png`
- Erreurs console : []
- Requêtes en échec : []
- Axe : 0 violation(s), 0 serious, 23 contraste à vérifier
- Desktop : CLS 0, LCP 132 ms (span.tranche), débordement horizontal false, défilement 60 fps, cibles tactiles trop petites [], éléments cachés (glHidden) 0
- Mobile : CLS 0.009, LCP 2020 ms (span.tranche), débordement horizontal false, défilement 60 fps, cibles tactiles trop petites [], éléments cachés (glHidden) 0
- Clavier : focus invisible 0, focus sans contour visible 0, piège false, lien d'évitement en premier false
- Texte caché (mouvement réduit) : 0

### sushi-world-namur-item (http://127.0.0.1:4502/sushi-world-namur/awwwards/carte/)

- Captures : `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue2/sushi-world-namur-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue2/sushi-world-namur-item/planche.png`
- Erreurs console : []
- Requêtes en échec : []
- Axe : 0 violation(s), 0 serious, 5 contraste à vérifier
- Desktop : CLS 0.015, LCP 60 ms (h2#t-nouveaute.display), débordement horizontal false, défilement 60 fps, cibles tactiles trop petites [], éléments cachés (glHidden) 0
- Mobile : CLS 0.002, LCP 920 ms (p.page-tete__sous), débordement horizontal false, défilement 60 fps, cibles tactiles trop petites [], éléments cachés (glHidden) 0
- Clavier : focus invisible 0, focus sans contour visible 0, piège false, lien d'évitement en premier false
- Texte caché (mouvement réduit) : 0

### 404 (http://127.0.0.1:4502/__shoot-missing-page-1797540845560)

- Captures : `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue2/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-sushi-world-namur-awwwards-revue2/404/planche.png`
- Erreurs console : []
- Requêtes en échec : []
- Axe : 1 violation(s), 1 serious, 0 contraste à vérifier
- Desktop : CLS 0, LCP 24 ms (p), débordement horizontal false, défilement 61 fps, cibles tactiles trop petites ["la page d'accueil 128x20"], éléments cachés (glHidden) 0
- Mobile : CLS 0, LCP 204 ms (p), débordement horizontal false, défilement 60 fps, cibles tactiles trop petites ["la page d'accueil 128x20"], éléments cachés (glHidden) 0
- Clavier : focus invisible 0, focus sans contour visible 0, piège false, lien d'évitement en premier false
- Texte caché (mouvement réduit) : 0

## Violations axe détaillées

- 404 : color-contrast, serious, 2 nœuds : `.kyw-footer__note` et `span` (#6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
