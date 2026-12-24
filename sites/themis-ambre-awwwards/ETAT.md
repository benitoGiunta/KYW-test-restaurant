# ETAT : themis-ambre awwwards

## Fait (phase 1, construction-1)
- Concept « Au confluent », DESIGN.md, `src/data/site.ts`, pages /, matieres, cabinet, honoraires, rendez-vous, mentions, 404.
- Polices, favicons, OG, build vert (`dist/themis-ambre/awwwards/`).
- Mesure 1440, 1280, 1024, 390 : pas de débordement ni de requête en échec ; hero : CTA visibles.

## Fait (phase 2, construction-2)
- `src/motion/confluent.ts` (pilote : débit du courant, ticker, pointeur, vitesse Lenis, `startIdle`) ; tracé `--trace` des `[data-lit]` (une fois à l'entrée ; pied en scrub) ; courant `.flux` le long des brins ; filet de l'en-tête (`--courant`).
- `Lit.astro` réécrit (`pathLength="1"`, prop `mode`), rideau en deux nappes + fil vif (Base.astro, setup.ts), `styles/motion.css` (3 traitements de survol, focus, `:active`, lien d'évitement, repli statique), `data-split` sur les h2 display, `data-intro` sur les h1, `data-reveal="clip"` sur les portraits, `data-parallax` sur la photo pleine.
- Contrôles Playwright (`.qa-root/verif-p2.mjs`) : 0 erreur console ni requête en échec, aucun débordement à 390 sur 7 pages, menu (aria-expanded, focus, Échap), réduit sans texte caché, transition ≈ 0,9 s, rideau caché après. Captures ciblées `.shots/p2/planche.png`. Build vert.

## Reste (phase 3)
- QA navigateur complète (axe, clavier, menu, rideau), audit, RAPPORT.md, jury.
- La grande image d'accueil est en `lazy` : elle paraît vide sur une capture pleine page sans défilement.

## Décisions et hypothèses
- Me Coline Blanquart (entrée KYN) n'apparaît pas sur le site du cabinet : ni nommée ni contactée ; à trancher par le porteur avant démarchage.
- Me Canvat : titre « Avocat » (site contradictoire). Barreau non affiché. « Droits intellectuels » apparaît peut-être aussi sur sa fiche (rcanvat.txt) : seule la matière de donnees.json est affichée.
- Portrait de Me Sohet : droits à vérifier (nom de fichier de type presse).
- Photo de salle d'audience : lieu non identifié, non attribué. Façades non utilisées (non identifiées comme le cabinet).
- Honoraires repris complets (art. 4.4 à 4.10), dont l'honoraire de résultat : le mot « succès » du grep déontologique vient de ce texte publié.
- Écartés du texte du cabinet : « meilleures chances de succès », « fort de son expérience », « moins d'énergie et moins d'argent », « experts ».
- Engine, engine.css et menu.ts copiés d'un site awwwards avocat frère.
