# QA revue 3 : atelier-terroirs / raw-skills (faits seulement)

Build : `scripts/q.sh atelier-terroirs-raw-skills-revue3-build` : exit 0, 0 erreur dans le journal, 5 pages construites.
Serveur : `dist` sur port 4504, arrêté après usage.
Captures : `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue3/`
Audit : `scripts/q.sh atelier-terroirs-raw-skills-revue3-audit` (journal `.logs/atelier-terroirs-raw-skills-revue3-audit.log`) : 0 FAIL, 7 WARN.

## Pages

### home (`/atelier-terroirs/raw-skills/`)
- Dossier : `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue3/home/`
- Planche : `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue3/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation sérieuse ; 1 point "à revoir" (contrastNeedsReview 1)
- CLS desktop 0 ; CLS mobile 0
- LCP desktop 56 ms (img.fut__img) ; LCP mobile 952 ms (img.fut__img)
- Débordement horizontal : non (desktop et mobile)
- Cibles tactiles petites : 0
- Texte caché (réduit) : 0 ; mouvement en réduit : non
- Clavier : 12 arrêts de tabulation ; focus visible : 0 absence ; focus invisible : 0 ; piège : non ; lien d'évitement en premier : non
- Survol : 5 cibles testées ; 1 sans changement (h-01 "Réserver une table"), 2 changements de couleur seulement (h-02, h-04), 2 avec déplacement/transform

### atelier-terroirs-item (`/atelier-terroirs/raw-skills/carte/`, page "La carte")
- Dossier : `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue3/atelier-terroirs-item/`
- Planche : `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue3/atelier-terroirs-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS desktop 0 ; CLS mobile 0
- LCP desktop 48 ms (h2#suggestions) ; LCP mobile 1360 ms (img.guide)
- Débordement horizontal : non
- Cibles tactiles petites : 0
- Texte caché (réduit) : 0 ; mouvement en réduit : non
- Clavier : 12 arrêts ; focus visible : 0 absence ; focus invisible : 0 ; piège : non
- Survol : 4 cibles ; 1 sans changement (h-01 "Suggestions du moment"), 3 avec déplacement (transform + couleur ou opacité)

### 404 (`/__shoot-missing-page-…`, page "Page introuvable")
- Dossier : `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue3/404/`
- Planche : `/home/user/KYW-test-restaurant/.shots-atelier-terroirs-raw-skills-revue3/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds : `.kyw-footer__note` et un span, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
- CLS desktop 0 ; CLS mobile 0
- LCP desktop 36 ms ; LCP mobile 212 ms
- Débordement horizontal : non
- Cibles tactiles petites : 1 (lien "la page d'accueil", 128x20)
- Clavier : 2 arrêts puis sortie de page ; focus visible : 0 absence
- Survol : 2 cibles, 2 sans changement

## Audit (`audit.mjs`) : 0 FAIL, 7 WARN

- WARN `/` : 5 tirets cadratins/demi-cadratins dans le texte visible
- WARN `/carte/` : 5 tirets cadratins/demi-cadratins
- WARN `/atelier/` : méta-description de 176 caractères (cible 50-160)
- WARN `/atelier/` : 5 tirets cadratins/demi-cadratins
- WARN `/infos/` : 11 tirets cadratins/demi-cadratins
- WARN site : pas de robots.txt
- WARN site : pas de sitemap

Note : l'audit indique 4 pages explorées (`/`, `/carte/`, `/atelier/`, `/infos/`). La capture n'a produit que 3 dossiers (`home`, `atelier-terroirs-item` = `/carte/`, `404`) ; `/atelier/` et `/infos/` n'ont pas de dossier de capture dans cette passe.
Poids de la page la plus lourde (`/atelier/`) : environ 806 Ko.
