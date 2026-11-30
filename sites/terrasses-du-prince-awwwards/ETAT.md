# ETAT · terrasses-du-prince · awwwards · phase 1 (construction-1)

## Fait
- Brief, trois concepts notés, Concept Card, système (palette, typo, grille, plan de composition) et checklist 1 à 18 dans `DESIGN.md`. Concept retenu : **Deux services** (midi ambre, soir nuit fleurie, frise de la journée), verbe « relayer ».
- Scaffold Astro 5 : engine copié verbatim d'un site frère (sans lignes GL), `astro.ts`, `engine.css`, `tokens.css` et `site.css` aux valeurs du concept, `Base.astro` (head complet, JSON-LD Restaurant, noindex, skip link, ClientRouter, rideau), `Header`, `Footer` (+ `KywFooter`), `Journee` (frise), `Photo`.
- Contenu : `src/data/site.ts` (coordonnées, services, équipe citée, presse, extraits resto.be) et `src/data/carte.ts` (généré depuis `donnees.json` : 9 catégories, 64 plats, lunch, menus de fêtes), aucun `placeholder`.
- Pages : `/`, `/carte/`, `/histoire/`, `/reservation/`, `404`. Photos du client en webp ≤ 1800 px dans `src/assets/photos/`, servies par `<Picture>` (AVIF/WebP). Favicon SVG, `favicon-32.png`, `apple-touch-icon.png`, `og.png` composés.
- Build OK (`pnpm build:site sites/terrasses-du-prince-awwwards`, 5 pages). Mesure Playwright à 1440×900, 1280×720, 1024×768, 390×844 : aucun débordement horizontal, `.display` à gauche ≥ 20 px (seule la bande `overflow-x` voulue du mur dépasse à 390).

## Reste (phases 2 et 3)
- Phase 2 : mouvement (changement de service par clip-path, reveals/SplitText sur les `[data-split]`, rideau de transition réel dans `src/motion/setup.ts` qui est vide, hovers par rôle, repos de la frise), curseur facultatif, `src/motion/` à écrire.
- Phase 3 : QA navigateur (captures, axe, LCP, clavier, reduced motion), checklist 19 à 63 de DESIGN.md, RAPPORT.md, retouches de mise en page après vraies captures (hauteurs de bandes, photos).
- Pas encore vu en capture : la mise en page n'a été vérifiée que par mesures de rectangles.

## Décisions et pièges
- Adresse = Gembloux (pas le siège de Namur) ; téléphone `081 877 008` et e-mail du site client ; réservation = lien Tablebooker externe (pas d'iframe, pas de formulaire).
- Le chef 2026 n'est pas confirmé : l'équipe cite la presse de 2022 avec la source et « à confirmer pour 2026 ».
- Menus de fêtes : millésime « à confirmer » affiché. Avis : seulement resto.be (9,1/10, 1 410 avis, extraits du JSON-LD), pas de Google, pas de Tripadvisor.
- Le `.cat__tete` est `position: sticky` (carte) : à contrôler avec Lenis en phase 2.
- `Photo.astro` et `lib/{url,format}.ts` viennent de huile-sur-le-feu-awwwards (aucun gabarit touché).
