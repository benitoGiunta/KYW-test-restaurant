# QA revue 2 : bienvenue-chez-vous-raw-skills

Faits extraits des `report.json` (captures et audit du 30/12/2026). Serveur local : `dist/` sur le port 4504, URL `/bienvenue-chez-vous/raw-skills/`.

Crawl : 4 pages trouvées. Captures faites pour 3 pages (voir ci-dessous) ; le journal shoot indique « 3 pages shot ».

## Pages

### Accueil : `/bienvenue-chez-vous/raw-skills/`

- Captures : `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-revue2/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-revue2/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0 ; violations axe : 0
- Bureau : LCP 84 ms (img), CLS 0, hauteur 4442 px, débordement horizontal non, éléments cachés (`glHidden`) : aucun, cibles tactiles petites : aucune
- Mobile (throttled) : LCP 928 ms (img), CLS 0, hauteur 5336 px, débordement horizontal non
- Clavier : 12 arrêts de focus, focus invisible : aucun, focus bloqué : non
- Survol : 2 cibles testées, sans changement sur aucune des deux listées dans `hover` (les autres cibles réagissent par déplacement)

### Carte : `/bienvenue-chez-vous/raw-skills/carte/`

- Captures : `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-revue2/bienvenue-chez-vous-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-revue2/bienvenue-chez-vous-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0 ; violations axe : 0
- Bureau : LCP 60 ms (img), CLS 0, hauteur 4882 px, débordement horizontal non, éléments cachés : aucun, cibles tactiles petites : aucune
- Mobile (throttled) : LCP 992 ms (img), CLS 0, hauteur 7801 px, débordement horizontal non
- Clavier : 12 arrêts de focus, focus invisible : aucun, focus bloqué : non
- Poids (audit) : page la plus lourde, environ 507 Ko ; 41 polices, 453 images

### 404 : `/__shoot-missing-page-*`

- Captures : `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-revue2/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-bienvenue-chez-vous-raw-skills-revue2/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Violations axe : 1 (`color-contrast`, impact serious, 2 nœuds) : `.kyw-footer__note` et un `span`, `#6b787d` sur `#fbfaf8`, ratio 4,36:1 (minimum 4,5:1)
- Bureau : LCP 24 ms (p), CLS 0, hauteur 900 px ; cible petite : « la page d'accueil » 128x20 px
- Mobile (throttled) : LCP 208 ms (p), CLS 0 ; même cible petite (128x20 px)
- Clavier : 2 arrêts de focus puis sortie de la page

## Audit (`audit.mjs`)

- Résultat : 0 FAIL, 3 WARN
- WARN 1 : `/bienvenue-chez-vous/raw-skills/infos/` : 10 tirets em/en dans le texte visible
- WARN 2 : site : pas de `robots.txt`
- WARN 3 : site : pas de `sitemap`
