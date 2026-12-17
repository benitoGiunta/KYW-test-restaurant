# ETAT.md : Sushi World Namur, awwwards, phase 1 (construction-1)

## Fait
- Scaffold Astro 5 (engine copié de la variante Bossimé, sans GL ni loader), tokens, polices Clash Display et Satoshi, `src/data/site.ts` + `carte.json` (62 lignes réelles sur 286).
- Pages : `/`, `/carte/`, `/histoire/`, `/reservation/`, 404 (« Hors rayon »). Layout statique complet, mobile 390 recomposé, aucun débordement horizontal.
- DESIGN.md (brief, 3 concepts, Concept Card, système, checklist 1 à 18). Favicon, OG, apple-touch-icon. Build : `pnpm build:site sites/sushi-world-namur-awwwards` passe, écrit `dist/sushi-world-namur/awwwards/`.
- Mesures hero (h1, média, CTA) aux 4 tailles faites (scripts du scratchpad), débordements corrigés.

## Reste (phases 2 et 3)
- Phase 2 : animation de la signature (tranches qui s'écartent, état de repos), reveals `data-split`/`data-reveal` (attributs déjà posés sur le h1), hovers d'images, transition de page affinée, idle.
- Phase 3 : QA navigateur (shoot, axe, clavier, LCP), jury, RAPPORT.md, favicon et OG revus, points 19+ de la checklist.
- Ajouter une photo par catégorie de la carte ? (CSS `.cat__photo` prête, non utilisée.)

## Décisions
- Concept « Huit pièces » (coupe de roll). Pas de loader, pas de WebGL.
- Photos 03 et 07 non utilisées (licence « pexels » à confirmer). Façade (01) utilisée sur Histoire et Réservation (provenance « à confirmer »).
- Aucune équipe, avis, presse, anecdote : le dossier n'en contient pas.
- Le décompte « huit restaurants » du site contredit la liste de sept villes du dossier : formulation « son site annonce huit restaurants » ; à signaler dans RAPPORT.md.
- Prix et Zenchef : carte commune de l'enseigne, mention « à confirmer pour Namur » sur la carte, l'accueil et la réservation.
- « Tataki Saumon snaké » : faute d'orthographe de la source gardée telle quelle (à signaler).

## Pièges
- `.display` en capitales : les mots longs (« Accompagnements ») débordent à 390 px : taille dédiée `.cat__titre`.
- Grille avec `1fr` : toujours `minmax(0, 1fr)` pour les colonnes contenant des chiffres display.
- Les images sous la flottaison sont en lazy : captures pleine page vides tant qu'on ne défile pas.
