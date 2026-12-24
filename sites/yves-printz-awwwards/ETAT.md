# ETAT, yves-printz awwwards (phase 2 sur 3 faite)

## Fait
- Phase 1 : brief, concepts, DESIGN.md, engine sans GL, tokens, pages, og.png, favicon (voir DESIGN.md).
- Phase 2 : src/motion/{setup,idle,farde,menu,transition}.ts ; pile des intercalaires pilotée (--range, onglets qui se déplient, matière courante, repos et survol de l'onglet) ; transition « intercalaire » avec onglet nommé ; menu mobile plein écran accessible ; 3 rôles de survol dans site.css ; révélations data-split / data-reveal ; lien d'évitement caché ; liens et focus blancs sur le vert ; favicon-32.png et apple-touch-icon.png ; build OK.
- Vérifié (.logs/yp-aw2-verif.log, script Playwright ciblé) : pile à mi-course, repos, transition vers Honoraires, survol bouton, menu (Tab piégé, Échap), scrollWidth 390 sur les 7 pages, mouvement réduit sans contenu caché, aucune erreur console.

## Reste (phase 3)
- QA complète (shoot, audit, axe), RAPPORT.md, points 35, 36, 39, 45 par report.json, points 42 à 63.
- Regarder à l'œil la pile sur /matieres/ (feuilles plus hautes, listes complètes) et la fin de pile avant l'appel.
- pnpm index et publication : non faits.

## Décisions
- Concept « La même farde » ; pas de loader, pas de GL, pas de follower de curseur.
- Hero immobile au repos (motivé dans DESIGN.md) : shoot.mjs peut rendre idleMotion false à l'ouverture, le repos vit dans la farde.
- Menu sous 1024 px remplace la bande défilante (bande gardée sans JS).
- Honoraires, écarts de contenu : inchangés depuis la phase 1.

## Pièges
- Le port 4471 était pris par un autre agent : serveur de vérification sur 4487.
- Onglets cachés sous html.motion tant que farde.ts n'a pas posé .est-deplie (portée limitée à .intercalaires > .intercalaire ; la 404 n'est pas concernée).
