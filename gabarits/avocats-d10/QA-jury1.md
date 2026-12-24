# QA jury 1 : gabarits/avocats-d10

Build : `scripts/build-site.mjs gabarits/avocats-d10` : OK (exit 0), 27 pages, sortie `dist/gabarits/avocats-d10/`.
Serveur local : `serve.mjs dist --port 4518` (PID 21793, arrêté après les mesures). Base : `http://127.0.0.1:4518/gabarits/avocats-d10/`.
Journaux : `.logs/avocats-d10-jury1-build.log`, `.logs/avocats-d10-jury1-shoot.log`, `.logs/avocats-d10-jury1-audit.log`, `.logs/planche-avocats-d10-{404,gabarits-item,home}.log`.

Captures : `.shots-avocats-d10-jury1/<dossier>/` (d-*, m-*, h-*, k-*, r-*, report.json).
Note : le dossier `404/` est une page de contrôle du crawler (URL inexistante `__shoot-missing-page-*`), pas une page du gabarit.
Note : `planche.py` a reçu `--colonnes 4 --largeur 480` comme fichiers ; il les a ignorés (« ignoré 4 », « ignoré 480 »). Planches produites en 1920 x 5280, 19 images chacune.

## Pages mesurées (shoot)

### home : `/gabarits/avocats-d10/`
- Captures : `.shots-avocats-d10-jury1/home/` ; planche `.shots-avocats-d10-jury1/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (2 contrastes à vérifier manuellement)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 388 ms (h2#t-construction.titre) ; mobile 1268 ms (blockquote.situation, throttlé)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : 0 texte masqué (reduced motion) ; GL masqué 0
- Petites cibles : 0
- Clavier : 12 arrêts, focus visible partout, pas de piège (`stuck` false), pas de lien d'évitement en premier (`skipLinkFirst` false)
- Survol : 2 cibles sans changement (`+32 81 23 08 13`, « Heger Association »)
- Hauteur : desktop 10240 px ; mobile 9203 px

### gabarits-item : `/gabarits/avocats-d10/matieres/`
- Captures : `.shots-avocats-d10-jury1/gabarits-item/` ; planche `.shots-avocats-d10-jury1/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (2 contrastes à vérifier manuellement)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 136 ms (p.chapo) ; mobile 1016 ms (p.chapo)
- Débordement horizontal : non
- Éléments cachés : 0 ; GL masqué 0
- Petites cibles : 0
- Clavier : 12 arrêts, focus visible partout, pas de piège
- Survol : 3 cibles sans changement
- Hauteur : desktop 1812 px ; mobile 2067 px

### 404 (contrôle du crawler) : `/__shoot-missing-page-*`
- Captures : `.shots-avocats-d10-jury1/404/` ; planche `.shots-avocats-d10-jury1/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
- CLS : 0 ; LCP : desktop 76 ms, mobile 408 ms
- Débordement horizontal : non
- Petites cibles : 1 (« la page d'accueil », 128 x 20)
- Clavier : 3 arrêts, focus visible, pas de piège
- Survol : 2 cibles sans changement

## Audit (audit.mjs)
- Résultat : 0 FAIL, 48 WARN (26 pages explorées, poids le plus lourd `/gabarits/avocats-d10/avocats/` ~153 Ko)
- WARN récurrents :
  - Tirets cadratins ou demi-cadratins dans le texte visible : 6 pages (memos/responsabilite-medicale, assurances, circulation, famille, penal, entreprises)
  - Méta-description trop courte (36 à 47 caractères, cible 50 à 160) : responsabilite-medicale, famille, penal
  - Titre trop long (> 70 caractères) : circulation (73), entreprises (74)
  - Phrase répétée deux fois : responsabilite-medicale, circulation, penal
  - Site : pas de `robots.txt`, pas de `sitemap`
