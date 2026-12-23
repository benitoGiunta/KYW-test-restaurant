# QA build — installation-electrique-d07

Build : `scripts/build-site.mjs gabarits/installation-electrique-d07` — exit 0, 18 pages, sitemap créé (`gabarits/installation-electrique-d07/dist`). Journal : `.logs/installation-electrique-d07-build-build.log`.

Serveur statique : `dist` sur `http://127.0.0.1:4512/` (PID 19743, arrêté après contrôle). Journal : `.logs/serve-installation-electrique-d07.log`.

Captures : `.shots-installation-electrique-d07-build/` (`summary.json` à la racine, un `report.json` par page).

## Pages

### home — `/gabarits/installation-electrique-d07/`
- Captures : `.shots-installation-electrique-d07-build/home/` ; planche : `.shots-installation-electrique-d07-build/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 sérieuse) ; 0 à vérifier pour le contraste (contrastNeedsReview 2)
- CLS : desktop 0,017 ; mobile 0,244
- LCP : desktop 148 ms (`span.titre__blanc`) ; mobile 1064 ms (`span.titre__blanc`)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : 0 texte masqué en mouvement réduit
- Cibles tactiles petites : 0
- Clavier : 12 arrêts ; saut vers le contenu présent sur la première position : non ; focus invisible : 1 (`input "INPUT"`) ; focus bloqué : non
- Survol : 0 cible sans changement ; 1 changement de couleur seul (`colorOnly` 1)
- FPS scroll : desktop 60, mobile 60
- Mouvement : hero stabilisé à 2645 ms ; mouvement permanent : non ; mouvement avec réduction : non

### gabarits-item — `/gabarits/installation-electrique-d07/depannage/`
- Captures : `.shots-installation-electrique-d07-build/gabarits-item/` ; planche : `.shots-installation-electrique-d07-build/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 sérieuse)
- CLS : desktop 0,003 ; mobile 0,244
- LCP : desktop 112 ms (`img`) ; mobile 1124 ms (`p.lead`)
- Débordement horizontal : non
- Cibles tactiles petites : 0 ; texte masqué : 0
- Clavier : 12 arrêts ; focus invisible : 0 ; focus bloqué : non
- Survol : 0 cible sans changement ; 1 changement de couleur seul
- FPS scroll : desktop 60, mobile 60
- Mouvement : hero stabilisé à 2564 ms ; mouvement permanent : non

### 404 — `/__shoot-missing-page-…` (page 404 du site, `Page introuvable · KYW`)
- Captures : `.shots-installation-electrique-d07-build/404/` ; planche : `.shots-installation-electrique-d07-build/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` ×2 (`.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1 pour 4,5:1 requis)
- CLS : desktop 0 ; mobile 0
- LCP : desktop 84 ms (`p`) ; mobile 372 ms (`p`)
- Débordement horizontal : non
- Cibles tactiles petites : 1 (« la page d'accueil », 128×20)
- Survol : 2 cibles sans changement (`h-01` « la page d'accueil », `h-02` « Réalisé par »)
- Clavier : focus invisible : 0
- FPS scroll : desktop 59, mobile 60

## Audit (`scripts/audit`, `/gabarits/installation-electrique-d07/`)
- Résultat : **0 FAIL, 9 WARN**
- WARN :
  1. `/` — phrase répétée 7×, « Lundi à vendredi, 7h00 à 18h00, week-end fermé »
  2. `/` — phrase répétée 6×, « Consignes d'exemple, à valider par l'électricien »
  3. `/` — phrase répétée 6×, « Diagnostic de l'origine de la panne »
  4. `/` — phrase répétée 6×, « Devis gratuit et détaillé si des travaux plus importants sont nécessai(res) »
  5. `/` — phrase répétée 5×, « à partir de 55 € HTVA »
  6. `/services/` — phrase répétée 2×, « Diagnostic et mise en conformité RGIE »
  7. `/services/` — phrase répétée 2×, « à partir de 55 € HTVA »
  8. site — pas de `robots.txt`
  9. site — pas de `sitemap`
- Crawl : 17 pages ; page la plus lourde `/realisations/` ≈ 2517 Ko (images 2382 Ko)

## Build
Aucune erreur de build : `build_ok` vrai. Aucune source modifiée.
