# ETAT : themis-ambre awwwards

## Fait (phase 1, construction-1)
- Concept « Au confluent », DESIGN.md, `src/data/site.ts`, pages /, matieres, cabinet, honoraires, rendez-vous, mentions, 404.
- Polices, favicons, OG, build vert (`dist/themis-ambre/awwwards/`).
- Mesure 1440, 1280, 1024, 390 : pas de débordement ni de requête en échec ; hero : CTA visibles.

## Reste (phases 2 et 3)
- Motion : `src/motion/setup.ts` ne branche que le menu. À faire : tracé des `[data-lit]`, rideau (`#curtain .curtain__panel`), révélations (`data-split` déjà posé sur les h1), survols.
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
