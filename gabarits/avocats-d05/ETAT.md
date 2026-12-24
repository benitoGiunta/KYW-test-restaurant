# Gabarit avocats-d05 « Douze juridictions »

## Fait (phase 1, structure et contenu, 23/12/2026)
- DESIGN.md (concept, système, wireframes, test de généricité, données d'exemple).
- Pages : accueil (carte + liste + 12 fiches), matières (+ 9 fiches, 4 services), avocats, honoraires, acces, rendez-vous, mentions, 404.
- Carte SVG (`Carte.astro`, géométrie `src/data/carte.ts` depuis Natural Earth), tampons (`TamponG.astro`), distances calculées et ressorts dans `src/data/site.ts` (`juridictions`, `cabinetPoint`).
- Fiches : `Panneaux.astro` (dialog non modal, Échap, focus rendu ; sans JS par :target). Onglets publics, rendez-vous prérempli par ?juridiction / ?matiere.
- Polices auto-hébergées, photos WebP, pied KYW, noindex. Build OK : `scripts/q.sh build node scripts/build-site.mjs gabarits/avocats-d05`.
- Pas de préchargeur (Loader retiré).

## Fait (phase 2, signature et mouvement, 23/12/2026)
- `src/motion/signature.ts` : geste `imprimer()` (scale 1,3→1, rotation ±6° qui retombe à 35 %, frappe, encre 0,55→1). Accueil : point du cabinet, puis pour chaque juridiction (ordre `--i`) le filet se trace depuis Namur et le tampon frappe à l'arrivée (~1,7 s, dans le timeline `intro`), vignette « Ici » en dernier.
- Pages intérieures et 404 : tampon d'en-tête frappé à l'ouverture ; tampons des vignettes (cabinet, avocats) frappés à l'entrée à l'écran (ScrollTrigger once).
- Filet au survol/focus : tracé par `stroke-dashoffset` (`pathLength="1"` sur `.route`). Tampon enfoncé 1 px au survol, 0,96 à `:active`.
- Fiche : glisse depuis la droite (desktop) ou le bas (≤ 767 px), son tampon frappe à l'arrivée (MutationObserver sur `open`).
- Transition de page (`motion/setup.ts`) : feuille calcaire qui monte, tampon du cabinet frappé au centre (`.curtain__tampon` dans `Base.astro`), feuille qui se retire.
- Au repos : pouls lent du point du cabinet (`.carte__pouls`), en pause hors écran (IntersectionObserver).
- Reduced motion : tampons posés, filets en pointillé, fiches en fondu, pas de pouls (CSS `@media` dans base.css + branche `reduit`).
- 390 px : carte pleine largeur, tampons ×1,3 (≈ 44 px), couronnes masquées, km seul en 24 px ; légende avec gouttière.
- Correctifs : `#main { z-index: auto }` (le contexte d'empilement du moteur mettait la fiche sous l'en-tête collant) ; centre « 112 km » et mots ≥ 5 lettres réduits (`tampon__centre--long`).
- Vérifié par captures ciblées (port 4508) : intro en 4 temps, survol Arlon, fiche desktop et mobile, avocats, transition, reduced motion ; 0 erreur console, 0 débordement. Build OK.

## Reste (phase 2, à finir si un agent reprend)
- Planche contre l'étalon : regardée (frame-6) ; le titre d'accueil pourrait gagner en taille et le chapô flotte en haut de la colonne liste. Non retouché.
- Fermeture de fiche sans animation (instantanée).
- Tampon « 112 km » (Arlon) paraît pâle à 390 px sur la capture à 3 s : vérifier la fin de la frappe.
- Chevauchements de tampons à 390 px (Wavre, Namur, Huy) : légers, à juger en QA. Vignette « Ici » : photo grise.

## Phase 3
- QA navigateur, apercu.png, FICHE.md, RAPPORT.md.

## Pièges et limites
- Position du cabinet approximative (distances indicatives) ; ressorts des cours d'appel à faire relire.
- `#main` du moteur crée un contexte d'empilement : tout élément fixe placé dans la page (fiche) reste sous l'en-tête ; corrigé par `#main { z-index: auto }` (pas de calque GL ici).
- Dans un `.astro`, une regex avec `{5,}` dans une expression du gabarit casse le parseur : la mettre dans le frontmatter.
- Le filtre SVG `#encrage` est défini dans `Base.astro` (les tampons de toutes les pages le référencent).
- `scripts/q.sh` obligatoire ; ne pas commiter (rôle clôture).

## Phase 3
- QA faite (23/12/2026) : voir RAPPORT.md, FICHE.md, apercu.png. Build OK. Non commité.

## Révision 1 (23/12/2026)
- JURY-1 : F1 et F2 1 à 10 traités (détail et preuves dans REVISION-1.md) ; F3 non traités. Build OK. Non commité.
- Pièges : un tampon de carte avec `scale` CSS demande une distance entre centres d'au moins 2 × 44 × échelle (+ marge) en unités de carte, soit ≥ 116 pour ×1,3 sur mobile. Le numéro `num` de `TamponG` ne s'affiche que ≤ 767 px.
