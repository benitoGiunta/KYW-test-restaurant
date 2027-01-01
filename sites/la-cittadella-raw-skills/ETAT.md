# ETAT · la-cittadella-raw-skills · fin de phase 2 (01/01/2027)

## Fait en phase 1 (voir historique)
DIRECTION.md, DESIGN.md, PLAN-SECTIONS.md ; 4 pages + 404 ; données depuis donnees.json ; R19 de base ; build OK.

## Fait en phase 2
- **R10 mouvement** (`src/styles/site.css` bloc « Phase 2 », `src/scripts/mouvement.js`, script inline du head dans `Base.astro`) :
  - entrée « ouverture du couvercle » : charnière pointillée tracée, photo de tête soulevée (clip-path de haut en bas), onglet et drapeau, h1 monté (translate seul, pas d'opacité sur le LCP), actions ; ≤ 0,85 s ; sautée quand on arrive par transition de page (`pagereveal` → `html.arrivee`) ;
  - révélation liée à l'objet : les étiquettes « tombent et se collent » sur la boîte (IntersectionObserver, une fois ; état de départ lisible, opacité 1, donc pas de page vide en capture pleine page) ; la tranche glisse avec le défilement (`animation-timeline: view()`, Chromium) ;
  - interaction signature « Décoller le code » sur le ticket ECO-10 de l'accueil : copie presse-papiers, ticket décollé (-3°), bouton « Code copié » vert, statut `role=status` ; repli = code sélectionné ; bouton `hidden` sans JS ;
  - transition de page native `@view-transition { navigation: auto }` : h1 partagé (`view-transition-name: titre`, groupe 560 ms, ancien titre éteint en 220 ms avant l'entrée du nouveau), en-tête fixe (`entete`), page qui sort vers le haut puis entre ; mesurée : `viewTransition=true`, group(titre) 560 ms ;
  - survols : 99 liens / boutons contrôlés à 1440, 0 sous 2 propriétés (nav : barre scaleX + lift ; logo : rotation + filtre ; boutons : chanfrein clip-path interpolable à 8 points + couleur + pression scale .97 ; liens-flèche : gap + soulignement ; pied : épaisseur, décalage, gap, couleur ; étiquettes : coin décollé + redressement). Pied KYW intact.
  - reduced-motion : `html.motion` absent, 0 animation, VT coupée, étiquettes à leur inclinaison.
- **Corrections** : débordement horizontal de la carte en 390 (scrollWidth 1510 → 390 : `.menu` en `minmax(0,1fr)`) ; fond blanc de la photo 01 visible dans le héros (z-index de `.scene__pizza` isolait le multiply) + fondu radial des bords en bureau.
- **R16 mobile** : CTA collant « Commander en ligne » = action principale ; boutons pleins d'ouverture (Itinéraire, 404) passés au trait sous 720 px.
- **R17** (390×844, mesuré) : accueil, carte, maison, infos : h1 entier au-dessus du CTA, image dans le 1er écran, CTA à 784 px, aucun débordement. 404 sans image (voulu : boîte vide).
- **R19** : og:image recomposées (couvercle kraft, drapeau, titre en Bodoni, photo du dossier) par `og-composer.mjs` ; `verifier-livraison.mjs` OK ; build OK.

## Reste (phase 3)
- Captures complètes 1440/390 (agent captures), relecture R20, CONTROLE.md R1 à R22 complet.
- Mesures R3 (vide du premier écran bureau : la photo 01 est petite dans le héros, ~500 px de large ; envisager de l'agrandir), R4, R5, R8, R11 (hauteur mobile carte), R18, R22 (768 / 1280, 390 → 800 → 390).
- Vérifier la transition de page image par image dans un vrai Chromium (les captures Playwright headless ne montrent pas l'état intermédiaire).
- Skills Emil Kowalski / Refero / web-typography non téléchargées (budget) : principes appliqués de mémoire (easings, durées < 0,9 s, survols sous `hover: hover`, pression .97).

## Décisions et hypothèses
- Voir phase 1 (photos, liens de commande et réservation, téléphone national, « dès »).
- Pas d'Astro ClientRouter : transition native cross-document (aucune dépendance, pas de JS de routage) ; navigateurs sans support = navigation normale.
- Le ticket du code est la seule interaction à état ; le texte « 10 % de réduction » vient de `livraison.promo`.
