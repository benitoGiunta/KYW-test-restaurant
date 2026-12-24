# ETAT : d05-parcelle-aux-cles

## Phase 1 (structure et contenu) : faite, build OK
- `DESIGN.md` (concept, système, wireframes, généricité) ; polices Zilla Slab 500/700 et Hanken Grotesk 400/600.
- Pages : accueil, les-etapes, realisations, services, rendez-vous, devis, 404 (`a-propos` retirée, contenu dans services).
- Données : `src/data/site.ts` (fin de fichier : `etapes`, `baie`, `avantChantier`). Composants : Cordeau, Etape,
  PhotoLegende, Avant (onglets, accordéon en mobile), Baie, Formulaire (mailto), RendezVous.
- Build : `scripts/q.sh build node scripts/build-site.mjs gabarits/entreprise-generale-d05-parcelle-aux-cles`.
- Contrôlé sur le HTML : 1 mention KYW, 1 h1, noindex, aucun lien hors base, aucun tiret long. Aucune capture faite.

## Phase 2 (signature, art direction, mouvement) : faite, build OK
- Signature `src/motion/cordeau.ts` (enregistrée dans `motion/setup.ts`) : à l'entrée de chaque `[data-etape]`, la craie
  (`.cordeau__trait`, span HTML autour du SVG) claque en scaleX 0 vers 1 (expo.out 0,15 s), vibre (sinus amorti 0,3 s,
  4 px), le fil tendu de 1 px disparaît, `--ground` passe à l'aplat de l'étape, les photos (posées de travers, y 28 px,
  ±0,7°) s'alignent. Desktop : pin 40vh (`top top`, `+=40%`). Mobile : pas de pin, déclenché à 66 % sur la ligne.
  L'étape en haut de page claque avec l'intro (sol posé d'emblée, photo hero jamais bougée). `html.sol` : sections
  d'étape transparentes sur `body { background: var(--ground) }` ; retour arrière géré (onEnterBack / onLeaveBack).
- Loader supprimé (`Loader.astro` effacé ; `runLoader` sort sans `#loader`) : hero peint au premier rendu.
- Transition de page : un cordeau claque au milieu de l'écran, l'aplat terre se referme dessus, puis se relève.
- États : nav = trait de craie scaleX au survol/focus/page courante ; bouton enfoncé au clic ; photo-lien recadrée 1,03.
- Composition desktop : 2e photo d'étape sur la colonne 8 (celle du texte) ; « Votre terrain en est là ? » en pied
  d'écran d'étape. Ouverture passée en aplat béton (terre/terre se suivaient avec l'étape 01).
- Pas de mouvement au repos (décision écrite dans DESIGN.md). `og.jpg` (og.mjs) et `favicon.svg` refaits.
- Contrôlé (capture ciblée port 4508, 1440 et 390, reduced) : claquages et sols corrects, 0 erreur console, pas de
  débordement ; reduced : lignes tracées, aplats par section, pas de `sol`. Transition et soulignement nav vus.

## Phase 3 (QA) : reste
- QA complète (agent captures), audit, LCP mobile, axe ; `apercu.png`, `FICHE.md`, `RAPPORT.md`.
- À surveiller : sur /les-etapes/ « 01 Terrassement » passe sur deux lignes en 1440 (colonne 1-6) ; en-tête mobile
  haut (nav sur deux lignes, phase 1) ; pin + Lenis à vérifier au clavier (Tab dans une étape épinglée).

## Pièges
- GSAP sur un `<rect>` SVG écrit l'attribut transform : une règle CSS `transform` le masque. D'où le span HTML.
- `.cordeau` a des marges -4px : le trait de 3px reste au centre d'une boîte de 11px.
- Mobile : la 2e photo d'une étape est masquée sur l'accueil, affichée sur /les-etapes/.
- Hero : `sizes` force la version 960 px (70 Ko) en mobile.
- Photos garage-piscine-01/02/03/04 en basse définition : garder le petit format.
- `pnpm-lock.yaml` modifié (partagé avec les gabarits frères) : au rôle clôture de le commiter. Rien n'est commité.

## Phase 3 (QA) : faite
FICHE.md, RAPPORT.md, apercu.png écrits ; audit 0 FAIL ; dist reconstruit. Rien commité (rôle clôture : gabarit, dist/gabarits/…, pnpm-lock.yaml).

## Révision 1 (JURY-1) : faite, build OK
- 11/11 corrections, détail et preuves dans `REVISION-1.md`.
- Nouveau : `src/data/images.json` (dimensions, teinte, variante 800 ; produit par sharp, script hors dépôt), variantes
  `public/photos/*-800.webp`, `neuf-03-960.webp` (hero de l'accueil) ; 6 photos recadrées (filigrane « DE »).
- Étape : props `court` et `rang` (accueil), champ `compo` et `relance` dans `etapes` ; Cordeau prend `n`.
- `avantChantier` et `apresChantier` (site.ts) ajoutent permis et aides, planning, réceptions (marqués exemple).
- Pièges : les règles `[data-compo]` ne valent qu'au-dessus de 768 px ; `.fichier input` doit rester focalisable
  (pas de `display: none`). Rien commité (rôle clôture).

## Révision 2 (JURY-2) : faite, build OK
- 10/10 corrections, détail et preuves dans `REVISION-2.md`.
- Nouveau : `src/components/Ouverture.astro` (accueil et les-etapes : titre, cordeau, photo 8 col., sommaire des étapes) ;
  `public/craie.webp` (texture du cordeau, tuile 400 px ; les filtres SVG `#craie`/`#poussiere` de Base.astro sont retirés) ;
  photo `exterieur-08` (+800) importée ; 7 photos recadrées (bandes blanches, logo vert), `images.json` mis à jour.
- Réalisations : fiches en `data-etape data-sans-pin` (cordeau.ts : claquage sans pin), type en cartouche.
- Accueil : `Etape court` montre 2 photos (étapes 02-06), la 2e masquée en mobile. FAQ : champ `illustratif`.
- Mesures : FPS mobile 56-59, LCP mobile 1,83-1,87 s (jury 2 : 1,52 s, à remesurer). Rien commité (rôle clôture).

## Révision finale (revue de collection) : faite, build OK
- 3/3 corrections et défauts communs 2 et 4 ; détail et preuves dans `REVISION-collection.md`.
- Accueil court (`index.astro` réécrit : ouverture `exterieur-08` + slot `aside` des trois métiers, cartes `.carte` en
  vignettes de 410 px, services en une ligne et zone) ; `/les-etapes/` ouvre sur `annexe-02`.
- `engagements` en `{titre, texte}` (site client mot pour mot) ; `donnees.json` à corriger par la clôture (fichier commun).
- Pièges : `.bloc__titre h2` (t-l) l'emporte sur une classe seule, d'où `.bloc__titre .fiche__titre`. Rien commité.
