# QA jury 3 : entreprise-generale-d11-carnet-de-chantier

Build : OK (11 pages, `dist/gabarits/entreprise-generale-d11-carnet-de-chantier/`). Serveur local : http://127.0.0.1:4520/gabarits/entreprise-generale-d11-carnet-de-chantier/ (arrêté après usage).

Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-jury3/` (rapports : `.shots-entreprise-generale-d11-carnet-de-chantier-jury3/<page>/report.json`, synthèse : `.shots-entreprise-generale-d11-carnet-de-chantier-jury3/summary.json`).

## Page accueil (`home`)
- Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-jury3/home/` ; planche : `.shots-entreprise-generale-d11-carnet-de-chantier-jury3/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe (sévères) : 0 ; violations : aucune
- CLS : desktop 0, mobile 0
- LCP : desktop 140 ms (h1.couverture__titre), mobile 1652 ms (img)
- Débordements horizontaux : non (desktop et mobile)
- Éléments cachés : 0 ; cibles tactiles trop petites : 0
- Clavier : lien d'évitement non premier ; focus visible manquant : 0 ; focus invisible : 0
- Hover sans changement : 2
- FPS défilement : desktop 60, mobile 47

## Page albums (`gabarits-item`, URL /albums/)
- Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-jury3/gabarits-item/` ; planche : `.shots-entreprise-generale-d11-carnet-de-chantier-jury3/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe (sévères) : 0 ; violations : aucune
- CLS : desktop 0, mobile 0
- LCP : desktop 124 ms (img), mobile 2088 ms (img)
- Débordements horizontaux : non (desktop et mobile)
- Éléments cachés : 0 ; cibles tactiles trop petites : 0
- Clavier : lien d'évitement non premier ; focus visible manquant : 0 ; focus invisible : 0
- Hover sans changement : 1
- FPS défilement : desktop 60, mobile 55

## Page 404 (`__shoot-missing-page`)
- Captures : `.shots-entreprise-generale-d11-carnet-de-chantier-jury3/404/` ; planche : `.shots-entreprise-generale-d11-carnet-de-chantier-jury3/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe (sévères) : 1 ; violations : color-contrast (x2)
- CLS : desktop 0, mobile 0
- LCP : desktop 68 ms (p), mobile 320 ms (p)
- Débordements horizontaux : non (desktop et mobile)
- Éléments cachés : 0 ; cibles tactiles trop petites : 1 (« la page d'accueil », 128x20), desktop et mobile
- Clavier : lien d'évitement non premier ; focus visible manquant : 0 ; focus invisible : 0
- Hover sans changement : 2
- FPS défilement : desktop 61, mobile 61

## Audit (`audit.mjs`, 10 pages explorées)
- Lignes FAIL : 0
- Lignes WARN : 2 (« no robots.txt », « no sitemap »)
- Poids de la page la plus lourde : ~2497 KB (images 2351 KB)
