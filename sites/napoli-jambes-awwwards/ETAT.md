# ETAT : napoli-jambes awwwards, fin de la phase 1
## Fait
Concept « Le carton » et DESIGN.md (brief, trois concepts, Concept Card, système, checklist 1 à 18) ; scaffold Astro, engine verbatim (copie de chez-guillaume-awwwards), tokens.css/site.css, polices (Big Shoulders 800, Hanken), `site.ts` + `carte.json` (pizzas 30/50 appariées par nom) ; Base.astro (head complet, JSON-LD, noindex, KywFooter), Header, Footer, Disque, Horaires ; pages `/`, `/carte/`, `/a-propos/`, `/reservation/`, 404 ; favicon, og.png. Build OK (`scripts/q.sh build`). Mesures 1440, 1280, 1024, 390 : pas de débordement, h1 à gauche ≥ gutter, CTA du hero au-dessus de la flottaison.
## Reste (phases 2 et 3)
Animations : intro du hero (`data-split="lines" data-intro` sur le h1, `data-reveal` sur le disque, jamais `data-intro` seul), le disque qui passe de 30 à 50 cm (section `.diam`), idle de l'anneau, hovers de nav/rangs, aperçu au curseur de la carte, transition (couvercle déjà posé dans `motion/setup.ts`). QA navigateur, audit, axe, Lighthouse, jury, contraste de l'accent #b3281a (grands titres seulement).
## Décisions
Pas de loader ni de GL. Menu mobile sans JS (nav visible en ligne). Page `/a-propos/` choisie car l'histoire est inconnue (page honnête sur les faits). Page `/reservation/` s'appelle « Commander » : pas de réservation de table chez le client. Ratios 1,9 et 2,8 calculés depuis les prix de la margherita.
## Pièges
Le `::after` d'un bouton rond dépassait le viewport à 390 (scrollWidth 403) : largeur 84 % + anneau à -8 %.
