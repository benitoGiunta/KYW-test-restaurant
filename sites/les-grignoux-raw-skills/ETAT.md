# ETAT · les-grignoux · raw-skills · après phase 3 (02/01/2027)

## Fait (phase 1)
- DIRECTION.md, DESIGN.md (lint 0/0), PLAN-SECTIONS.md ; composants R1 `Ecran`, `Generique`, `Ticket`, `Lettres`, faisceau ; `Fleche` seule icône (R21).
- Pages accueil, carte (41/41 prix), la-maison, infos, 404 ; en-tête sticky logo réel ; pied restaurant + pied KYW.
- Polices 59,3 Ko woff2 préchargées ; og 1200 × 630 (5), favicons, canonical, JSON-LD Restaurant sans horaires.

## Fait (phase 2)
- Emil Kowalski (emil-design-eng, choreograph, improve-animations, fix-layout-shift) copiées dans `~/.claude/skills/` (@ 3ee2f06) ; courbes `--sortie` / `--deplace` dans `:root`, aucune transition `all`.
- R10, tout dans `@media (prefers-reduced-motion: no-preference)`, rien de caché sans JS ni animation :
  1. Entrée accueil « la salle s'éteint » : voile toile 0,55 → 0 (900 ms), lampe du projecteur (filtre sur la photo, 800 ms), faisceau, lettres du h1 qui sautent en place (délai 180 + 95·√n ms calculé dans `Lettres.astro`, vague et non métronome), chapeau puis action (fin ≈ 1,2 s, `backwards` seulement : le survol des lettres reste actif).
  2. Révélation au défilement (CSS `animation-timeline: view()`, sous `@supports`) : les rideaux des écrans scope s'ouvrent depuis le centre et l'image s'allume ; le billet de fin se pose.
  3. Signature : le faisceau du projecteur suit le pointeur dans la salle de l'accueil et le halo lime de l'écran répond (`--fx`/`--hx` écrits sur les éléments eux-mêmes, rAF qui s'arrête à l'arrivée, pointeur fin seulement) ; les lettres du h1 sautent au survol.
  4. Transition de page : `@view-transition { navigation: auto }`, élément partagé `view-transition-name: titre` sur le h1 (groupe 560 ms), l'ancien titre s'efface en 200 ms avant que le nouveau n'apparaisse (220 → 560 ms) : aucune superposition ; en-tête figé (`entete`, 0 s). Vérifié par 3 images accueil → carte.
  5. Survols : forme + couleur sur tous les liens (nav : soulignement inset 3 → 7 px + couleur ; logo : rotation + luminosité ; boutons : rayon + fond + translation, pression 0,97 ; liens : décalage du soulignement + couleur ; index : filet + retrait ; téléphone : interlettrage + couleur), mêmes états au `:focus-visible`. Pied KYW intact.
- Index de carte : la rubrique lue s'allume (`est-actif` + `aria-current="location"`, IntersectionObserver) et défile dans la barre ; `top` mobile recalé sur l'en-tête mesuré (85 px, avant 104 px : trou de 19 px).
- R3 : action de l'accueil rangée à droite du chapeau au bureau (plus de colonne vide sous le titre). R18 : écran de la page Infos ramené à 24rem, h1 bas 468 px à 1440 (avant 521). `.titre-page` : 0,12 em sous le titre (jambages qui touchaient le chapeau).
- Mesures Playwright ciblées (script scratchpad, pas de shoot) : 390 × 844 accueil : en-tête 85, image 133-323, h1 bas 400, CTA bas 617 (R17 tenu) ; scrollWidth = largeur à 390, 768, 1280, 800, 390 sur les 5 pages (R22) ; h1 1440 : 124,8 px accueil, 105,6 px intérieures, bas ≤ 468 px (R4, R18) ; reduced-motion : lettres opacité 1, aucune animation, voile absent.
- Build OK : `scripts/q.sh les-grignoux-raw-skills-build node scripts/build-site.mjs sites/les-grignoux-raw-skills`, `bash scripts/elaguer-dist.sh dist/les-grignoux/raw-skills`, `verifier-livraison.mjs` : OK R19 (5 pages, polices 59,3 Ko).

## Fait (phase 3)
- QA et corrections : voir RAPPORT.md et CONTROLE.md. Build OK.

## Reste
- Élaguer dist (`scripts/elaguer-dist.sh`) puis relancer `verifier-livraison.mjs` (R19) : non fait après le dernier build, voir RAPPORT.md.
- Aucun commit (demandé à personne dans cette phase).

## Décisions et hypothèses
- Établissement : Brasserie Sauvenière. Pas de réservation : CTA « Venir sans réserver » vers l'itinéraire. Pas de CTA collant mobile (pas un restaurant de commande ou de livraison, R16).
- R14 : avis hors saison calculé à la date de build (janvier → avis affiché). Numéro en très grand : page Infos uniquement.
- Transition de page : coupée entièrement sous reduced-motion (la règle `@view-transition` est dans la media query).
