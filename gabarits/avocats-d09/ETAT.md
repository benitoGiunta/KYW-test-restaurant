# avocats-d09 « Deux portes » : état (23/12/2026, phase 2 faite)

## Fait (phase 1)
- DESIGN.md, copie du socle, `pnpm install`, Satoshi 400/500/700 (@font-face et préchargements dans `Base.astro`).
- Données : `site.ts` (bloc « Deux portes » : `portes`, `couture`, `partage`/`situationsDe`, `exemples`) ; dates relatives
  du dossier neutralisées ; pastilles 160 px et portraits 400x500 en WebP N/B ; photos inutiles retirées ; og.jpg, favicon.
- Composants : `Couture` (accueil), `Seuil` (en-tête à deux côtés de toutes les autres pages), `Pastilles`, `Formulaire`
  (5 champs, mailto, préremplissage `?public=&matiere=`), `Equipe`, `Header` (bascule de public, menu < 1180 px), `Footer`.
- 18 pages : accueil, particuliers, entreprises, 9 matières, avocats, honoraires, exposer-votre-situation, contact,
  mentions, 404. Loader retiré.
- Couture : état statique (Responsabilité médicale ouverte côté entreprise), clic, flèches gauche/droite, aria-live ;
  sans JS les deux textes de chaque matière sont visibles.
- Build OK : `scripts/q.sh d09-build node scripts/build-site.mjs gabarits/avocats-d09`. Contrôle statique sur `dist` :
  un h1 par page, liens et ancres valides, signature sur les 18 pages.

## Fait (phase 2, 23/12/2026)
- Couture à la main (`src/motion/couture.ts`) : Draggable (x, déclencheur `.fil__nom`, bornes recalculées à la pression,
  lâché = position la plus proche parmi particulier / centre / entreprise), déplacement Flip, texte qui sort de l'étiquette
  (glisse depuis la couture) et pastilles qui partent du centre de l'étiquette. Clic et flèches passent par `aller()` /
  `basculer()` (script de `Couture.astro`). Vérifié à 1440 : glisser -260 px pose Assurances côté particulier, 0 erreur.
- Structure : `.fil__rail` porte la position CSS (`translate` par `data-etat`), GSAP n'anime que `.fil__etiq` dedans.
- Moitiés à 64 % : `@property --split` sur `.portes__tetes` (≥ 900 px, `:has(:hover, :focus-within)`), sans JS ; les
  têtes gardent 50/50 et leur intro est bornée à 36vw : aucune rangée ne saute. La couture, dessous, reste au milieu
  (décision : ses textes ne tiennent pas dans 36 %).
- Entrée (CSS, `.motion`, fill backwards, rien de caché au premier rendu) : fil soufre pointillé cousu de haut en bas
  (`coudre`) sur la ligne de partage, étiquettes qui se posent en cascade (`poser`, propriété `scale`). Même mécanique sur
  chaque `Seuil` des pages intérieures (fil + étiquette). Repos : immobile (décision DESIGN).
- Transitions (`src/motion/setup.ts`) : rideau à deux battants (craie depuis la gauche, pétrole depuis la droite) ; vers
  /particuliers/ ou /entreprises/ seul le battant du parcours ferme la largeur, ailleurs les deux se rejoignent au milieu.
  Reduced motion : transition fondue du moteur.
- Formulaire : la face suit le public choisi (`face--entreprise` = pétrole), transition de fond 0,45 s.
- Corrigés : espace double dans « Exposer votre situation » (gap du bouton), puce « ◦ » des pastilles, étiquette du Seuil
  sur le h1 de /entreprises/ à 390 et 820 px (padding de la pile), texte « pas d'avocat désigné » retiré de la couture,
  bordure de la pastille « Sur la couture » retirée (passe « retire un accessoire »).
- `theme-color` par parcours : déjà posé dans Base.astro (vérifié #12464F sur /entreprises/).
- Planche à deux avec l'étalon octopuslegacy : deux options de même poids, plus lisibles que l'étalon ; tient.
- Build OK. Reduced motion vérifié à 1024 (clic, aucun mouvement, texte en fondu).

## Reste (phase 3)
- Shoot complet (agent captures) : clavier sur les étiquettes, axe, LCP, CLS ; vérifier que la couture tient dans 900 px
  de haut à 1440 (Construction finit vers 860 px) et à 1280.
- Le pas de la ligne de partage entre têtes (64/36 %) et couture (50 %) au survol : à juger sur capture de survol.

## Phase 3
- FICHE.md, RAPPORT.md, apercu.png. Exemples affichés : conditions d'abonnement, langues, visio, assurance RC, étapes et
  documents du premier rendez-vous.

## Pièges
- `data-etat` sur `.fil` : centre, particulier, entreprise ; le déplacement passe par la propriété `translate` (ne pas
  poser de `transform` CSS sur `.fil__etiq` si GSAP l'anime ; retirer alors la transition CSS de `translate`).
- `dimensions` (site.ts) doit suivre toute nouvelle image passée à `Photo.astro`.
- `build-site.mjs` exige le chemin relatif depuis la racine.
- GSAP lit `translate`/`scale` CSS et les intègre à sa transform : ne jamais animer par GSAP un élément positionné par
  ces propriétés (d'où `.fil__rail`). `isDragging` est faux dans `onRelease` : drapeau `tire` posé à `onDragStart`.

## Phase 3 faite (23/12/2026)
Corrections QA, apercu.png, FICHE.md, RAPPORT.md. Build OK, audit 0 FAIL, axe 0. Rien ne reste hormis les limites de FICHE.md.
