# ETAT : toque-chez-vous awwwards

## Phase 1 (construction-1) : faite
Brief, concepts, Concept Card (le liseré rose de la veste), système, scaffold Astro 5, engine sans GL, 5 pages, contenu réel, build vert. Détail dans DESIGN.md.

## Phase 2 (construction-2) : faite le 01/12/2026
- Pilote `src/motion/lisere.ts` (ligne de lecture : fil tendu, pointe, étapes allumées, 404 plafonnée à 40 %), repos `src/motion/idle.ts` (couture qui court), menu `src/motion/menu.ts` (dialog), transition « fil qui tire le noir » dans `src/motion/setup.ts`.
- Reveals ajoutés : portraits (clip, intro), lignes d'index, formules (stagger 80 ms), étapes, menus, cartes, parcours, duo ; h1 et lede des pages intérieures en intro.
- Hovers : 3 traitements sous `(hover: hover)` + `:focus-visible` + `:active` ; liens texte soulignés au repos ; pied KYW souligné au survol.
- En-tête opaque, bouton « Menu » < 900 px, « Demander un devis » masqué < 600 px ; `btn--sm` 44 px.
- `favicon-32.png` et `apple-touch-icon.png` (sharp depuis `favicon.svg`).
- Build vert (`scripts/q.sh aw2-build pnpm build:site sites/toque-chez-vous-awwwards`).
- Contrôle Playwright (desktop 1440, mobile 390, réduit) : 0 erreur console ni requête échouée, 0 débordement horizontal, 0 bloc caché dans le viewport après l'intro, menu conforme (ouverture, focus piégé, Échap, retour du focus, fermeture à la navigation), étapes allumées par la pointe, `--flow` qui avance au repos.

## Reste (phase 3)
- QA complète (agent captures puis shoot) : `idleMotion`, `settledMs`, `hover.noHoverChange` (lien `aria-current` de nav : soulignement plein, le survol l'épaissit à 3 px), `reduced.*`, `smallTargets`, axe, contraste, LCP (le portrait du hero est révélé en clip à 0,15 s : vérifier que le LCP reste bon).
- OG composée avec Boska, RAPPORT.md, éventuelle réduction des polices (6 fichiers).
- Vérifier le liseré à 1024 px (ne chevauche aucun contenu) et la pointe sur les sections claires.

## Décisions et pièges
- Pas de loader, pas de GL, pas de curseur suiveur (décisions écrites dans DESIGN.md).
- Le fil est découpé par `clip-path` (pas de `scaleY`) : le motif de couture ne se déforme pas.
- `.lisere` signale `scrollWidth > clientWidth` (la pointe de 11 px dépasse un conteneur de 3 px) : sans effet sur la page (absolu, `scrollWidth` du document = fenêtre).
- Le dialog du menu est dans l'en-tête : `.top .btn` y forçait un texte clair sur rose ; corrigé par `.top .btn--solid`.
- Données : inchangées depuis la phase 1 (voir décisions de la phase 1 dans DESIGN.md § Brief).
