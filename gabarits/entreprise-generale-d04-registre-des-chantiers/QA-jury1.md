# QA jury 1 : entreprise-generale-d04-registre-des-chantiers

Serveur local : `dist` sur http://127.0.0.1:4506 (arrêté après la passe).
Build : OK (12 pages, journal `.logs/entreprise-generale-d04-registre-des-chantiers-jury1-build.log`).

Dossiers de captures : `.shots-entreprise-generale-d04-registre-des-chantiers-jury1/<page>/` (report.json, d-*, m-*, h-*, k-*, r-*).
Audit : `.logs/entreprise-generale-d04-registre-des-chantiers-jury1-audit.log` (crawl de 11 pages).

## Pages

### home
- URL : /gabarits/entreprise-generale-d04-registre-des-chantiers/
- Captures : `.shots-entreprise-generale-d04-registre-des-chantiers-jury1/home/` ; planche : `.shots-entreprise-generale-d04-registre-des-chantiers-jury1/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 132 ms (h1.tete__titre) ; mobile 1064 ms (img), throttlé
- Débordement horizontal : non (desktop et mobile)
- Petites cibles : 0
- Éléments cachés : 0 texte masqué ; GL non actif
- Clavier : 12 arrêts, focus visible sur tous ; pas de focus invisible ; pas bloqué ; lien d'évitement absent en premier arrêt (skipLinkFirst false)
- Survol : 7 cibles testées ; sans changement au survol : h-01 bouton "Numéro", h-06 lien "Registre" ; changement de couleur seul : h-02, h-04, h-05, h-07

### gabarits-item
- URL : /gabarits/entreprise-generale-d04-registre-des-chantiers/services/
- Captures : `.shots-entreprise-generale-d04-registre-des-chantiers-jury1/gabarits-item/` ; planche : `.shots-entreprise-generale-d04-registre-des-chantiers-jury1/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious) ; 1 contraste à vérifier manuellement (contrastNeedsReview 1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 128 ms (h1.tete__titre) ; mobile 1052 ms (li), throttlé
- Débordement horizontal : non
- Petites cibles : 0
- Éléments cachés : 0 texte masqué
- Clavier : 12 arrêts, focus visible sur tous ; pas de focus invisible ; pas bloqué
- Survol : 7 cibles ; sans changement : aucune ; changement de couleur seul : h-01 à h-05 (liens) ; h-07 "Réalisé par" change l'opacité

### 404
- URL : /__shoot-missing-page-1797973920596 (page 404 du crawl)
- Captures : `.shots-entreprise-generale-d04-registre-des-chantiers-jury1/404/` ; planche : `.shots-entreprise-generale-d04-registre-des-chantiers-jury1/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious, color-contrast, 2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 (seuil 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 68 ms (p) ; mobile 248 ms (p), throttlé
- Débordement horizontal : non
- Petites cibles : 1 (lien "la page d'accueil", 128x20) en desktop et mobile
- Éléments cachés : 0
- Clavier : 2 arrêts puis sortie de la page ; pas de focus invisible ; pas bloqué
- Survol : 2 cibles, aucun changement

## Audit (scripts/audit.mjs)
- FAIL : 0
- WARN : 3
  - `/gabarits/entreprise-generale-d04-registre-des-chantiers/services/` : phrase répétée 3 fois, "Annexe bardée de bois et terrasse"
  - site : pas de robots.txt
  - site : pas de sitemap
- Page la plus lourde : /realisations/maison-brique-baie-cintree/, environ 938 KB

## Planches : note d'exécution
Les options `--colonnes 4 --largeur 480` n'ont pas été reconnues par `scripts/planche.py` : elles ont été lues comme fichiers (« ignoré 4 », « ignoré 480 »). Les planches ont été produites quand même, 19 images chacune, en 1920 x 5280 px, sans ces réglages.
