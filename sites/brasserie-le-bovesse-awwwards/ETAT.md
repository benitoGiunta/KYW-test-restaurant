# ETAT : Brasserie Le Bovesse, awwwards, phase 1 sur 3 (construction-1)

## Fait
- Concept « La buée » (DESIGN.md : brief, 3 concepts, Concept Card, système, plan, checklist 1 à 18 prouvée).
- Scaffold Astro, engine copié de brasserie-edgard-awwwards (reveal.ts avec le correctif des chars, index.ts sans GL), `astro.ts`, engine.css, tokens.css, site.css, polices Gloock + Host Grotesk.
- Contenu : `src/data/site.ts` (coordonnées, horaires, Noël, spécialités), `src/data/carte.ts` (12 rubriques transcrites de donnees.json, prix en nombres, typo FR), `src/lib/photos.ts` (11 photos du client, alt d'après `sujet`).
- Pages : `/`, `/carte/`, `/a-propos/` (La maison), `/reservation/`, 404. Pied : plaque 4F + KywFooter. Favicon, apple-touch, og.png (composée via Chromium).
- Build OK (`pnpm build:site sites/brasserie-le-bovesse-awwwards`, 5 pages), 0 débordement horizontal (390 et 1440, 5 pages), un h1 par page, noindex présent.

## Reste (phases 2 et 3)
- Phase 2 : le pilote « buée » (`src/motion/buee.ts` : rayon essuyé suivant le pointeur, défilement sur tactile, respiration au repos), hovers par rôle (nav, photos, liens), aperçu curseur dans l'index de la carte (`.index__ligne`) et sur la carte, `data-split`/`data-reveal` à régler (h1 en `data-split="lines" data-intro` déjà posés), menu mobile non nécessaire (nav sur une ligne), bascule éventuelle des revelations. Transition de page : store sapin déjà dans `src/motion/setup.ts` (à régler).
- Phase 3 : QA navigateur (shoot, audit, axe, clavier), LCP mobile, RAPPORT.md, points 19 et suivants, 9 à prouver.
- `.verre` (photos de clients) : ne pas retirer le voile (droit à l'image), la plage essuyée est placée par `--wx --wy --wr`.

## Décisions et pièges
- Pas de loader, pas de GL (justifié dans DESIGN.md).
- Pas de page « histoire » : aucun fait connu ; `/a-propos/` ne porte que des faits du dossier (60 à 120 mots). Aucune équipe, aucun avis, aucun chef.
- Horaires du site officiel (9 h à 23 h, minuit ven. et sam.) ; Schlouk Map (9 h à 23 h 30) et Cirkwi (8 h à 24 h) divergent : à signaler dans RAPPORT.md. GPS approximatif. Parking, accès, à emporter : « à confirmer ».
- Formulaire de réservation : `mailto:` seulement ; réservation en ligne = lien Zenchef du client.
- Les `data-reveal` sont invisibles sans défilement sous `.motion` : pour capturer, émuler `reducedMotion: 'reduce'` et forcer `loading=eager`.
- Piège CSS rencontré : `nth-of-type` dans le pied comptait la plaque (div) ; classes explicites. Prix à plusieurs variantes en `white-space: nowrap` débordaient à 390 : un `.v` nowrap par variante, conteneur flex-wrap.
