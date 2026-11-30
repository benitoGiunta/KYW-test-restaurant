# ETAT (construction-3 terminée, royal-snail awwwards)
## Fait (phase 1)
- Brief, concepts, Concept Card, système, checklist 1 à 18 ; scaffold, engine verbatim sans GL ni loader, 5 pages, OG, favicon (voir DESIGN.md).
## Fait (phase 2)
- Pilote `src/motion/hublot.ts` + `src/motion/idle.ts` : iris d'ouverture de chaque hublot (opercule bleu piscine masqué par `--iris`), vue qui glisse avec le regard et au repos, reflet ambré qui tourne sur l'anneau (dans `.hublot__orbite` à `overflow: clip`, sinon débordement à 390 px), escargot du pied tourné au scrub.
- Rideau : iris depuis le point de clic, ouverture par masque radial depuis le centre (`setup.ts`).
- CTA : iris de couleur depuis le point d'entrée du pointeur ; hovers sous `(hover: hover)`, `:focus-visible`, `:active` ; `::selection` ambre ; lien du pied KYW souligné au survol.
- CTA sur laque corrigés (flamme vraie + encre ; survol encre).
- Menu mobile sous 900 px (`Header.astro`, `motion/menu.ts`) : aria-expanded, plein écran, focus piégé, Échap, retour du focus, iris depuis le bouton.
- `data-reveal` retiré du hublot du hero (LCP : la photo reste peinte, l'opercule s'ouvre au-dessus).
- Contrôles ciblés (Playwright, port 4472) : 0 erreur JS ; iris ouvert à 3 s ; repos mesuré ; rideau couvrant à 450 ms ; 390 px `scrollWidth` = fenêtre sur 5 pages ; réduit : ni `.motion`, ni Lenis, ni opercule, 0 texte caché.
- Build OK (`scripts/q.sh rs-aw2-build pnpm build:site sites/royal-snail-awwwards`). DESIGN.md points 19 à 47.
## Fait (phase 3)
- Captures ciblées par page, audit 0 FAIL / 1 WARN ; corrections : descriptions, cibles 44 px, survols ; RAPPORT.md écrit. Build final OK.
## Reste
- Critique jury indépendant (non lancé, pas d'outil Agent) ; settledMs null à trancher ; retrait d'un accessoire non fait.
## Pièges
- La « 404 » de shoot sous base est la réponse brute de serve.mjs : capturer 404.html. Ne pas rebuild pendant un shoot.
