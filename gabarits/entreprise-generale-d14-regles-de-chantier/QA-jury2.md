# QA jury 2 — entreprise-generale-d14-regles-de-chantier

Build : OK (`dist/gabarits/entreprise-generale-d14-regles-de-chantier/`, 5 pages générées). Serveur local : port 4526, arrêté ensuite.
Crawl : 3 dossiers de pages (`home`, `gabarits-item` = /chantiers/, `404`). Captures et planches dans `.shots-entreprise-generale-d14-regles-de-chantier-jury2/`.

## home (/)

- Captures : `.shots-entreprise-generale-d14-regles-de-chantier-jury2/home/` (d-*, m-*, h-*, k-*, r-*, report.json)
- Planche : `.shots-entreprise-generale-d14-regles-de-chantier-jury2/home/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious) ; 94 contrastes « à vérifier »
- CLS : bureau 0 ; mobile 0
- LCP : bureau 128 ms (h1.affiche__titre) ; mobile 1220 ms (span)
- FPS défilement : bureau 60 (pire trame 33 ms) ; mobile 60 (pire trame 33 ms)
- Débordement horizontal : non
- Cibles tactiles petites : 0
- Texte masqué réduit : 0
- Focus : 0 focus non visible, 0 focus invisible ; lien d'évitement en premier : non
- Survol sans changement : 1 cible
- Mouvement réduit : non géré (`movingReduced` false) ; mouvement au repos : non
- Hauteur : bureau 9135 px ; mobile 7198 px

## gabarits-item (/chantiers/)

- Captures : `.shots-entreprise-generale-d14-regles-de-chantier-jury2/gabarits-item/`
- Planche : `.shots-entreprise-generale-d14-regles-de-chantier-jury2/gabarits-item/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 0 violation (0 serious) ; 53 contrastes « à vérifier »
- CLS : bureau 0 ; mobile 0
- LCP : bureau 160 ms (img) ; mobile 992 ms (img)
- FPS défilement : bureau 60 (pire trame 17 ms) ; mobile 60 (pire trame 33 ms)
- Débordement horizontal : non
- Cibles tactiles petites : 0
- Texte masqué réduit : 0
- Focus : 0 focus non visible, 0 focus invisible ; lien d'évitement en premier : non
- Survol sans changement : 1 cible
- Mouvement réduit : non géré ; mouvement au repos : non
- Hauteur : bureau 3931 px ; mobile 4789 px

## 404 (URL inexistante, /__shoot-missing-page-*)

- Captures : `.shots-entreprise-generale-d14-regles-de-chantier-jury2/404/`
- Planche : `.shots-entreprise-generale-d14-regles-de-chantier-jury2/404/planche.png`
- Erreurs console : 0 ; requêtes en échec : 0
- Axe : 1 violation serious, `color-contrast` (2 nœuds : `.kyw-footer__note` et `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
- CLS : bureau 0 ; mobile 0
- LCP : bureau 72 ms (p) ; mobile 244 ms (p)
- FPS défilement : bureau 60 ; mobile 61
- Débordement horizontal : non
- Cibles tactiles petites : 1 (« la page d'accueil », 128x20 px)
- Focus : 0 focus non visible, 0 focus invisible ; focus sorti de la page après « Réalisé par » ; non bloqué
- Survol sans changement : 2 cibles
- Hauteur : bureau 900 px ; mobile 844 px

## Audit (`audit.mjs`, site entier)

- Résultat : 0 FAIL, 2 WARN
- WARN : pas de robots.txt ; pas de sitemap
- Journal : `.logs/entreprise-generale-d14-regles-de-chantier-jury2-audit.log`

## Remarques de méthode

- Le crawl n'a retenu que 3 dossiers de pages ; `devis` et `services` n'ont pas de dossier de capture.
- Les FPS bureau tournent en headless sur GPU logiciel (plancher, non mesure matérielle).
