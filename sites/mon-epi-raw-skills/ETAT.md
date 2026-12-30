# ETAT · mon-epi · raw-skills · phase 2 (construction-2), 30/12/2026

## Fait en phase 2
- **R19 réparé** : `Bouche.astro` lisait `src.width`, ce qui marquait l'original comme référencé, et Astro émettait les 9 JPG sources dans `_astro/`. Il lit maintenant `src.clone.width`. Résultat : 0 JPG dans `dist/mon-epi/raw-skills/`, et `verifier-livraison.mjs` passe (« liste de livraison complète », polices 52,3 Ko).
- **Skills Emil Kowalski** installées dans `~/.claude/skills/` (emil-design-eng, improve-animations, choreograph, fix-layout-shift) depuis `emilkowalski/skills` @ 3ee2f06. Courbes et règles appliquées : voir la section « Mouvement » de DESIGN.md.
- **R10 mouvement** (`src/styles/site.css`, bloc « PHASE 2 », et 2 scripts inline dans `Base.astro`) :
  - entrée : la bouche s'ouvre par le bas (clip-path 900 ms), la voûte s'allume, la lueur rougeoie, le texte monte (80, 180, 330 puis 400 ms). Elle joue sur l'accueil, les ouvertures intérieures et la 404 ;
  - révélation au défilement « chauffe » : chaque bouche, photo de famille et gaufre sous le pli passe d'une braise sombre (brightness .42, scale 1,08, arc plus haut) à la pleine lumière, une seule fois (IntersectionObserver). La frise des années monte aussi en décalé ;
  - interaction signature « enfourner » : au survol d'un pain (accueil et carte), la pelle avance, la palette passe en braise et le manche s'allonge. Sur la scène d'accueil, la braise suit la souris (pointeur fin seulement) ;
  - transition de page entre documents (`@view-transition { navigation: auto }`) avec des éléments partagés `titre` (h1) et `bouche` (image de tête) en 560 ms. L'ancien contenu sort, puis le nouveau entre, sans superposition (vérifié sur 3 images accueil → carte). L'en-tête reste fixe ;
  - survols : 77 liens contrôlés sur les 5 pages, **0 sous 2 propriétés** (forme + couleur). Le pied KYW n'est pas touché ;
  - reduced motion : la classe `motion` n'est pas posée, `@view-transition` est dans `no-preference`, toutes les animations et transitions sont coupées. Aucune boucle infinie.
- **États** : `aria-current` sur la famille lue dans l'index de la carte (petite bouche pleine, filet braise, l'index défile vers la famille). `:focus-visible` = survol, `:active` à scale .97.
- **R17 mobile** (390×844, mesure Playwright) : sur l'accueil, logo + image (86-402) + h1 (407-550) + CTA (640-688) tiennent dans le premier écran. Sur mobile, l'étiquette « Boulangerie artisanale · Loyers, Namur » passe en bandeau suie, posé comme un linteau sous la bouche, au lieu de couvrir la photo. Aucun h1 n'est coupé, aucun débordement horizontal sur les 5 pages.
- **R16** : l'en-tête sticky porte le logo réel et le bouton « Appeler », qui fait office de CTA collant en mobile. Le numéro en grand n'apparaît qu'une fois (infos).
- Build `scripts/q.sh mon-epi-raw-skills-build node scripts/build-site.mjs sites/mon-epi-raw-skills` OK (5 pages), puis `verifier-livraison.mjs` OK.

## Reste (phase 3)
- QA navigateur complète (agent captures), R3, R4, R5, R18 mesurés, CONTROLE.md (tableau R1-R20), relecture R20, `pnpm index`.
- À regarder sur les captures :
  - la scène d'accueil à 1440 : « four » du h1 chevauche la photo, ce qui est voulu, mais il faut vérifier sa lisibilité ;
  - les pages intérieures en mobile : le CTA de fin est bas, le bouton « Appeler » de l'en-tête sert d'action du premier écran.
- La braise qui suit la souris est discrète : on peut l'accentuer si le jury ne la voit pas.

## Décisions et hypothèses
- Transition entre documents native (sans ClientRouter d'Astro) : elle n'ajoute pas de JS, et les navigateurs sans support naviguent normalement.
- La révélation ne masque jamais le contenu des photos : elle part d'un état assombri, pas invisible. Seule la frise part d'une opacité 0, et sans JS ou en reduced motion elle est visible.
- Décisions de la phase 1 inchangées : boulangerie, vendredi seul jour affirmé, JSON-LD `["Restaurant","Bakery"]`, photos écartées listées dans DESIGN.md.
