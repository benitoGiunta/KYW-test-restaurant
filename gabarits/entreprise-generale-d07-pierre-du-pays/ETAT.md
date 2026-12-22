# ETAT · entreprise-generale-d07-pierre-du-pays

## Phase 1 (structure et contenu) : faite
- `DESIGN.md` écrit (concept, palette, typo, wireframes, généricité).
- Pages : accueil, /realisations/ + 7 fiches, /savoir-faire/ (triptyque + 3 sections), /entreprise/, /rendez-vous/
  (formulaire mailto, `?detail=brique|pierre-bleue|bois` présélectionne), 404 (mur de brique).
- Données : `src/data/site.ts` (bloc d07 à la fin : `matieres`, `matieresVues`, `textes`). Pastille « exemple » via
  `components/Exemple.astro`.
- Photos : `photos/plein/<nom>-960|1600.webp` (960 px <= 80 Ko), `photos/detail/` (3 détails 4:5 + mur). Polices Erode
  400/400i et Supreme 400/500 dans `public/fonts/`.
- Bande de matières fonctionnelle : boutons aria-pressed, 3 calques en fondu CSS 0,9 s, onglets sous la photo <= 1023 px.
- Loader retiré du layout (hero peint au premier rendu). Aucun `data-split` ; `data-reveal="fade"` sur les photos
  sous la ligne de flottaison seulement.

## Phase 2 (signature, art direction, mouvement) : faite, build OK (13 pages)
- Détail des choix dans `DESIGN.md` (section « Mouvement, détail (phase 2) »).
- Signature : fondu par-dessus (nouvelle façade au-dessus, l'ancienne retirée après 0,9 s), attente de `decode()`,
  annulation des choix périmés (`pages/index.astro`) ; filet brique qui se pose, survol/focus qui annonce le filet,
  vignettes non choisies en gris en desktop ; fondu de la vignette et du texte à 390 px après un premier choix.
- États hover/focus/actif par rôle (`styles/base.css`) : tous les `:hover` sous `@media (hover: hover)` et doublés en
  `:focus-visible` ; réalisations : la photo fond vers une seconde vue du chantier (`.seconde`, prop `class` ajoutée
  à `components/Photo.astro`).
- Transition de page : fondu au travers de la pierre bleue (`motion/setup.ts`, `setTransition`), plus de rideau.
- Retirés : bouton Rendez-vous de la façade (doublon de l'en-tête), suiveur de curseur (`#cursor`) du layout.
- Vérifié par captures ciblées (port 4512) : 1440, 1280, 1024, 390 ; mi-fondu 1.00/0.00/0.50 (pas de creux) ;
  clavier (Entrée sur un bouton) ; reduced motion instantané ; transition (rideau à 300 ms, caché à l'arrivée) ;
  survol d'une rangée de réalisations ; 0 erreur console ; aucun débordement horizontal (scrollWidth = largeur).
- Planche étalon belgradearbor / accueil 1440 faite : la façade tient l'écran, interface muette, bande en retenue.

## Reste
- Phase 3 : QA complète (audit, axe, LCP mobile, CLS, clavier sur toutes les pages), apercu.png, FICHE.md, RAPPORT.md.
- À regarder en phase 3 : le hover de rangée charge une seconde photo par réalisation (lazy) : vérifier le poids de
  /realisations/ ; `report.hover.colorOnly` peut citer les boutons (inversion en fondu = traitement voulu) ;
  `idleMotion: false` attendu (décision écrite).

## Pièges et points à vérifier à l'écran
- Bande à 1024-1440 px et hauteur <= 800 : la colonne de texte est étroite (phrase masquée sous 1280 px ou 820 px de
  haut) ; vérifier qu'aucune case ne déborde.
- Cadrage de neuf-01 dans la façade large (`position` dans `matieres`) : l'arche doit rester visible.
- La case Pierre bleue montre la façade neuf-03 (maison brique, encadrement en pierre bleue selon la critique des
  directions) mais renvoie à la réalisation « abords » d'où vient le détail ; matériau à confirmer par le client.
- `matieresVues` est une lecture des photos, sous la pastille « exemple » de la fiche ou du titre.
- Les photos gardent le filigrane de l'entreprise sur certaines vues ; droits à demander avant mise en ligne réelle.

## Phase 3 (QA) : faite
- Corrections, apercu.png, FICHE.md, RAPPORT.md. Rien de bloquant.

## Révision 1 (JURY-1) : faite, build OK (13 pages)
- Détail et preuves : `REVISION-1.md`. 8 corrections sur 8 traitées (F1 photos nettoyées, F2 ×5, F3 ×2).
- Signature sortie dans `components/Matieres.astro` (accueil + savoir-faire `page`) ; `ficheExemple`, `delaiReponse`,
  `dureesEtapes`, `assurances` ajoutés à la fin du bloc d07 de `src/data/site.ts` (tous marqués exemple / à confirmer).
- Photos transformation-*, garage-piscine-05/06/08, sanitaire-04/05/06/08 recadrées au vif (originaux dans
  `data/portfolio-entreprise-generale/client/photos/`).
- Reste : jury 2.

## Révision 2 (JURY-2) : faite, build OK (13 pages)
- Détail et preuves : `REVISION-2.md`. 13 corrections sur 13 traitées (F1 ×3, F2 ×8, F3 ×2) ; LCP savoir-faire et FPS
  de la fiche non remesurés (jury 3).
- Bande (bureau) en `subgrid` ; `--t-affiche` dans tokens ; savoir-faire ouvre sur un triptyque de détails
  (`photos/detail/<id>-grand-480|960.webp`) au lieu de `<Matieres page />` ; `ficheExemple` sans commune ni année ;
  photos `autre_chantier` dans les données ; bloc CSS « Révision 2 » à la fin de `styles/base.css`.
- `photos/detail/mur.webp` n'est plus utilisé (404 sur le détail brique).
- Reste : jury 3.

## Révision finale (revue de collection) : faite, build OK (13 pages)
- Détail et preuves : `REVISION-collection.md`. F1 ×1, F2 ×3, défaut commun 2, F3 ×1 faits.
- Ouverture sur « Pierre bleue » (`exterieur-03`, 1920) ; ordre des matières : pierre bleue, brique, bois (aussi sur
  savoir-faire). Projet d'accueil : maison en brique avec `neuf-07`. Variantes `-1920` et `srcsetPlein()`/`sizesFacade`
  dans `src/data/site.ts`. `engagements` en `{ titre, texte }`. `ficheExemple` avec commune, année, contrainte.
- Reste : `client/donnees.json` (engagements) à corriger par la session mère ; planches de collection à refaire.
