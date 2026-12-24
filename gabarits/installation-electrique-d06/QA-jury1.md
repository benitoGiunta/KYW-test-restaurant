# QA jury 1 — installation-electrique-d06

Build : `scripts/build-site.mjs gabarits/installation-electrique-d06` exit 0 (25 pages, journal `.logs/installation-electrique-d06-jury1-build.log`).
Serveur : `dist` sur 127.0.0.1:4510, répond 200 sur `/gabarits/installation-electrique-d06/`. Serveur arrêté après la passe (PID 15804, plus actif).
Captures : `.shots-installation-electrique-d06-jury1/` (3 pages capturées par shoot.mjs ; audit sur 24 pages crawlées).

## Par page

### home — `/gabarits/installation-electrique-d06/`
- Captures : `.shots-installation-electrique-d06-jury1/home/` ; planche `.shots-installation-electrique-d06-jury1/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : desktop 0 ; mobile 0
- LCP desktop : 168 ms (`h1#titre.entete__titre`) ; LCP mobile : 1004 ms (`p.ligne__compris`)
- Débordement horizontal : aucun (desktop et mobile)
- Éléments cachés : `glHidden` vide ; `reduced.hiddenText` 0
- Clavier : 12 arrêts ; focus visible sur tous ; pas de piège
- Hover : 6 cibles, 1 `none` (« Dyvelec ») ; 5 `color` (« Vérifier », « Demander ce forfait: Dépannage urgence », « Devis gratuit », « Voir les tarifs détaillés », « Demander un devis »)
- Note : `noVisibleFocus` = a « Dépannage urgence »

### gabarits-item (tarifs) — `/gabarits/installation-electrique-d06/tarifs/`
- Captures : `.shots-installation-electrique-d06-jury1/gabarits-item/` ; planche `.shots-installation-electrique-d06-jury1/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation
- CLS : desktop 0 ; mobile 0
- LCP desktop : 140 ms (`p.entete__chapo`) ; LCP mobile : 1000 ms (`p.ligne__compris`)
- Débordement horizontal : aucun
- Éléments cachés : `glHidden` vide ; `reduced.hiddenText` 0
- Clavier : 12 arrêts ; `noVisibleFocus` = a « Dépannage urgence » ; pas de piège
- Hover : 7 cibles, 2 `none` (« Dyvelec », « Tarifs ») ; 5 `color`

### 404 — `/__shoot-missing-page-*` (page introuvable)
- Captures : `.shots-installation-electrique-d06-jury1/404/` ; planche `.shots-installation-electrique-d06-jury1/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
- CLS : desktop 0 ; mobile 0
- LCP desktop : 140 ms (`p`) ; LCP mobile : 532 ms (`p`)
- Débordement horizontal : aucun
- Éléments cachés : `glHidden` vide ; `reduced.hiddenText` 0
- Clavier : arrêts « la page d'accueil », « Réalisé par », puis sortie de page ; pas de piège
- Hover : 2 cibles, 0 changement (`none`)
- Cible tactile petite : « la page d'accueil » 128x20

## Audit (audit.mjs, 24 pages crawlées)
- FAIL : 0
- WARN : 2 (`site` : pas de robots.txt ; pas de sitemap)
- Page la plus lourde : `/gabarits/installation-electrique-d06/realisations/`, ~2464 KB (images 2382 KB)

## Remarques de périmètre
- shoot.mjs n'a capturé que 3 pages (home, tarifs, 404) malgré `--crawl --nav` ; l'audit en couvre 24.
- planche.py a ignoré l'option `--largeur 480` (lue comme un fichier : « ignoré 480 »). Les planches ont été produites à 1920 px de large, 19 vignettes chacune, 5280 px de haut.
