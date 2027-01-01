# ETAT · chez-guillaume · raw-skills · phase 3 terminée (construction-3, 01/01/2027)

Phase 3 (QA) faite : voir CONTROLE.md et RAPPORT.md. Reste : rien de bloquant (réserves R8, R9, R15). La section « Reste (phase 3) » ci-dessous est historique.

## Fait (phase 1)
- DIRECTION.md, DESIGN.md (lint OK, export tokens.css), PLAN-SECTIONS.md, 5 pages statiques (accueil, carte, maison, infos, 404), OG 1200×630, favicon, apple-touch-icon. Objet directeur : le mur de scène aux arcs de lumière (`photos/05-scene-humoriste.jpg`). Composants R1 : Arcs, Niche, Rideau, Rampe.

## Fait (phase 2)
- **R19 réglé** : Astro émettait les 10 JPG originaux parce que `Niche.astro` lisait `src.width` (toute lecture d'une propriété du proxy d'image marque l'original comme « référencé »). Lecture par `src.clone` : 0 JPG dans `_astro/`. Le srcset monte maintenant jusqu'à la largeur native (R5). `verifier-livraison.mjs` : OK (3 polices, 46,4 Ko).
- **Mouvement R10** (`src/scripts/mouvement.js` + bloc « Phase 2 » en fin de `global.css`, CSS/JS vanilla) :
  - entrée de l'accueil : les rideaux s'ouvrent (scaleX), les arcs s'allument un par un avec un scintillement de néon, la niche se pose, puis le titre, la ligne de base et le CTA montent (1,7 s au total, sans opacité nulle sur l'image LCP) ;
  - révélation au défilement liée à l'objet : chaque `Arcs` (hors scène) s'allume du centre vers l'extérieur, et chaque `Rampe` allume ses projecteurs un par un (IntersectionObserver, une seule fois) ;
  - interaction signature « la poursuite » : sur le mur de scène, le halo suit le pointeur (`@property --px/--py`, appareils à survol seulement) ; dans le semainier, survoler ou viser un jour braque son projecteur sur la rampe (`.est-vise`) ;
  - transition de page MPA (`@view-transition`) avec éléments partagés `titre-tete` (h1) et `niche-tete` (niche de tête), 550 ms ; l'ancien titre s'efface (0,2 s) avant que le nouveau n'apparaisse (dès 0,25 s) : aucun texte superposé. Mesuré : `pagereveal.viewTransition` présent, fin à ~740 ms ; absent en reduced motion ;
  - survols à 2 propriétés de forme ou plus sur tous les liens (en-tête, logo, CTA qui prend la forme d'une arche, liens fléchés, liens de texte, pied du restaurant, numéro géant) : mesuré sur accueil et infos, 0 lien sous 2 propriétés. Le pied KYW n'est pas visé.
  - reduced motion : pas de classe `motion`, aucune animation, `@view-transition { navigation: none }`, titre et arcs visibles (mesuré). Sans JS : tout reste peint (états éteints posés seulement sous `html.motion`).
- **R16** : le bouton de l'en-tête passe en contour, le seul bouton plein par écran est « Réserver sa place » ; numéro géant une seule fois (infos). Pas de CTA collant mobile (billetterie de spectacle, pas un restaurant de commande).
- **R17** : à 390×844, logo, niche, h1 (531–681 px) et CTA (bas à 804 px) dans le premier écran ; scène recentrée en mobile et bas de la niche fondu (masque) pour que le titre en surimpression reste lisible.
- **R18** : ouverture des pages intérieures centrée et niche à 4/4,2 : h1 à 223–300 px en haut à 1280 (avant : jusqu'à 567 px).
- **R22** : débordements corrigés (390 et 768 : `scrollWidth` = largeur sur les 5 pages) : grille du semainier en `minmax(0, 1fr)` et `position: relative` sur `.cta` et `.lien-externe` (leur `.sr` absolu échappait au carrousel de presse).
- Build : `scripts/q.sh chez-guillaume-raw-skills-build node scripts/build-site.mjs sites/chez-guillaume-raw-skills` OK.

## Reste (phase 3)
1. Captures complètes 1440/390 de chaque page et de l'accueil en reduced motion (agent captures), puis mesures R3, R4, R5, R8, R9, R11, R12, R20, CONTROLE.md (tableau R1–R22) et relecture R20.
2. À regarder sur capture : lisibilité du « Chez » sur le bas de la niche (masque à 70 %), halo des projecteurs allumés sur fond clair (peu visible), rideaux de l'entrée à 390 px.
3. Transition de page : vérifier image par image si le jury l'exige (les captures Playwright ne montrent pas l'état intermédiaire ; mesure faite par `pagereveal`).

## Décisions et hypothèses
- Pas de GSAP ni de Lenis (aucune dépendance nouvelle) : CSS + 70 lignes de JS.
- Transition MPA native (`@view-transition`) plutôt que ClientRouter d'Astro : pas de JS de routeur, repli naturel (navigation normale) hors Chromium.
- Horaires, cheffe, menu du mois : inchangés depuis la phase 1 (voir DESIGN.md).
- Refero, web-typography, Modern Web Guidance et skills Emil Kowalski non téléchargés (budget de réponses) ; principes appliqués : durées de 200 à 550 ms, courbes de sortie, aucune boucle infinie, transform/opacity seulement, pas d'animation de mise en page.
