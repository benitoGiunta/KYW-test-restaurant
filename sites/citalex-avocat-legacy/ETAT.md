# ETAT · citalex-avocat legacy · phase 2/3 (2026-12-24)
## Fait
- Phase 1 : AUDIT, DESIGN, comp, deal/draw/scaffold, `src/` (21 pages), photos WebP.
- Phase 2 : nav collante + menu `popover` sous 70rem, états (boutons, liens, champs), formulaire sans envoi avec validation, jour courant, reveal des filets, mouvement réduit et sans script, responsive 60/40rem, adresse dans le hero, favicon, og:image, build OK. Sloplint rendu : 0 FAIL, 0 REFLEX.
## Reste (phase 3)
- Captures complètes (agent captures), QA navigateur et relecture mobile ; sweep Hallmark ; RAPPORT.md.
- Sloplint : 2 WARN statiques (28a, 49) et 2 NOTE 58, à `answered` ou laisser.
## Décisions et hypothèses
- « Pourcentage sur l’enjeu » omis (art. 446ter) ; TVA non citée (numéro du site erroné), BCE 0740.510.173.
- Pièces jointes du formulaire retirées ; pages conditions et vie privée génériques fusionnées dans Mentions.
- Aide juridique, e-mail, avis, « 25 ans » : absents. Fonctions judiciaires seulement dans les fiches.
- Résumés de matières reformulés sans superlatifs, à partir des textes du cabinet.
- Logo client non repris dans l’en-tête (mot-marque du thème) : à revoir, `public/photos/logo.webp` disponible.
- Grep déontologie : « Expertise et évaluation de dommages », « Garanties » (termes juridiques du site) et « sans pouvoir garantir le résultat » sont admis.
## Pièges
- `.btn { display: inline-flex }` écrase un `display: none` de même poids : écrire `.nav .nav__ouvrir`.
- Seuil du menu dupliqué : page.css (69.999rem) et Base.astro (70rem).
- Une capture pleine page place la nav et la barre collantes au milieu de l’image : artefact.
