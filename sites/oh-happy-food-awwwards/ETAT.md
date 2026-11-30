# ETAT : oh-happy-food · awwwards · phase 2 (construction-2)
## Fait (phase 1)
- Brief, concept « le cercle », Concept Card, système, pages `/`, `/ateliers/`, `/a-propos/`, `/reservation/`, 404, pied + `KywFooter`, JSON-LD, OG, favicon (DESIGN.md points 1 à 18).
## Fait (phase 2)
- `src/motion/` : `setup.ts` (transition iris depuis le point de clic, 0,8 s par sens), `cercle.ts` (pilote : rotation `data-tourne`, repos `data-repos`, signature `data-signature`, ouverture `data-ouvre`), `idle.ts`, `menu.ts` (copié de bayti), `boutons.ts` (disque sous le pointeur). `start(setupMotion)` dans Base.astro.
- Reveals déclaratifs sur toutes les pages (h1 `data-intro`, titres `data-split="lines"`, blocs sans lien `data-reveal="up"`).
- Trois traitements de hover (disque, trait, quart de tour), `(hover: hover)` + `:focus-visible` + `:active`, mouvement réduit sans transition.
- Menu mobile (bouton « Menu », panneau plein écran nuit, focus piégé, Échap, retour du focus) ; nav masquée sous 48 rem.
- Pied du site passé de `<footer>` à `<section aria-label>` (le paquet KYW porte le seul `<footer>`) ; hover/focus du lien KYW souligné.
- Favicon PNG 32 px et `apple-touch-icon` 180 px (depuis `favicon.svg`), liés dans Base.astro ; `scroll-padding-inline` sur le rail des thèmes.
- Vérifications (serveur 4417, tué) : 0 erreur console ni requête échouée ; signature finie (`circle(71%)`), rotation 6 °/s ; mur ouvert et tourné au défilement ; transition vers ateliers propre (rideau caché, h1 visible) ; `scrollWidth` 390 sur les 5 pages ; menu OK ; réduit : rien de caché, rien ne bouge. Captures ciblées `.shots/aw2/` (non commitées).
- Build : `scripts/q.sh build pnpm build:site sites/oh-happy-food-awwwards` passe.
## Reste (phase 3)
- Shoot complet (agent captures), axe, clavier, LCP, contraste des états (bande vert pomme sous le texte, disque crème sur la section verte), `hover.noHoverChange`, `idleMotion`/`idleAt`, jury, sloplint, RAPPORT.md ; points 35, 45, 47 et 42 à 63.
## Décisions
- Pas de loader, pas de GL, pas de curseur suiveur. Le h1 de l'accueil est en `data-split="words"` (trois mots en `span` bloc, pas `lines`).
- La rotation des photos rondes au défilement est bornée (±90° sur toute la page, k ≤ 0,5) ; le texte ne tourne jamais.
- `data-etat="0"` sur la 404 fige la progression.
