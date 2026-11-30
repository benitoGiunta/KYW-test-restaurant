# ETAT (construction-1, royal-snail awwwards)
## Fait
- Brief, 3 concepts, Concept Card, système, checklist 1 à 18 dans DESIGN.md ; RAPPORT.md.
- Scaffold Astro, engine verbatim (copié du socle de huile-sur-le-feu-awwwards, sans GL ni loader), polices Gloock + Figtree, tokens, `site.ts`, 5 pages (accueil, carte, histoire `/histoire/`, réservation, 404), Header, Footer + KywFooter, Hublot/Photo (astro:assets), favicon, OG (capture du hero).
- Build OK (`pnpm build:site sites/royal-snail-awwwards`), hero mesuré à 4 tailles, sans débordement.
## Reste (phases 2 et 3)
- Mouvement : iris d'ouverture du hublot (`data-hublot`), split du `h1` (`data-split`), reveals, hover du hublot, repos (anneau qui respire), sticky de la vignette de la carte ; menu mobile (nav inline en phase 1).
- QA navigateur : captures, axe, clavier, reduced-motion, LCP ; vérifier le contraste de `.pied` (muted `#a9c4c6` sur `#0a3b42`) ; mobile 390 à regarder en capture.
- `hero__nom span:nth-child(2)` ambre : à revoir après SplitText.
## Décisions
- Pas de loader ni de GL ; rideau = iris bleu piscine. Photos de chambres et wellness écartées (restaurant). Aucun fictif.
