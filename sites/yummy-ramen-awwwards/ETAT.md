# ETAT : yummy-ramen, variante awwwards, phases 1 à 3 (QA faite le 01/12/2026)

Phase 3 faite : audit 0 FAIL, 4 pages shootées, 4 corrections CSS/contenu + OG recomposée (voir RAPPORT.md). Reste : critique jury indépendant, relecture contrastes, 404.

## Fait
- Phase 1 : concept « kenbaiki » (distributeur de tickets, verbe « appuyer », ancre menus A à E), DESIGN.md, scaffold Astro, contenu, 5 pages, build.
- Phase 2 :
  - Reveals déclaratifs : h1 `data-split="lines" data-intro` partout, fenêtre et actions du hero en `data-reveal` intro, h2 en `data-split="lines"`, photos en `clip`, listes en `up`, « À table. » du pied.
  - Signature (`src/motion/kenbaiki.ts`, `panneau()`) : à l'arrivée du panneau les lampes A à E s'allument en série puis A s'enfonce ; survol, focus ou appui d'une touche : elle s'enfonce, son ticket papier (bord denté) sort en clip-path (0,6 s, `ease.out`), le précédent rentre. Téléphone et tablette : la rangée en scroll-snap appuie la touche entièrement visible (IntersectionObserver).
  - Module pilote : variable `reveil` (pointeur et appuis) qui accélère l'afficheur et la respiration de la lampe d'en-tête ; `startIdle()` sur `gsap.ticker`, pause hors écran.
  - Afficheur défilant (`components/Afficheur.astro`, aria-hidden) dans la fenêtre du hero et sous chaque tête de page (carte, maison, réservation, 404) : repos visible sur les 5 pages.
  - Transition : bande papier puis bandeau rouge descendent (bord denté), puis continuent vers le bas (`motion/setup.ts`).
  - Menu du téléphone (< 40 rem) : bouton « Menu », panneau plein écran à touches, focus piégé, Échap, retour du focus (`motion/menu.ts`) ; nav et « Appeler » d'en-tête masqués au téléphone, CTA d'appel dans le menu.
  - Hovers : 3 traitements (s'enfoncer, filet ambre, soulignement utilitaire) sous `(hover: hover)`, mêmes états au focus, `:active` ; lien du pied KYW souligné au survol.
  - 404 : le ticket s'imprime à l'arrivée (intro).
  - Mobile : photo du hero en 4/3 au téléphone (CTA à 765 px sur 844).
  - Checklist 19 à 47 dans DESIGN.md avec preuves. Build OK.

## Reste (phase 3)
- Shoot complet (agent captures), jury, `report.json` : points 29, 35, 36, 39, 44, 45, 47 ; RAPPORT.md ; OG composée (nom, photo, sans interface) ; axe ; performance.
- Vérifier à l'œil : repli réduit (`r-*`), hauteur du bas du panneau (6,5 rem réservés au ticket), transition sur page longue.

## Décisions et hypothèses
- Phase 1 : voir DESIGN.md (adresse Namur, horaires du site, pas de mailto, photos 02 à 04 d'origine à confirmer, avis sourcés, loader non, GL non).
- Pas de curseur suiveur (curseur natif seul).
- Prix plancher des ramen sur l'afficheur : hors « Ramen poulet enfant » (7,50 €), cohérent avec « dès 9,80 € » du hero.
- Touche A appuyée dans le HTML (état sans JS et mouvement réduit = capture de la Concept Card).

## Pièges
- `.touche` a `translate` (contexte d'empilement) : le ticket en `z-index: -1` reste sous la touche mais au-dessus de son fond ; le ticket est sous la touche (`top: 100%`), pas de recouvrement.
- `.carte__nav` collante : `top` 4,2 rem au bureau, 4,3 rem au téléphone (en-tête sur une ligne depuis le bouton Menu).
- Serveur de test : `serve.mjs dist --port 4417` lancé en arrière-plan, tué par PID.
