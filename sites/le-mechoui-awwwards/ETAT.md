# ETAT : le-mechoui-awwwards, construction-1 (phase 1 sur 3)
## Fait
- Brief, 3 concepts notés, choix « La broche » (mashwi), Concept Card, système (palette, typo, grille, plan, hover, repos), checklist 1 à 18 dans DESIGN.md.
- Scaffold Astro, engine verbatim (sans GL), tokens.css/engine.css/site.css, Base.astro (head complet, JSON-LD Restaurant, noindex, KywFooter), Header, Pied.
- Contenu `src/data/site.ts` + `carte.json` (59 plats). Pages : `/`, `/carte/`, `/a-propos/`, `/reservation/`, 404. Build OK (`dist/le-mechoui/awwwards/`).
- Mesures 1440/1280/1024/390 : pas de défilement horizontal, h1 et CTA dans le cadre ; captures rapides accueil et carte relues.
## Reste (phases 2 et 3)
- Phase 2 : animations (pique tracée au scroll, pièces enfilées, losange au repos, rideau harissa via setTransition, hovers décrits dans DESIGN.md), reveals `data-split`/`data-reveal` sur les titres.
- Phase 3 : QA navigateur complète (shoot/audit), OG `public/og.png` (og.mjs, référencée mais absente), vérifier le bandeau lazy, mobile 390 recomposition fine, points 42 à 63.
- Moins de vide dans le hero mobile (grand espace entre titre et texte) ; contraste du texte `.note` à re-mesurer.
## Décisions
- Pas de loader, pas de GL. Pas de photo stock (bandeau Takeaway marqué placeholder). /a-propos/ plutôt que /histoire/ (aucune histoire connue).
- Réservation : tel + commande Takeaway ; pas de mailto (aucun e-mail).
- Nav mobile : « À propos » masqué dans l'en-tête (présent au pied).
