# QA build : entreprise-generale-d02-questions-franches

Build : OK (6 pages, `dist/gabarits/entreprise-generale-d02-questions-franches/`). Journal : `.logs/entreprise-generale-d02-questions-franches-build-build.log`.
Serveur de test : `dist` sur `http://127.0.0.1:4502/gabarits/entreprise-generale-d02-questions-franches/` (arrêté).
Audit : 0 FAIL, 9 WARN. Journal : `.logs/entreprise-generale-d02-questions-franches-build-audit.log`.
Captures : `.shots-entreprise-generale-d02-questions-franches-build/` (résumé : `.shots-entreprise-generale-d02-questions-franches-build/summary.json`).

## Page accueil (home)

- Dossier : `.shots-entreprise-generale-d02-questions-franches-build/home/`
- Planche : `.shots-entreprise-generale-d02-questions-franches-build/home/planche.png` (19 images)
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation (0 sérieuse) · 41 contrastes à vérifier manuellement
- CLS : desktop 0 · mobile 0
- LCP : desktop 136 ms (h1) · mobile 1596 ms (h1, throttled)
- Débordement horizontal : non (desktop et mobile)
- Éléments cachés : 0 texte masqué sous reduced motion
- Cibles tactiles petites : 0
- Clavier : 12 arrêts de tabulation ; pas de focus invisible ; lien d'évitement non premier arrêt (`skipLinkFirst: false`) ; pas bloqué
- Survol : 7 cibles, 6 réagissent, 1 sans changement (`a "Entreprise Depasse"`, h-06) ; 0 changement de couleur seule
- Mouvement : `idleMotion` false ; `reduced.moving` false
- FPS défilement : desktop 48 · mobile 52 (mesure desktop headless)

## Page questions (gabarits-item)

- Dossier : `.shots-entreprise-generale-d02-questions-franches-build/gabarits-item/`
- Planche : `.shots-entreprise-generale-d02-questions-franches-build/gabarits-item/planche.png` (19 images)
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 0 violation · 15 contrastes à vérifier manuellement
- CLS : desktop 0 · mobile 0
- LCP : desktop 116 ms (h1) · mobile 1172 ms (h1, throttled)
- Débordement horizontal : non
- Éléments cachés : 0 texte masqué ; cibles tactiles petites : 0
- Clavier : 12 arrêts ; pas de focus invisible ; pas bloqué
- Survol : 6 cibles, 4 réagissent, 2 sans changement (`a "Entreprise Depasse"` h-04, `a "Questions"` h-05)
- Mouvement : `idleMotion` false ; `reduced.moving` false
- FPS défilement : desktop 60 · mobile 58

## Page 404

- Dossier : `.shots-entreprise-generale-d02-questions-franches-build/404/`
- Planche : `.shots-entreprise-generale-d02-questions-franches-build/404/planche.png` (19 images)
- Erreurs console : 0 · requêtes en échec : 0
- Axe : 1 violation sérieuse, `color-contrast` (2 nœuds : `.kyw-footer__note` et un `span`, #6b787d sur #fbfaf8, 4,36:1, seuil 4,5:1)
- CLS : desktop 0 · mobile 0
- LCP : desktop 204 ms (p) · mobile 336 ms (p)
- Débordement horizontal : non
- Cibles tactiles petites : 1 (`la page d'accueil`, 128x20)
- Clavier : 3 arrêts (`la page d'accueil`, `Réalisé par`, sortie de la page) ; pas de focus invisible
- Survol : 2 cibles, aucun changement
- FPS défilement : desktop 61 · mobile 60

## Audit (audit.mjs), 5 pages explorées

- FAIL : aucun
- WARN (9) :
  - `/gabarits/entreprise-generale-d02-questions-franches/` : phrase répétée 3x « Réponse d’exemple, à valider par l’entreprise »
  - `/questions/` : phrase répétée 2x « L’entreprise s’engage à la transparence, du devis à la fin du chantier »
  - `/questions/` : phrase répétée 7x « Ce qui dépend de la visite »
  - `/questions/` : phrase répétée 3x « Réponse d’exemple, à valider par l’entreprise »
  - `/questions/` : phrase répétée 2x « Le patron est présent chaque jour sur le chantier. »
  - `/realisations/` : phrase répétée 7x « Un projet du même genre ? »
  - site : pas de robots.txt
  - site : pas de sitemap (le build a pourtant créé `sitemap-index.xml` dans `dist/`)
  - `/realisations/` : poids de page ~3343 Ko (cible < 3 Mo) ; 3209 Ko d'images

## Notes d'outillage

- `scripts/planche.py` a traité `--colonnes 4` et `--largeur 480` comme des fichiers (« ignoré 4 », « ignoré 480 ») ; les planches ont été produites avec la largeur par défaut (1920 x 5280 px).
- Le FPS desktop est mesuré en headless sur GPU logiciel ; seules les valeurs mobiles font foi selon le rapport.
- Aucune source modifiée.
