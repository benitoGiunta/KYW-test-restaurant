# ETAT : parfums-d-asie-awwwards, construction-1

## Fait
- Brief, 3 concepts, Concept Card, système, checklist 1 à 18 : DESIGN.md.
- Scaffold (package.json, astro.config, tsconfig), engine verbatim (engine.md sans lignes GL, astro.ts d'astro.md), tokens.css, engine.css.
- Contenu : src/data/site.ts + plats.ts (116 plats réels, 8 familles, prix de donnees.json), menus, lunch, horaires, 7 photos de salle (08 exclue : visages).
- Pages : /, /carte/, /a-propos/, /reservation/, 404 ; Base, Header, Pied, Photo ; favicon, og.png (capture du hero), robots.txt, JSON-LD Restaurant.
- Build OK ; mesures 1440/1280/1024/390 : pas de débordement horizontal, h1 et CTA du hero visibles.

## Reste (phases 2 et 3)
- Phase 2 : odomètre du hero (repos 4 s), hover plat, rideau fuchsia (setTransition), révélations data-split/data-reveal ; setupMotion est vide.
- Phase 3 : QA navigateur complète (captures, axe, clavier, reduced motion), RAPPORT.md, points 19+ de la checklist.
- og.png est une capture du hero statique : à refaire si le hero change.

## Décisions et pièges
- Pas de loader ni de GL (DESIGN.md).
- « 116 plats, 116 numéros » : numérotation 01 à 104 avec variantes A/B ; le décompte vient de donnees.json.
- Familles nommées d'après dossier.md (donnees.json : categorie null). Chop suey rangé dans « Légumes » comme la source.
- Lien commande en ligne (parfumsdasie-namur.be) non repris : « à confirmer ». Avis Tripadvisor / Guru non repris (écart fort).
- Photos 750 px : seul le hero (1920 px) est plein cadre.
