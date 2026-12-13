# ETAT : bos-taurus-awwwards, fin de la phase 1 (construction-1)

## Fait
- Brief, 3 concepts, Concept Card (le herd-book, verbe « poinçonner »), système complet dans `DESIGN.md`.
- Scaffold Astro + engine (copie du socle sans GL), `tokens.css` (valeurs propres), `engine.css` (défaut), `site.css`, polices (Big Shoulders 900, Schibsted Grotesk variable), 17 photos du client en `src/assets/photos/`.
- Contenu réel dans `src/data/site.ts` (carte complète, registre des provenances, horaires, règles). Aucun contenu fictif.
- 5 pages statiques : `/`, `/carte/`, `/histoire/` (« La maison »), `/reservation/`, 404. Build OK (`pnpm build:site`), 5 pages, sortie `dist/bos-taurus/awwwards/`.
- Mesures hero (1440×900, 1280×720, 1024×768, 390×844) : h1, CTA et photo placés, CTA dans le premier écran.

## Reste (phases 2 et 3)
- Phase 2 : `src/motion/setup.ts` est vide. À faire : poinçon des boucles du registre (signature), transition rideau sang de bœuf, reveals, aperçu photo suivant le curseur sur la carte (vignettes au toucher), hover, état de repos, menu mobile non nécessaire (3 liens).
- `pnpm index`, commit de `dist/` et publication : non faits (hors phase 1).
- OG : image provisoire (photo + trait) à recomposer avec le mot ; favicon à affiner.
- QA navigateur complète, audit axe/contraste, LCP : non faits. Piège connu : `scrollWidth` dépasse de 38 px à 390 px alors qu'aucun élément ne dépasse (probablement le rideau ou un fixed) : à vérifier.
- Cuts à vérifier visuellement : hero 1280×720 (photo 2:1), titres collants de la carte, `RAPPORT.md` (à écrire en phase 3).

## Décisions
- Pas de loader ni de GL (restaurant du soir, la photo porte l'image).
- Équipe non montrée (photos 12 et 17 sans identités) ; page « La maison » dit ce qui n'est pas connu au lieu d'inventer.
- Fond sombre dérivé de la salle plutôt que crème : justifié dans DESIGN.md.
- Note Google non affichée (source à confirmer). Règles « addition pour 23 h 30 » reprises telles qu'affichées par le client (le restaurant ferme à 22 h : donnée du client, à ne pas corriger).
