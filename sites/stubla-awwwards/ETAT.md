# ETAT stubla-awwwards (construction-3, phase 3 sur 3 faite)

## Fait (phase 1)
- DESIGN.md, contenu (src/data/site.ts), 7 pages, engine (sans GL), og.jpg, favicon, contrôle métier.

## Fait (phase 2)
- Pilote src/motion/lumiere.ts : direction de la lumière (--lx, --ly) au pointeur, au défilement (toucher), balayage d'intro à chaque page, repos qui s'arrête en 4,5 s ; ombres des moulures, médaillons et reflet de la frise (.mur::after).
- Survols : --lh enregistré sur les panneaux, aplat ocre, soulignement épaissi ; sous (hover: hover), même état au focus, :active.
- Menu mobile (< 40rem) src/motion/menu.ts ; sans JS la nav reste affichée.
- Moteur corrigé (v3) : anchors: false + initAncres, saut en nombre après initPage, retour arrière gardé (traverse), révélations en opacité seule + focusin, minuterie de secours 3 s ; SplitText aria none hors titres ; h2 en data-split="lines".
- ::selection, filet ocre du volet, favicon PNG 32 et apple-touch-icon.
- Mesures : .logs/stubla-awwwards-p2-mes.log (390, 1440), .logs/stubla-awwwards-larg.log (320 à 1440, 7 pages : 0 écart de débordement, téléphone, adresse, menu au premier écran). Contrôle métier : mêmes ALERTES qu'en phase 1, jugées conformes.

## Fait (phase 3)
- QA et corrections (RAPPORT.md), audit 0 FAIL, contrôle métier jugé conforme, Maj+Tab sous l'en-tête vérifié.

## Reste
- Jury indépendant (auto-notation seulement, DESIGN.md points 61 à 63 non cochés).
- `pnpm index` : à la charge de la publication.

## Décisions
- Aucune page par matière ; pas d'horaires, de montants horaires ni de premier rendez-vous (non publiés).
- Avocats par matière : mots de la fiche de chacun ; aucun nom sur l'immobilier, l'international et la régularisation.
- Barreau : « Barreau de Namur-Dinant » (a_verifier). Honoraires : intérêt de 10 % et « débours sans TVA » non repris (a_verifier).
- Pas de loader, pas de GL, pas de curseur suiveur. h1 jamais caché (LCP) : l'intro est la lumière, pas le texte.
- Menu mobile : le panneau couvre l'en-tête ; le bouton « Fermer » y est le premier focus.
