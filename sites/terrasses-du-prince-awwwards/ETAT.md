# ETAT · terrasses-du-prince · awwwards · phase 3 (QA) terminée, jury indépendant non fait

## Fait (phase 1)
Concept « Deux services » (midi ambre, soir nuit, frise de la journée, verbe relayer), 5 pages, contenu réel, photos du client, favicon, OG. Voir DESIGN.md.

## Fait (phase 2)
- `src/motion/service.ts` : pilote de l'HEURE (défilement, dérive de repos, pointeur), marqueurs des frises (`--p`), libellé `data-heure-texte`, `html[data-service]`, relais des bandes `[data-relais]` (accueil `#midi`, carte `#lunch`) par clip-path scrubbé. 404 : l'heure erre entre 14 h 30 et 18 h 30.
- `src/motion/setup.ts` : transition de page « relais » (deux panneaux, `Base.astro` : `curtain__panel--b` ajouté). `src/motion/menu.ts` : volet mobile.
- `Header.astro` : mini-frise de l'en-tête (marqueur = heure), bouton « Menu » + `<dialog id="volet">` ; `aria-label` retiré du lien de marque (évite label-content-name-mismatch).
- `Journee.astro` : prop `marqueur` = frise vivante (`data-journee`, libellé d'heure), utilisée au hero et à la 404.
- Pages : `data-split data-intro` sur les h1, `data-split` sur les h2 display, `data-reveal="clip"` sur les photos, intro du hero.
- `site.css` (bloc Phase 2) : hovers « relais » et « filet tracé » sous `(hover: hover)` + `:focus-visible`, volet, `::selection`, rideau, réduit. Hero recalé : la frise tient dans le premier écran (1440×900, 1280×720, 390×844 où elle passe au-dessus de la photo).
- Build OK. Contrôle Playwright local : 0 erreur console ni requête échouée, repos actif, menu (aria-expanded, Tab piégé, Échap, focus rendu), réduit 0 texte caché sur 4 pages, pas de débordement à 1440 et 390.

## Reste (phase 3)
- Shoot complet (agent captures) puis champs `report.json` : idleMotion/settledMs (repos = libellé + marqueur, petite surface), hover.noHoverChange, smallTargets, contraste, axe.
- Vérifier visuellement le relais en cours de scrub (capture à mi-course) et la mini-frise de l'en-tête (le segment soir passe sous la nav au bureau : s'il se lit comme un soulignement, l'amincir à 2 px).
- Grand vide entre « 18 h 30 à 22 h » et la liste du soir à l'accueil (phase 1, `service__liste` margin + photo `grid-row 1 / span 2`) : à resserrer.
- RAPPORT.md, checklist 35, 36, 41 à 63.

## Décisions et pièges
- Pas de loader, pas de GL, pas de curseur suiveur (décisions écrites).
- Le clip-path d'intro de la frise utilise des marges négatives (`inset(-3rem -4rem -1rem -4rem)`) : un `inset(0)` coupait le libellé d'heure placé au-dessus de la barre.
- Dépôt en cours de fusion (fichiers `UU` d'autres sessions dans `data/suivi.html`, `dist/suivi/`) : ne commiter que les chemins du site.

## Phase 3 (QA)
- Fait : audit 0 FAIL, shoots 4 pages, 6 corrections (LCP accroche, cibles `.lien`, prix carte mobile, hover midi réservation, meta description, og.png 218 Ko). Détail : RAPPORT.md.
- Reste : critique jury neuf (outil Agent absent), recapture histoire/404 après correction, vide du service du soir à l'accueil.
- Pièges : `.qa-root` à recopier après chaque build ; `QA-build.md` n'existait pas.
