# ETAT : Le Myconos, awwwards, phase 1 (construction-1)

## Fait
- DESIGN.md (brief, trois concepts, Concept Card, système, checklist 1 à 18).
- Scaffold Astro 5, engine verbatim copié de `sites/huile-sur-le-feu-awwwards/src/engine/` (sans GL), engine.css, tokens.css, site.css.
- Contenu : `src/data/site.ts` (coordonnées, horaires, spécialités, menus de groupe, presse), `src/data/carte.ts` (carte 2026 intégrale transcrite de donnees.json, 82 lignes, aucun placeholder).
- Pages : `/`, `/carte/`, `/histoire/`, `/reservation/`, 404 ; images par `astro:assets` (Picture AVIF/WebP) ; JSON-LD Restaurant, noindex, KywFooter.
- Build : `pnpm build:site sites/le-myconos-awwwards` passe (5 pages, sitemap). Mesures h1/CTA/.display à 1440, 1280, 1024, 390 : left >= gouttière, scrollWidth = largeur, 4 pages.
- Seule animation : rideau « nappe tirée » (setup.ts).

## Reste (phases 2 et 3)
- Mouvement : entrées de sections (data-split / data-reveal, nappe dépliée en clip-path depuis le pli), hover des lignes de carte, état de repos, header sticky si utile, menu mobile non nécessaire (nav sur deux lignes).
- QA navigateur : captures de toutes les pages, audit axe, focus clavier, reduced-motion, LCP ; jury.
- Retouches : photo de la salle en soir (02 en quasi-carré, vérifier le recadrage), alt et crédits sur 404, planche de captures, RAPPORT.md, DESIGN.md points 42 à 63.
- OG : `public/og.png` rendue depuis la page d'accueil ; à refaire si le hero change.

## Décisions
- Concept A « la nappe dressée » (voir DESIGN.md), pas de loader, pas de GL.
- Pas de formulaire ni de `mailto` (aucun e-mail connu) ; réservation = `tel:` ; page Réservation sans module.
- Adresse 8 rue de la Halle (site) et non 12-14 (siège BCE). Horaires du site (jeudi soir seul ; vendredi et samedi jusqu'à 22 h 30). Ligne « 18h00 à 23h00 » du pied du site actuel ignorée (à confirmer).
- Photos 08 et 09 (horodatées 2005) écartées ; 04 et 07 (personnes identifiables) non utilisées en phase 1. Aucune photo de plat : la carte est composée en typographie.
- Citation presse reprise telle quelle (orthographe « mezzes » du site), source déclarée « média non précisé ». Deux avis Sluurpy réels sans date en page Histoire.
- Aucune donnée fictive : aucun `placeholder: true`.
- Engine copié d'un site frère (même socle que engine.md), `Photo.astro` aussi.
