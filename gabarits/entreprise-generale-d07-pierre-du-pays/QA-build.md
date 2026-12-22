# QA build : entreprise-generale-d07-pierre-du-pays

Build : `scripts/build-site.mjs gabarits/entreprise-generale-d07-pierre-du-pays` exit 0, 13 pages construites, sitemap-index.xml créé. Journal : `.logs/entreprise-generale-d07-pierre-du-pays-build-build.log`.
Serveur : `dist` sur http://127.0.0.1:4512/gabarits/entreprise-generale-d07-pierre-du-pays/ (PID 4078, arrêté en fin de run).
Crawl : 12 pages. Captures : 3 pages (home, realisations, 404).

## Par page

### home (/gabarits/entreprise-generale-d07-pierre-du-pays/)
- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d07-pierre-du-pays-build/home/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d07-pierre-du-pays-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe (sérieuses) : 0
- CLS : desktop 0, mobile 0
- LCP : desktop 312 ms (img.facade__calque), mobile 2008 ms (img.facade__calque, throttled)
- Débordement horizontal : non (desktop et mobile)
- Cibles tactiles petites : 0 ; texte caché réduit : 0
- Clavier : focus visible manquant 0, focus invisible 0, lien d'évitement en premier : non
- Hover sans changement : 2 ; éléments distingués par la couleur seule : 1
- FPS scroll : desktop 60, mobile 50

### gabarits-item (/gabarits/entreprise-generale-d07-pierre-du-pays/realisations/)
- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d07-pierre-du-pays-build/gabarits-item/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d07-pierre-du-pays-build/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe (sérieuses) : 0
- CLS : desktop 0, mobile 0
- LCP : desktop 136 ms (img), mobile 3752 ms (img, throttled)
- Débordement horizontal : non (desktop et mobile)
- Cibles tactiles petites : 0 ; texte caché réduit : 0
- Clavier : focus visible manquant 0, focus invisible 0, lien d'évitement en premier : non
- Hover sans changement : 3 ; éléments distingués par la couleur seule : 2
- FPS scroll : desktop 60, mobile 60

### 404 (/__shoot-missing-page-*, page 404 du gabarit)
- Captures : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d07-pierre-du-pays-build/404/` (d-*, m-*, h-*, k-*, r-*)
- Planche : `/home/user/KYW-test-restaurant/.shots-entreprise-generale-d07-pierre-du-pays-build/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe (sérieuses) : 1 règle, color-contrast x2
- CLS : desktop 0, mobile 0
- LCP : desktop 44 ms (p), mobile 232 ms (p, throttled)
- Débordement horizontal : non (desktop et mobile)
- Cibles tactiles petites : 1 (lien vers l'accueil, 128x20) ; texte caché réduit : 0
- Clavier : focus visible manquant 0, focus invisible 0, lien d'évitement en premier : non
- Hover sans changement : 2 ; éléments distingués par la couleur seule : 0
- FPS scroll : desktop 60, mobile 61

## Audit (`.claude/skills/awwwards/scripts/audit.mjs`)

Résultat : 7 FAIL, 5 WARN. Journal : `.logs/entreprise-generale-d07-pierre-du-pays-build-audit.log`.

FAIL (7) : page /realisations/, lien sans nom accessible vers chacune des 7 fiches :
- /realisations/maison-brique-baie-cintree/
- /realisations/abords-pierre-bleue/
- /realisations/annexe-bois-terrasse/
- /realisations/annexe-brique-foncee/
- /realisations/batiment-en-pierre/
- /realisations/salle-de-bain-sous-toiture/
- /realisations/garage-et-piscine/

WARN (5) :
- /savoir-faire/ : phrase répétée 3x « Voir ce détail chez vous Voir la réalisation »
- /rendez-vous/ : phrase répétée 2x « Bureau : lundi au vendredi, 08:00-19:00 »
- /realisations/abords-pierre-bleue/ : meta description de 39 caractères (cible 50-160)
- site : pas de robots.txt
- site : pas de sitemap (audit ; le build a pourtant créé sitemap-index.xml)

Poids de la page la plus lourde : /realisations/ (~1213 KB ; 5 JS gz, 5 CSS gz, 72 polices, 1128 KB d'images).

Aucune source modifiée.
