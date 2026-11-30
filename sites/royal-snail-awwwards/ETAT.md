# ETAT (construction-2, royal-snail awwwards)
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
## Reste (phase 3)
- Shoot complet (agent captures) puis points 35, 36, 39, 44, 45, 47 par report.json ; `d-90..92` de la transition ; `idleMotion` (la dérive doit dépasser 0,05 % des pixels).
- Contraste de `.pied` muted `#a9c4c6` sur `#0a3b42` ; `.hero__nom span:nth-child(2)` ambre après SplitText à vérifier en capture.
- Premier focus du menu : « Fermer » (choix) ; à revoir si la revue préfère le premier lien.
## Décisions
- Pas de loader, pas de GL, pas de suiveur de curseur. Repos = dérive de la vue + reflet (pas d'immobilité). Aucun fictif.
