# ETAT : le-mechoui-awwwards, construction-3 terminée (QA, 17/12/2026)
## Phase 3
Corrections et mesures : voir RAPPORT.md (og.png, cibles, hovers, LCP 2112, 0 FAIL audit). Reste : idleMotion, jury indépendant non fait, contrastNeedsReview à l'œil. Build final OK.

# Historique phase 2
## Fait (phase 1)
- Concept « La broche », Concept Card, système, pages `/`, `/carte/`, `/a-propos/`, `/reservation/`, 404, checklist 1 à 18.
## Fait (phase 2, 17/12/2026)
- Module pilote `src/motion/broche.ts` (tour de la broche : scroll + repos + vitesse + pointeur), `idle.ts`, `menu.ts`, appelés par `setup.ts`.
- Signature : pique qui perce le hero puis lettres de « Méchoui » enfilées vers l'axe ; pique tracée au scroll (`--trace`) ; blocs enfilés de leur côté de l'axe ; bandeau ouvert depuis la pique ; compteur sur les chiffres entiers vrais.
- Transition de page : rideau = la pique qui s'élargit puis se resserre (0,8 s par sens), nœud qui tourne.
- Repos : nœuds en losange (pièces et hero) qui tournent, pause hors écran.
- Menu mobile plein écran accessible (≤ 760 px), « Appeler » 44 px dans l'en-tête.
- Hovers par rôle (CTA inversé et levé, soulignés qui se retirent, lignes d'index vers la pique), `:focus-visible`, `:active`, pied KYW souligné au survol.
- Mobile : titre du hero calé en bas (plus de trou entre titre et texte), `overflow-x: clip` sur `main` et `.pied`.
- Favicons PNG 32 px et apple-touch-icon 180 px.
- Contrôles (script ciblé, `.logs/mechoui-aw2-test.log`) : 0 erreur console sur les 5 pages, 0 élément resté caché après scroll (bureau, 390, réduit), `scrollWidth` 390 partout, menu (aria-expanded, focus piégé, Échap, retour du focus, fermeture à la navigation). Build OK.
- DESIGN.md § Sur-utilisation : points 19 à 47.
## Reste (phase 3)
- Shoot/audit complet : lire `hover.noHoverChange`, `idleMotion`, `reduced.*`, contraste (45), cibles (47), skip link.
- OG `public/og.png` (référencée, absente).
- Hero desktop : la pique passe entre le « o » et le « u » ; si le jury le relève, décaler le titre (padding-left) pour la faire passer dans le « o ».
- Le chiffre « 2 à 25 € » colle (`2à` dans textContent, rendu correct avec `margin-left`) : vérifier à l'œil.
## Décisions et hypothèses
- Pas de loader, pas de GL, pas de follower (curseur natif seul).
- Le menu mobile remplace les liens de l'en-tête sous 760 px ; « Appeler » reste visible.
- Une erreur « Transition was aborted … Viewport size changed » est apparue une fois sous Playwright mobile (View Transition interrompue par la capture), non reproduite ensuite.
