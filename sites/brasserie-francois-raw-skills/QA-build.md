# QA build : brasserie-francois / raw-skills

Passe build, phase test. Serveur local dist/ sur port 4504 (arrêté après captures). Faits seulement.

- Build : exit 0, 5 pages (journal .logs/brasserie-francois-raw-skills-build-build.log).
- Audit awwwards : 0 FAIL, 3 WARN (journal .logs/brasserie-francois-raw-skills-build-audit.log).
  - WARN /brasserie-francois/raw-skills/infos/ : 21 tirets em/en dans le texte visible.
  - WARN site : pas de robots.txt.
  - WARN site : pas de sitemap.

## Page home

- Captures : `.shots-brasserie-francois-raw-skills-build/home/` (report.json, d-*.png, m-*.png)
- Planche : `.shots-brasserie-francois-raw-skills-build/home/planche.png`
- URL : http://127.0.0.1:4504/brasserie-francois/raw-skills/
- Erreurs console : 0
- Requêtes en échec : 0
- LCP desktop : 1092 ms ; LCP mobile : 1216 ms
- CLS desktop : 0 ; CLS mobile : 0
- Débordement horizontal desktop/mobile : false / false
- Éléments débordants desktop : 0 ; éléments GL cachés : 0
- Cibles tactiles trop petites (desktop) : 4
- Axe : 0 règle(s) en violation, 0 sérieuse(s) ; contraste à vérifier : 29
- Clavier : 12 arrêts ; focus invisible : 0 ; sans focus visible : 0 ; piégé : false
- Survol sans changement : 0 sur 7 cibles

## Page brasserie-francois-item

- Captures : `.shots-brasserie-francois-raw-skills-build/brasserie-francois-item/` (report.json, d-*.png, m-*.png)
- Planche : `.shots-brasserie-francois-raw-skills-build/brasserie-francois-item/planche.png`
- URL : http://127.0.0.1:4504/brasserie-francois/raw-skills/carte/
- Erreurs console : 0
- Requêtes en échec : 0
- LCP desktop : 100 ms ; LCP mobile : 908 ms
- CLS desktop : 0 ; CLS mobile : 0
- Débordement horizontal desktop/mobile : false / false
- Éléments débordants desktop : 0 ; éléments GL cachés : 0
- Cibles tactiles trop petites (desktop) : 4
- Axe : 0 règle(s) en violation, 0 sérieuse(s) ; contraste à vérifier : 43
- Clavier : 12 arrêts ; focus invisible : 0 ; sans focus visible : 0 ; piégé : false
- Survol sans changement : 0 sur 7 cibles

## Page 404

- Captures : `.shots-brasserie-francois-raw-skills-build/404/` (report.json, d-*.png, m-*.png)
- Planche : `.shots-brasserie-francois-raw-skills-build/404/planche.png`
- URL : http://127.0.0.1:4504/__shoot-missing-page-1798646981307
- Erreurs console : 0
- Requêtes en échec : 0
- LCP desktop : 44 ms ; LCP mobile : 252 ms
- CLS desktop : 0 ; CLS mobile : 0
- Débordement horizontal desktop/mobile : false / false
- Éléments débordants desktop : 0 ; éléments GL cachés : 0
- Cibles tactiles trop petites (desktop) : 1
- Axe : 1 règle(s) en violation, 1 sérieuse(s) ; contraste à vérifier : 0
- Clavier : 3 arrêts ; focus invisible : 0 ; sans focus visible : 0 ; piégé : false
- Survol sans changement : 2 sur 2 cibles
  - Axe color-contrast (serious) x2 : .kyw-footer__note (#6b787d on #fbfaf8, 4.36:1, needs 4.5:1) ; span (#6b787d on #fbfaf8, 4.36:1, needs 4.5:1)

