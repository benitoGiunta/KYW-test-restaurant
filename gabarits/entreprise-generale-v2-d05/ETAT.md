# ETAT · entreprise-generale-v2-d05 « Ton sur ton »

## Phase 1 (structure et contenu) : faite
- Gabarit copié du socle, `DESIGN.md` écrit, 21 pages, build OK (`dist/gabarits/entreprise-generale-v2-d05/`), rien de commité.
- `controle-gabarit.mjs` : 0 FAIL, 27 WARN (pages sous 250 mots, « devis gratuit » et « 25 ans » présents dans les données,
  phrases du formulaire et des inclus reprises de l'accueil, image surdimensionnée).
- Teinte : `data-teinte` + `src/styles/gabarit.css` ; matières, photo principale, légendes et largeurs : `src/data/matieres.ts`.
- Composants ou fichiers ajoutés : `Vue.astro`, `data/champs.ts` (type de travaux en 4 tuiles), `src/fonts/`, recadrage `annexe-08-tuile.webp`.
- Socle touché : `Base.astro` (props `teinte`, `teintePied`, polices, Appeler en en-tête), `PiedSite.astro` (`teinte`).

## Phase 2 (signature) : faite (24/12)
- Détail dans `DESIGN.md` § Phase 2. Fichiers : `styles/gabarit.css` (bloc « Phase 2 »), `pages/index.astro` (pageswap,
  bandes tactiles, carrousel), `pages/realisations/[slug].astro` (`--vt`, flèches), `layouts/Base.astro`
  (`data-teinte-page`, pied de la dernière matière).
- Preuves (scratchpad, non versionnées) : transition figée à 0, 50, 100 % (bureau pierre et bois), bandes 390 teintées,
  reduced motion complet ; build OK ; `controle-gabarit` : 0 FAIL, 26 WARN (page-pauvre 15, cliche-metier 9, image-surdimensionnee 1, phrases-copiees-accueil 1).

## Phase 2b (pages intérieures) : faite (24/12)
- Contenu générique du métier (réécriture d'`exemples.json`, aucun fait) dans `src/data/conseils.ts` : conseil par type
  de réalisation et par service, note par matière, visite sur place, fin de chantier ; tout passé par `fr()`.
- Index : l'en-tête de groupe est la tuile de l'accueil à l'état « en-tête » (mot géant, sommaire lié des chantiers,
  photo cadrée 16/9 à droite ; empilé en 390). Fiche : mot de matière en italique au-dessus du h1 (`.fiche__mot`,
  `view-transition-name: mot-tuile`, le mot de la tuile cliquée s'y pose), note de matière, résumé des services,
  conseil du type, « Un projet proche de celui-ci ? ». Service : mot de matière, note, conseil, nuancier « Les autres
  travaux » (5 pastilles teintées). Zone : les 4 entrées en dalles de pierre bleue (deux valeurs d'une seule teinte),
  « Venir voir la maison », travaux dans la zone, siège avec téléphone, e-mail, horaires. Entreprise : « Ce que l'équipe
  construit » (6 services, résumé, matière), phrase de fin de chantier, échantillons légendés (matière + services).
  Devis : « Préparer votre demande » dans l'aparté. 404 : liens par matière + devis en action principale.
- Premier bloc mesuré (1440 / 390, reduced motion) : accueil 821 / 1348 ; index 419 / 374 ; fiche 1120 / 677 ;
  service 988 / 1293 ; zone 1291 / 1855 ; entreprise 3347 / 3281 (conteneur à liserés) ; devis 370 / 282 ; 404 707 / 721.
- Mots visibles (controle-gabarit) : voir § Mots ci-dessous.

## Reste
### Phase 3
- QA complète (captures `capture-gabarit` par lots, `controle-gabarit`), `FICHE.md`, `RAPPORT.md`, `apercu.png`.
- WARN attendus : phrases-copiees-accueil sur /devis/ (phrases du `Formulaire` du socle, présent à l'accueil) ;
  cliche-metier (faits présents dans les données).
- Retour fiche → accueil : simple passage par le crème (pas de morphose inverse, la tuile n'est nommée qu'au pageswap).

## Pièges
- Chromium sans tête saute la transition de vue entre documents une fois sur deux ou trois, au hasard (pageswap la crée,
  pagereveal la reçoit nulle) : un script de capture réessaie ; ce n'est pas un défaut du gabarit.
- Pour figer la transition : `pagereveal` → `viewTransition.ready` → `document.getAnimations()` pause + `currentTime`.
- `::view-transition-image-pair(*) { overflow: clip }` est nécessaire avec `object-fit: cover`, sinon l'ancienne photo
  déborde du groupe.
- `annexe-08` est floue : 480 px au plus ; `transformation-03` : 500 px au plus (`largeurMax`).
- Le vert « Ouvert » ne tient pas sur les teintes : il est neutralisé sous `[data-teinte]`.
- Espace insécable avant « : ? » à écrire aussi dans les `join` et les `sr-only`.

## Mots visibles par page (controle-gabarit du 24/12 après 6b : 0 FAIL, 12 WARN)
- Accueil 503 · index 428 · entreprise 366 · devis 226 · zone 214 (cible cahier 180 ; WARN page-pauvre sous 250, matière
  épuisée : 4 entrées, siège, horaires, 2 FAQ) · 404 39 puis ~57 après ajout des liens de services (build seul, non recontrôlé).
- Fiches : 264 à 308 (abords 264, bâtiment en pierre 265, annexe bois 278, terrasses 278, salle de bain 287,
  garage 295, annexe brique 302, maison baie cintrée 303, combles 308).
- Services : 319 à 394 (extensions 319, rénovation 319, toiture 325, neuf 354, intérieur 360, extérieur 394).
- WARN restants : cliche-metier 9 (faits présents dans les données), image-surdimensionnee 1 (combles, déjà là en
  phase 2), phrases-copiees-accueil 1 (/devis/ : phrases du Formulaire du socle et liste des communes), page-pauvre /zone/.

## Phase 3 (QA, étape build) : faite
- `controle-gabarit` : 0 FAIL, 12 WARN (`qa/controle-build.json`) ; FICHE.md, RAPPORT.md, apercu.png écrits ; légende doublée corrigée (`Vue.astro`).

## Révision héros (planche tour 1) : faite (24/12)
- Paire d05 / d08 : accueil ouvert sur Pierre bleue (exterieur-04, tuile la plus large), tuile Brique = exterieur-08
  (→ service Construction neuve), fond pierre au repos. Détail et preuves : `REVISION-heros.md`.
- `controle-gabarit` : 0 FAIL, 12 WARN (`qa/controle-revision.json`) ; `apercu.png` recopié.

## Phase 3 (QA, étape heros, essai 1) : faite (24/12)
- `capture-gabarit` : 21 pages, 840 captures, 0 erreur (600 s sous charge) ; `controle-gabarit` : 0 FAIL, 12 WARN
  (`qa/controle-heros.json`, mêmes WARN qu'à la révision). Aucune source modifiée, pas de rebuild.
- `apercu.png` régénéré depuis `qa/captures/accueil/1440-normal-p0.jpg` ; RAPPORT.md mis à jour ; FICHE.md inchangée
  sur le fond (déjà à jour de la révision). Rien de commité.
- La bande ardoise sous le pied KYW sur les planches pleine page est un artefact de capture (bas du pied =
  `scrollHeight`, mesuré à 1024).
