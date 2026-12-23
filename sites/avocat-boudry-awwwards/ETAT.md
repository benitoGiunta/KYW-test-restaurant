# ETAT (phase 2 terminée, 23/12/2026)
## Fait
Phase 1 : concept, DESIGN.md, 7 pages statiques, polices, favicon, og.png.
Phase 2 : module pilote `src/motion/plan.ts` (tracé bornes puis limites, cadre, pointeur, `startIdle` vide par décision), `src/motion/setup.ts` (transition « borner » sur `#curtain`, signature du plan dans l'intro, limites de section et plans réduits au défilement), survols par rôle (3 traitements, `:hover` sous `(hover: hover)`, `:focus-visible`, `:active`), reveals `data-split="lines"` sur les h2 et `data-reveal="up"` sur les registres sans lien, repli statique (variables à 1), favicon PNG 32 et apple-touch-icon 180, survol du lien KYW. Build OK. Contrôle Playwright ciblé : 0 erreur console ou requête, tracé fini à 3 s, transitions OK, 0 débordement à 390 sur 6 pages, réduit sans Lenis ni texte caché.
## Reste (phase 3)
Captures complètes (agent captures), report.json (points 35, 45), audit, jury, grep déontologie, RAPPORT.md.
## Décisions
Pas de loader, pas de GL, pas de suiveur de curseur, pas de menu mobile (4 liens visibles à 390), repos immobile. Voir DESIGN.md § Mouvement.
## Pièges
Les limites et les h2 sous la ligne de flottaison n'apparaissent qu'au défilement : une capture pleine page sans défilement les montre absentes (normal). Un autre agent occupe le port 4417 : prendre un autre port.
Commits des phases 1 et 2 en local : push refusé (branche distante en avance), non forcé ; la session mère intègre.
