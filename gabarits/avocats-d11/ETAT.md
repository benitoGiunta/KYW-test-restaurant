# avocats-d11 « Panneau de roulage » : état (23/12/2026, fin de phase 2)

## Fait (phase 1)
- DESIGN.md (Concept Card, système, wireframes, écarts assumés), copie du socle, polices auto-hébergées (Big Shoulders Display 800/900, Barlow 400/600 ; @font-face dans Base.astro). Loader retiré, favicon refait.
- Signature : `components/Panneau.astro` (9 messages, trame de points par masque CSS, voyants, flèches, pause, glisser, volet sous le panneau, rotation 5 s avec arrêt au survol, au focus et au clic ; liste des 9 sans JS ou en mouvement réduit). `components/Ecran.astro` : mini-panneau en tête de chaque page.
- Données : `site.ts` (fin du fichier : `messages`, `defenseurs`, `telAffiche`), texte des situations et FAQ publiées. Portrait recadré `photos/fauconval-cadre.webp` (ajouté à `dimensions`).
- Pages (18) : accueil (12 lignes), 9 `message/<slug>/`, matieres, victimes, avocats, honoraires, rendez-vous (préremplissage `?message=`), contact, mentions, 404 « Sens interdit ».
- Build OK : `scripts/q.sh build node scripts/build-site.mjs gabarits/avocats-d11`. Contrôle des liens et ancres : 0 cassé.

## Fait (phase 2, 23/12/2026)
- Moment mémorable vérifié à 1440x900, 1024 et 390 : panneau, voyants, commandes et deux boutons au premier écran ; aucun débordement, 0 erreur console (home, message, matières, 404).
- Mouvement (détail dans DESIGN.md « Mouvement réalisé ») : allumage ligne à ligne en CSS (peint au premier rendu), coupe franche + balayage 0,6 s à chaque message, volet déroulé par rangées, rideau de transition « écran de points » (`motion/setup.ts`), survols en paliers (boutons, nav), cadre du panneau jaune au survol/focus, rotation arrêtée hors écran.
- Corrections : accent É coupé par le masque de trame (lu « CITË ») → `padding-top: 0.16em` sur les lignes et pas de trame `0.038em` ; accents des titres SplitText coupés (« DEFEND ») → `.split-line-mask` avec marge haute ; aide du panneau remontée dans la rangée des commandes (une ligne de moins).
- og.jpg refait (panneau « CITÉ DEVANT LE TRIBUNAL DE POLICE ? », 1200x630).
- Planche contre jaszczuk : tient sur la composition (condensée géante sur sombre, un accent, appel visible), avec un objet propre (le panneau) au lieu d'une photo.
- Mouvement réduit : panneau fixe + liste des 9, aucune animation CSS, fondu de transition. Build OK.

## Reste
- Rien de la phase 2. À regarder en QA : la trame plus fine (0,038 em) sur écrans à DPR 1 ; LCP mobile du panneau (texte en opacité 0,14 au premier rendu, jamais 0).

## Phase 3
- QA, apercu.png, FICHE.md, RAPPORT.md. Placeholders : étapes et documents du rendez-vous (marqués « exemple »), prix du forfait « Prix non publié », permanence hors heures absente.

## Pièges
- Toute image ajoutée dans public/photos doit avoir son entrée dans `dimensions` (sinon build cassé par Photo.astro).
- Message « détention préventive » : aucune question publiée (`faq: null`), le volet ne montre que la situation.
- Les résumés de matière qui finissent par « : » sont masqués (phrase coupée sur le site source).

## Phase 3 faite (23/12/2026)
- QA corrigée, apercu.png, FICHE.md, RAPPORT.md. Audit 0 FAIL, build OK. Non commité (rôle clôture).

## Révision 1 (23/12/2026)
- JURY-1 : F1 et F2 toutes faites, F3 9 et 10 faites, F3 8 (page Avocats) non faite. Détail et preuves : `REVISION-1.md`.
- Changements : `base.css` (grille `.tri` en conteneur et `minmax(0,1fr)`, titres de colonne en `cqi`, formulaire à 100 %, survol des rangs en filet par pas + flèche, situations en condensée d'affichage), `index.astro` et `avocats.astro` (doublon « Excellence » filtré, auteurs des publications), `site.ts` (collaboratrice ×4), `honoraires/contact/mentions.astro` (contenus obligatoires), `rendez-vous.astro` (modes), `Base.astro` (titres ≤ 70).
- Build OK. Non commité (rôle clôture).
- Piège : `.tri` est désormais `container-type: inline-size` ; un enfant qui dépendrait de la largeur de son contenu pour dimensionner la grille ne le peut plus (sans effet constaté).
