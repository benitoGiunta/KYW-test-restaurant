# ETAT : la-cittadella · awwwards · phase 1 (construction-1)

## Fait
- Brief, 3 concepts notés, Concept Card, système (palette, typo, grille, composition) : `DESIGN.md`.
- Scaffold Astro (engine copié du site frère le-royal-awwwards, GL absent), `Base.astro` (head complet, JSON-LD Restaurant, `KywFooter`), `Header`, `Pied`, `Anneaux`, `Photo`.
- Contenu : `src/data/site.ts` + `carte.json` (87 lignes réelles de donnees.json), zones, horaires, histoire.
- 5 pages statiques : accueil, carte, histoire, réservation, 404 (« Hors zone »). `favicon.svg`, `og.png`.
- Build OK (`pnpm build:site sites/la-cittadella-awwwards`, 5 pages) ; mesures 1440, 1280, 1024, 390, 360 : aucun débordement horizontal, aucun `.display` collé au bord.

## Reste (phases 2 et 3)
- Signature : tracé des anneaux au scroll (`.anneau--1..3`, `pathLength=1`), pastilles, rotation lente de l'anneau 3 au repos, hovers de `DESIGN.md` § Mouvement, reveals (`data-reveal`/`data-split` absents pour l'instant).
- Rideau de transition : version minimale dans `src/motion/setup.ts`, à régler.
- QA navigateur : shoot, axe, clavier, reduced motion, LCP ; vérifier le contraste de `.cta--ligne` sur clair, la pastille des anneaux à petite taille, les arcs du pied derrière les horaires (desktop et mobile).
- `RAPPORT.md` final, `sloplint`, apple-touch-icon facultatif, vérifier l'image `compose` (lazy) en capture.

## Décisions
- Concept A « Les anneaux » ; pas de loader, pas de GL.
- Aucune photo externe : 2 photos du client seulement (pizza, boîte recadrée pour retirer le « -10 % » et le faux bouton « Commander » incrustés). Pas de photo de salle ni d'équipe.
- Pas de mailto : aucun e-mail professionnel connu. Pas de formulaire.
- « Client » (nom de la ligne Crée ta pizza dans les données) affiché « Votre composition ».
- Pied du site = `<section>` (un seul `<footer>`, celui de KywFooter).

## Pièges
- Les horaires du site client divergent de deux autres sources (11 h 30 à 14 h 15 / 17 h 30 à 22 h 45 ; 11 h 30 à 14 h 30 / 17 h 30 à 23 h) : on affiche ceux de /contact.
- Une seule vraie photo de plat : ne pas multiplier les usages.
