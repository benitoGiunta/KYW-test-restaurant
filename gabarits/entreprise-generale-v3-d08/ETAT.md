# ETAT d08 (phase 3 faite, révisions héros, 1, 2 et collection faites)

## Fait
Phase 1 : gabarit copié du socle v3, 20 pages, tokens d08, `ClicheTrait.astro`, `data/trait-annexe.ts`, `data/choix.ts`.
Phase 2 (signature, mouvement) :
- Scrub épinglé 120 vh à ≥ 1200 × 640 (genre `trait` de `motion/gsap.ts`, `data-motion="trait"` sur l'ouverture) :
  voile 0 → 0,9, tracé `stroke-dashoffset`, zone Volume et panneau à 86 %. Épaisseur recalée en unités du dessin
  par ResizeObserver (`--k`), d'où un dasharray juste. Scène centrée, tient à 1440×900, 1366×768 et 1280×720
  (dessin 247-675 à 1280×720 ; la marge basse déborde de 2 px).
- Sous 1200 px : bascule animée (voile, tracé en cascade, repères posés). Repère : cible 44 px, carré de 26 px
  (36 px ≥ 900) qui couvre moins la bande du bardage à 390.
- Mouvement réduit : photo témoin + trait côte à côte, Volume actif, panneau dessous (témoin en lazy, non chargé sinon).
- Trait : ordre du tracé (annexe d'abord), descente d'eau recalée sur la photo agrandie (segments droits), trait
  vertical sans objet (x 1740) retiré.
- Liste des services → zone au survol / focus (vue trait). Boutons : survol par inversion. Formulaire de devis en
  pleine largeur du cadre. Entrées `monte` sur la rangée et les garanties.
- Contrôle accueil : 0 FAIL, 1 WARN (cliche-metier, assumé). Captures : capture-gabarit accueil 1440/1366/390
  (planche des épinglés lisible à 0/25/50/75/100 %) et captures ciblées 0/50/100 % à 1440, 1366, 1280, bascule 1024
  et 390, réduit 1440 et 390.

Phase 2b (pages intérieures, 26/12) :
- `src/data/pages.ts` : netteté et sujets lus dans actifs.json brut, ordre du dossier, services montrés par les photos,
  lignes « inclus » citées (plus de la moitié des mots pleins, sinon rien), capacités BCE par service, conseils
  d'exemples.json par service, étape Devis du déroulé réécrite (préparer la demande, sans « devis gratuit »).
- Fiche : tête nom + service en grand (lien) ; variante `ClicheTrait fiche` sur l'annexe bardée (trait fixe, trois
  parties en photo, liste des trois services sous le dessin, survol ou focus d'un service = sa partie cerclée, CSS
  `:has`, sans script) ; photo cadrée au trait ailleurs (560 px max si floue : combles) ; « Le projet » (texte +
  autres services) ; « Les travaux réalisés » (services + lignes citées) ; Sequence.astro si ≥ 3 vues nettes en
  cours (garage-piscine, maison brique, annexe brique), sinon grille 3/2/1 ; déroulé + « Bon à savoir » ; trois
  liées (même service puis services des photos) ; appel sombre pré-rempli (?service=).
- Service : tête inchangée (trait de la seule partie ou photo encadrée) ; inclus + capacités enregistrées (preuve
  KBO) ; déroulé à étape Devis réécrite ; chantiers ; « Bon à savoir » (conseil + deux questions visibles en dl,
  plus de `<details>` fermés) ; appel « <service> : votre projet ».
- Index : phrase de préparation de la demande avant l'appel. Contact : zone en une ligne (h2 + « · »), « Préparer la
  demande » (exemples.json). 404 : services par catégories en petit sous les deux liens.
- Premier bloc (1440 / 390, mouvement réduit) : accueil 627 / 1286 ; /services/ 267 / 184 ; service 566 / 556 ;
  index 1839 / 3930 ; fiche annexe 1103 / 648 ; fiche garage 1013 / 447 ; contact 1128 / 1556 ; 404 658 / 690.
  Aucun débord, aucune erreur de page.
- Mots visibles (controle-gabarit) : services 187-235 (extensions 198, toiture 187, rénovation 206, extérieur 231,
  intérieur 235, neuf ≥ 173 avant ajouts) ; fiches 153-212 (annexe brique et garage 167 avant ajout du déroulé) ;
  index 135 ; contact ≥ 120. Contrôle (accueil, contact, 6 fiches) : 0 FAIL ; WARN page-pauvre (matière du
  dossier épuisée : textes de 26 à 90 caractères par réalisation), phrases-copiees-accueil contact (notes du
  formulaire du socle, irréductibles), cliche-metier (assumé).
- R6 : fiche = tête, contexte, travaux, galerie (séquence ou grille), déroulé, liées, appel : toutes présentes ;
  caractéristiques (commune, année, surface) absentes des données, non affichées. Service = ce que c'est, pour quels
  travaux, déroulé, chantiers, questions (filtrées : 0 à 2 selon le service), appel décliné : présentes.

## Phase 3 (QA, essai 1)
Build, élagage, capture-gabarit (20 pages), controle-gabarit 0 FAIL / 16 WARN (justifiés dans RAPPORT.md).
Index des services : étape Devis réécrite. FICHE.md, RAPPORT.md, apercu.png écrits.

## Pièges
- La partie « revue en photo » est un trou `evenodd` dans le voile SVG : aucune copie de l'image (le témoin du
  mouvement réduit est la seule seconde `<img>`, `display: none` + lazy hors de ce cas).
- Appel en en-tête : prop `appeler` ajoutée dans `layouts/Base.astro` (V2 n'est pas essentiel V1/V3).
- WARN cliche-metier : « devis gratuit » vient du cahier (sous-titre imposé) et des données (methode, faq).
- Une entrée `data-motion` sur le cadre du formulaire le masque (autoAlpha) : FAIL `formulaire-envoi-rempli`.
- L'API du cliché est posée sur l'élément (`el.cliche = { vue, activer, fin }`) par le script du composant ; le
  moteur GSAP s'en sert (chargé après). En mode scrub, la bascule est cachée et Échap ne fait rien.
- Fiche : les `<details>` fermés de Faq.astro ne comptent pas au contrôle et cachent du contenu (règle 4) : questions
  rendues en `dl` visible sur les pages service.

## Révision héros (planche tour 1, 26/12/2026) — voir REVISION-heros.md
- Repos de ClicheTrait coupé à 51 % (photo à gauche, schéma à droite, filet à la coupe) : type de héros rendu = schéma,
  conforme à la matrice (aucun champ du cahier changé ; matrice-diversite 0 FAIL / 0 WARN).
- Scrub et bascule : la coupe glisse à 0 au lieu du voile + tracé. Mouvement réduit inchangé.
- controle-gabarit : 20 pages, 0 FAIL, 16 WARN (inchangés). apercu.png recopié.

## QA étape héros (26/12, essai 1)
capture-gabarit (20 pages, 0 erreur) ; ligne « Vérifiable sur KBO… » retirée des pages service (méta-discours) ;
rebuild + élagage ; controle-gabarit 0 FAIL / 16 WARN (`qa/controle-heros.json`) ; apercu.png, FICHE.md, RAPPORT.md à jour.

## Révision 1 (JURY-1, 26/12/2026) — voir REVISION-1.md
- Plus d'épinglage : photo entière + repères au chargement, trait au clic, cartouche sous le dessin (+ autre chantier).
- /services/ en fonds alternés et cartes ; confiance de l'accueil = présence d'Eric Depasse, équipe, devis, zone.
- Suite de chantier par table ETAPES vérifiée (pages.ts) : seule garage-et-piscine garde une suite.
- Reste : largeur_max (n° 2), 404, têtes de services, exposition, envoi simulé, F3.

## Révision 2 (JURY-2, 26/12/2026) — voir REVISION-2.md
- F0 : promesse de rappel (/services/) et phrase « Le travail relève de » (fiches) retirées.
- F1 : têtes de fiche et de service = photos réelles bornées à largeur_max (duo si < 1000 px ou floue) ; trait de
  l'annexe en option sous le projet ; mouvement réduit = composition normale (témoin supprimé) ; relief R8 (plans
  décalés, filets d'intertitre, fonds alternés).
- F2 : capacités retirées, déroulé hors des fiches, légendes d'ouvrage, cartes /services/ sans bande, combles éclaircis.
- Non faits : trait de l'accueil (n° 13), repère qui fait défiler (n° 5), terrasse (n° 6), bande pâle (n° 20),
  garage-piscine-04 dans la Sequence.

## Révision finale (revue de collection, 26/12/2026) — voir REVISION-collection.md
- Héros : titre, sous-titre, « Demander un devis » (plein, #devis), « Voir les réalisations » ; la bascule du trait est
  une légende posée en haut à gauche de la photo (ClicheTrait), aucun recouvrement avec les repères à 1440/1366/390.
- Pages service : paragraphe propre par service (`presentationDu`, depuis `inclus`) ; déroulé propre par service
  (`etapesDu`, CTA sur l'échange) ; déroulé général seulement sur /services/.
- R8 : tête « à côté » (photos + plan gris projet/travaux) si les photos couvrent < 75 % de la rangée ; rangées de 1-2
  réalisations pleine largeur (`data-n`) ; galeries à colonnes = nombre de photos, vue seule à côté de l'intertitre,
  petites vues avec leur légende ; plus de trait autour des photos ; déroulé, travaux et questions en plans pleins.
- controle-gabarit : 20 pages, 0 FAIL, 18 WARN (`qa/controle-revision.json`). apercu.png recopié.
- Piège : le style scopé d'un composant (`.deroule__etape[data-astro-cid]`, 0,2,0) bat une règle de base.css de même
  classe : modifier le composant lui-même.

## Révision final 2 (JURY-final2, 26/12/2026) — voir REVISION-final2.md
- F0 : colonne « Le projet » des fiches seulement ≥ 1200 px (≥ 300 px), sinon sous les photos (mesuré 900 à 1440).
- F1 : filtre par tous les services d'un chantier (ordre des catégories) ; repères nommés sur l'annexe de la fiche ;
  projet en trois temps (`PROJET`, pages.ts) ; « Bon à savoir » retiré des fiches, un conseil distinct par service.
- F2 : variante `seule` du trait sur 3 pages service ; panneau = travaux de la partie ; plus de défilement au clic ;
  déroulé en suite verticale ; trois chantiers liés toujours.
- Reste : panneau sous la flottaison à 1366×768, photos des héros intérieur/combles/salle de bain, accueil après le héros.
- controle-gabarit : 0 FAIL, 16 WARN (`qa/controle-revision.json`).

## Révision final 3 (JURY-final3, 26/12/2026) — voir REVISION-final3.md
- F0/F1 : table `TRAVAUX` (pages.ts, une phrase par service et par chantier) ; listes /services/ en une colonne sous
  1200 px ; cartouche de l'accueil posé sur la photo ≥ 1024 px (tient à 1366×768) ; phrase de procédé remplacée ;
  couverture des combles = renovation-01 ; vues de 200 px des combles sous les travaux.
- F2 : séquence au format et à la largeur_max des vues ; garanties BCE et capacités à l'accueil, dirigeant nommé une
  fois ; annexe seulement sur la page extensions ; filtres en rangée défilante < 768 ; légende-bouton sous la photo < 640 ;
  /services/ sans sommaire, chantiers par carte ; 404 « Page introuvable ».
- Reste : trait de la maison voisine, « Copier ma demande » (socle), repère du volume sous le cartouche ouvert.
- Piège : `site.actifs` n'a pas `largeur_source` ; le format d'une photo se lit par `formatDe` (pages.ts).
