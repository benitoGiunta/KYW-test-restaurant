# ETAT : casa-mia-vedrin awwwards, fin de la phase 2 (construction-2)
## Fait (phase 1 : voir DESIGN.md ; phase 2 ci-dessous)
- Mouvement : `src/motion/{setup,idle,nappe,menu,apercu}.ts`. Pilote `--nappe` (sections nappe, bandes, pied, carré du hero, panneau du menu), repos par glissement des carreaux (1 px/s, pause hors champ), pointeur ±8 px, transition « nappe puis brique » (0,8 s / 0,85 s), intro `data-intro` (h1 en lignes, texte du hero, carré de vichy).
- Reveals déclaratifs : `data-split="lines"` sur les titres display, `data-reveal="up"` sur figures, lignes d'index et jours.
- Hovers : CTA « carreau qui se vide », traits de nav, lignes d'index décalées + aperçu photo au curseur (desktop), plats en accent, carreau de marque ; `@media (hover: hover)` + `:focus-visible` + `:active` ; pied KYW souligné au survol.
- Menu mobile (< 600 px) : `<dialog>` plein écran, aria-expanded, Tab bouclé, Échap, focus rendu (vérifié Playwright 390).
- Finitions : accents des capitales dans les masques SplitText (`.split-line` padding 0,16 em), plaque de la page La maison qui ne s'étire plus. `::selection`, focus en accent, favicons : déjà en place (phase 1).
- Contrôles Playwright (scratchpad, serveur arrêté) : 5 pages × 1440, 390, 1440 réduit : scrollWidth = viewport, 0 texte masqué dans le premier écran, aucune erreur console ni requête échouée ; aperçu visible au survol ; repos 0,095 à 0,237 % de pixels en 1,2 s.
- Build vert : `scripts/q.sh build pnpm build:site sites/casa-mia-vedrin-awwwards`.
## Reste (phase 3)
- Shoot complet + audit (agent captures) ; lire `hover.*`, `idleMotion`, `reduced`, `smallTargets`, contraste, LCP ; points 35, 36, 39, 44, 45, 47 de DESIGN.md.
- OG à composer avec la vraie police (public/og.png provisoire), RAPPORT.md final, mur de photos desktop (images 287 à 620 px).
- Vérifier à l'œil la transition (captures en cours de rideau) et le panneau du menu au bureau étroit (600 à 899 px : nav visible).
## Décisions / pièges
- Le `.nappe` porte ses carreaux sur `::before` (z-index -1, `isolation: isolate`) : toute nouvelle section nappe hérite du déroulé sans markup.
- `--nappe` vaut 1 par défaut ; seule `.motion` le met à 0 : sans JS ou en réduit, tout est dressé.
- Les éléments `data-reveal` sont `visibility: hidden` avant leur déclenchement : un `page.hover()` Playwright échoue tant qu'on n'a pas défilé à la molette.
- Arrêter le serveur par `ps -eo pid,args | grep "[s]erve.mjs …"` (le crochet évite de tuer son propre shell).
