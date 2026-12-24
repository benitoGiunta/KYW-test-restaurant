# ETAT · consultants-gestion-d02 « Chemises de dossiers »

## Phase 1 (structure, contenu, voix) : FAITE (24/12/2026). Non commité.
- `DESIGN.md` écrit (concept, système, wireframes, consignes). Build OK : `dist/gabarits/consultants-gestion-d02/` (15 pages).
- `controle-gabarit` : 0 FAIL, 7 WARN.
  - page-pauvre ×5 (conseil stratégique, évaluation, montage, reporting, transmission familiale : 219 à 245 mots) : matière limitée, admis par le cahier.
  - phrases-copiees-accueil ×2 : /etudes-de-cas reprend les dossiers (titres, textes du dossier Synaco ouvert à l'accueil) ; /expertises/cession reprend les secteurs des onglets (« tels quels »).
- Fichiers propres au gabarit : `src/data/voix.ts` (toute la voix, ordre du tiroir, nombres annoncés contrôlés au build),
  `src/styles/d02.css`, `components/{Tiroir,Chemise,Dossier,Registre,Appels,Portrait}.astro`, `data/navigation.ts`
  (action d'en-tête = entretien V1), polices dans `public/fonts/` (chiffres exclus de Geist Mono : zéro barré).
- h1 = consigne de la critique (« Transmission et levée de fonds à Namur : neuf dossiers »), pas celui du cahier.

## Signature : état actuel (base de la phase 2)
- Tiroir 2D : `li.chemise` absolus (`--i`, `--pas`, `--onglet`, `--devant`), géométrie en colonne unique sous 30rem de tiroir,
  en quinconce au-dessus. Yvelec a `.est-souleve` au repos ; survol, focus et dossier ouvert = `translate: 0 -8px` + accent.
- Clic : `<dialog class="fenetre" data-fenetre="<id>">` (précédent, suivant, Échap, retour du focus : vérifiés). Sans JS,
  l'onglet mène à `/etudes-de-cas/#<id>`.

## Reste
- Phase 2 : bascule de la chemise (rotateX sur le bord bas) puis View Transition vers la chemise à plat ; aucun texte
  d'onglet sous transformation 3D au repos ; reduced motion sans bascule. Capture 0/50/100 %.
  Piste de soin : parois du tiroir en profondeur, façade et étiquette, bandes d'accent visibles autour de la chemise soulevée.
- Phase 2b : pages intérieures (chemise comme variante de signature) ; boutons de la fenêtre sur deux lignes à 390.
- Phase 3 : captures complètes, `apercu.png`, `FICHE.md`, `RAPPORT.md`.

## Pièges
- `.liste-expertises > li` (le déroulé imbriqué est aussi une liste).
- Onglets en quinconce : largeur 46 % (au-delà ils se chevauchent) ; `--onglet` ≤ 2 × `--pas` − 8 px.
