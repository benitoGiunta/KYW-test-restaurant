# ETAT : la-toque-noire awwwards, fin de phase 3 (QA)

## Fait
- Phase 1 : brief, concepts, Concept Card « Sous la toque », système, pages, données (voir DESIGN.md, points 1 à 18).
- Phase 2 (01/12/2026) :
  - Signature `src/motion/rideau.ts` : le rideau monte (clip-path), nom et liseré se tracent, puis le panneau se lève, son bord inférieur tricolore (`.curtain__panel::after`) balaie la page. Aller 0,95 s, retour 0,9 s.
  - Pilote `src/motion/toque.ts` : variable `lever` (part du hero défilée) qui lève et incline la toque du hero (`[data-toque]`), pointeur, repos (liseré du hero qui s'écoule par `--flux`, toque qui oscille), `startIdle()`, tout sur `gsap.ticker`, en pause hors du hero, rien en mouvement réduit.
  - Intro : chaque toque (accueil, histoire, 404) se dessine au trait (`pathLength="100"` dans `Toque.astro`) ; h1 peint (LCP).
  - Reveals : h2 en `data-split="lines"` sur les 5 pages, chiffre 8 en `clip`, corps du statement `up`.
  - Survols : 3 traitements (remplissage qui se lève, trait, décalage de ligne), sous `(hover: hover)`, mêmes états au focus, `:active` ; lien KYW souligné au survol.
  - Finitions : `::selection` rouge crusco, favicons PNG 32 px et `apple-touch-icon` 180 px liés dans Base.
  - Build vert. Mesures Playwright (script de scratchpad) : 0 erreur console, aucun débordement (1440 et 390), menu mobile OK (Échap, retour du focus), réduit : 0 caché et immobile, repos détecté (captures différentes sur 1,5 s).

## Reste (phase 3)
- og.png composée (référencée par Base mais absente), RAPPORT.md, shoot complet et audit (agent captures), points 35, 36, 39, 44, 45, 47 par `report.json`.
- Vérifier `idleMotion` : si `settledMs` passe à null, réduire `FLUX` (26 px/s) dans `toque.ts`.

## Décisions et hypothèses
- Rideau de même noir que le fond : le levage n'était lisible que par son bord, d'où le liseré au bas du panneau (l'arrondi en dôme, invisible, a été retiré).
- Pas de curseur suiveur, pas de loader, pas de GL (Concept Card). Menu : le premier focus va à « Fermer ».
- Phase 1 : aucune photo ; horaires du midi « à confirmer » ; réservation par tel: et commande eatbu ; équipe : seul le titulaire BCE.

## Phase 3 (01/12/2026)
- Fait : og.png, pied KYW (cible 44 px, contraste), rail carte sans doublon ; audit 0 FAIL ; build vert ; voir RAPPORT.md.
- Reste : score jury par critique neuf, accessoire à retirer, publication par le superviseur.

## Publication (test-3)
- Build de contrôle OK, index régénéré, vérification locale (kyw-footer présent, liens dans l'index") le 2026-12-01. Variantes publiables : portfolio, awwwards, legacy. Mise en ligne Vercel non faite (faite par la session de correction via publier.sh).
