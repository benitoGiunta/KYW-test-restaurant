# ETAT lunch-garden awwwards (phase 1 sur 3, construction-1)
## Fait
- Brief, 3 concepts, Concept Card, système, checklist points 1 à 18 dans DESIGN.md.
- Scaffold (engine copié d'un site frère, `astro.ts`, `engine.css`), Base.astro (head, JSON-LD, noindex, KywFooter), Header, Footer, `Regle.astro`, `Photo.astro`.
- Contenu `src/data/site.ts`, `src/lib/photos.ts` (21 photos converties ≤ 1800 px).
- 5 pages : accueil, carte, histoire, réservation (tel, lien groupes, mailto), 404. Build OK (`dist/lunch-garden/awwwards/`).
- Mesures Playwright à 1440, 1280, 1024, 390 : pas de débordement, polices chargées, aucune requête échouée.
## Reste (phases 2 et 3)
- Aucun mouvement : `motion/setup.ts` vide ; ajouter rideau de transition, curseur de la règle (scrub), reveals, hovers, repos, reduced motion.
- `public/og.png` absent (balise OG pointe dessus) : `og.mjs` après le mouvement ; apple-touch-icon facultatif.
- QA navigateur, sloplint, axe, Lighthouse, RAPPORT.md, points 42 à 63.
- `fetchpriority` du hero OK ; vérifier LCP.
## Décisions et pièges
- Établissement : Jambes (hypothèse). Téléphone du site ; l'annuaire tiers (081 30 97 72) n'est pas affiché.
- Aucun prix inventé ; aucune note ni avis (Tripadvisor 2,9 non affiché). Équipe : aucune, pas de section.
- Photos de la marque (pas de Jambes) créditées « photos : Lunch Garden » ; légendes « à confirmer » conservées dans les alt de volauvent, scampi, stoverij.
- Bande Ontbijt de la règle : dégradé sans fin, la fin du petit-déjeuner n'est pas connue.
- Photos `fenetre` et `famille` étaient identiques : une seule gardée. Images sous la flottaison paresseuses (captures pleine page vides tant qu'on ne défile pas).
- Serveur de mesure arrêté (kill du PID). Aucune modification de agents/ ni gabarits/.
