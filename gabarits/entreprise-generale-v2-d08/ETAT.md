# ETAT d08 « Calque annoté »

## Fait (phase 1 : structure, contenu, voix)
- Socle v2 copié ; `DESIGN.md` écrit ; polices IBM Plex Mono 400/500 et Sans (variable) dans `public/fonts`.
- 21 pages : accueil, réalisations (index + 9 fiches), 6 services, devis, entreprise, zone, 404.
- Composants : `PhotoReperee` (ronds, traits, cartouche), `Ouverture` (premier écran, 2 cadrages), `Reperage` (script
  d'activation, chargé par `Base`). Données des repères : `src/data/reperes.ts` ; styles : `src/styles/calque.css`.
- Build OK ; `controle-gabarit` : 0 FAIL, 27 WARN. Aucun commit.

## WARN laissés
- page-pauvre (17) : fiches et services peu documentés ; le cahier interdit de gonfler.
- phrases-copiees-accueil (8) : postes des lots (exigés sur l'accueil), zone du pied, capacités.
- cliche-metier (2) : « devis gratuit » (méthode, /devis/) et « 25 ans d'expérience » (/entreprise/), faits du client.

## Fait (phase 2 : signature, états, mouvement ; détail dans DESIGN.md § Phase 2)
- Tracé d'entrée des traits (pointillés → plein, du cartouche vers le repère, 300 ms, pas de 450 ms), numéro du
  cartouche allumé puis anneau sur le repère ; sur toutes les photos repérées, à 35 % de visibilité. 390 : pointage
  numéro + rond ; toucher un rond l'active. Ouverture recadrée en 2,5:1 (inclus visible à 1440×900).
- États : repère actif, ligne active, inclus qui glisse, survol des vignettes sans état résiduel, boutons et liens.
- Grilles basses en `animation-timeline: view()` (`data-motion="vue"`) ; ouverture (LCP) sans fondu (`trace`).
- Vérifié : captures 0/50/100 % et actif à 1440, 390 (mi-course, repos, toucher), reduced motion (traits pleins,
  0 animation) ; build OK ; `controle-gabarit` 0 FAIL, 27 WARN (mêmes qu'en phase 1). Aucun commit.

## Fait (phase 2b : pages intérieures, 24/12)
- Fiche : planches en flex à leur largeur utile (`--max` = largeurAffichee) ; les petits formats (200 px) se rangent
  à côté d'une 600 px au lieu d'une colonne vide ; relevé des planches dans la fiche technique (lien `#planche-n`,
  nombre de repères, statut par photo) ; section « Du même lot » (3 chantiers partageant un service, texte réel).
- Service : section « Les autres lots » (nomenclature mono numérotée 01-06, nom + résumé).
- Zone : deux colonnes ≥ 1024 ; texte = réponse FAQ « Où intervenez-vous ? » ; cartouche de situation (siège repère 1,
  zones A-D en mono grand corps) ; résumé de chaque service sous son nom.
- Entreprise : cartouche agrandi (dd en --t-l à ≥ 1024, filet 2 px), ligne « Source » (preuve KBO des garanties) ;
  réponse FAQ « Qui suit le chantier ? » en tête de l'équipe.
- Build OK ; `controle-gabarit` 0 FAIL, 25 WARN (page-pauvre 14, phrases-copiees 8, cliche 2, epinglage-trop-long 1).
- Mots visibles : entreprise 194 ; fiches abords 233, annexe-bois 217, annexe-brique ≥ 250, batiment-pierre 187,
  combles 225, maison-baie ≥ 250, salle-de-bain 208, garage-piscine ≥ 250, terrasses 246 ; services construction 200,
  extensions 170, extérieur 222, intérieur 205, rénovation 180, toiture 184 ; zone 163 ; index, devis, 404 sans WARN.

## Fait (phase 3 : QA, essai 1, étape build, 24/12)
- Build OK ; captures complètes (890, 90 planches, 0 erreur) ; `controle-gabarit` 0 FAIL, 25 WARN (RAPPORT.md).
- Corrigé : repères d'annexe-06 sur la fiche, notes internes des sujets filtrées, « finis », fiche technique non
  collante à 5 photos ou plus. `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits. Aucun commit.

## Pièges
- Numéros des photos secondaires : attribués de gauche à droite (traits sans croisement) ; sur les services, numéro =
  numéro du poste (sans trait).
- `cadre={4/3}` recadre et convertit les repères : un repère près d'un bord peut sortir, vérifier à 390.
- Ouverture : positions converties depuis le % de l'image 16:10 (`Ouverture.astro`) ; changer le ratio 2,5 ou la
  position `62.3%` impose de garder les deux d'accord (CSS et composant). Cartouche à 84 % du cadre.
- Le formulaire du socle n'a pas de champ fichier : la « zone de dépôt » du cahier est la phrase encadrée.
- Captures d'un état de la chorégraphie : retirer puis remettre `.trace-ok` (relance) et figer par
  `document.getAnimations()` + `currentTime` ; une animation finie sans `forwards` n'est plus listée.
- Le trait plein est caché (`opacity: 0`) sous `html.motion` tant que `.trace-ok` manque : si le script ne tourne pas,
  restent les pointillés (lisibles), jamais rien.

## Fait (révision 1, 24/12 : JURY-1 A_REVISER 6,05)
- 22 corrections traitées (détail et preuves dans `REVISION-1.md`) : légendes en container query, traits courts au seul
  repère actif, repère 1 actif par défaut et légende sous la photo (cadrage 3:1, `POS_Y` 0,55 dans Ouverture et CSS),
  repères de terrain retirés, postes par chantier (`POSTES`) et récit, typo agrandie, portraits par paires, entreprise
  (fondateur, BCE une fois, source sans date), transition de vue carte → fiche, zone de dépôt au devis, cartes de
  réalisations recomposées, accueil raccourci (2 vues, postes repliés, 6 chantiers), plan de zone SVG, photos de lot
  (`SERVICES_PLUS`), 404 « ? » sur plan, renvoi numéro → poste.
- Non fait : comparateur avant/en cours (cahier : pas d'avant/après) ; photo du fondateur et demande/solution/commune/
  année des chantiers (null, ajoutés à `client/a-demander-au-client.md`).
- Build OK ; `controle-gabarit` 0 FAIL, 26 WARN. `apercu.png` recopié. Aucun commit.

## Pièges (révision 1)
- `stroke-dasharray` du trait court dépend de `--c` posé par `Reperage.astro` après recalage : sans JS, aucun trait.
- Les vignettes à étiquette sur photo exigent `overflow: clip` sur le cadre (débordement à 360/390).
- Texte composé avec apostrophes dans un gabarit littéral imbriqué en JSX : le parseur Astro échoue ; composer dans le frontmatter.

## Fait (révision 2, 24/12 : JURY-2 A_REVISER 6,7)
- Détail et preuves : `REVISION-2.md`. Horaires : seuls les jours publiés, statut seulement si 7 jours publiés
  (`Horaires.astro`). Héros sur l'annexe finie `annexe-05` (3 repères, nom de l'ouvrage contre le repère actif, plus
  de trait), ratio lu dans `OUVERTURE.ratio`. Récits des fiches en une phrase, postes sans numéro, textes « maquette »
  retirés, entreprise recomposée (photo de chantier, équipe en 3 colonnes, registre en une ligne), « Appeler » en
  en-tête mobile (nom sur deux lignes sous 480 px), étiquettes centrées sous le repère entre 38 et 62 %.
- Build OK ; `controle-gabarit` 0 FAIL, 26 WARN (`qa/controle-revision.json`). `apercu.png` recopié. Aucun commit.
- Reste : services enrichis (déroulé, points avant devis), index des services et état actif, carte de zone réelle,
  404 photo, grand blanc des réalisations à 1024/1440, portraits appariés au bureau, lien mentions légales.

## Fait (révision de collection, 24/12 : REVUE-COLLECTION § d08)
- Détail et preuves : `REVISION-collection.md`. F0 méta-discours photo retiré (fiches, relevé, cartes de lot) ; héros sur
  `annexe-06` (cahier) avec 3 repères réannotés (structure métallique, étais, murs en blocs), section Annexes sur
  annexe-02/03 ; fiche technique collante partout (défilement interne, actions en tête) ; portraits centrés dans un
  cadre commun, par paires ; carte de zone en contours réels des provinces ; /entreprise/ : identité dite une fois,
  photo d'annexe et liste d'équipe redondante retirées ; photos groupées par `chantier` (terrasses-et-allees : 4
  chantiers titrés), « Réalisation suivante ».
- Build OK ; `controle-gabarit` 0 FAIL, 26 WARN (`qa/controle-revision.json`). `apercu.png` recopié. Aucun commit.

## Fait (révision final2, 24/12 : JURY-final2 A_REVISER 6,6)
- Détail et preuves : `REVISION-final2.md`. NOTES non sourcées et TVA retirées (capacités BCE) ; 4e repère du héros ; traits
  de rappel repère → case du cartouche calculés sur le DOM ; ronde automatique du premier écran (mouvement seulement) ;
  annexe-05 retirée de l'accueil ; réalisations avant les lots ; /entreprise/ en cartouche de plan + faits vérifiables ;
  titre « Terrasses et allées » ; rubrique active ; textes ≥ 14 px.
- Build OK ; `controle-gabarit` 0 FAIL, 28 WARN. `apercu.png` recopié. Aucun commit.
- Reste : diptyques des photos verticales, photo des services élargie, trou de /realisations/, étiquettes à 390,
  entrées garage-piscine nommées, carte de zone nommée, repères collés annexe brique, numéro réemployé sur rénovation.

## Fait (révision final3, 25/12 : JURY-final3 A_REVISER 6,75)
- Détail et preuves : `REVISION-final3.md`. Grilles pleines 3 x 2 / 3 x 3, vignettes à 2-3 repères listés sous l'image ;
  héros : ordre portique, murs, étais, assise de la baie courbe, une phrase par repère, quatre traits au repos (390 compris) ;
  section annexe à 4 vues ; phrases copiées 10 → 0 ; portraits avec légende à côté ; phases avant / en cours / terminé ;
  relevé nommé ; garage-piscine-03 ajoutée (`PHOTOS_PLUS`) ; /entreprise/ avec photo d'équipe, redite retirée ; carte nommée ;
  notes de service réécrites ; fiche technique collante à partir de 1280 seulement.
- Build OK ; `controle-gabarit` 0 FAIL, 18 WARN. `apercu.png` recopié. Aucun commit.
- Reste : 404 photo, devis (cartes orphelines, moitié droite), epinglage annexe-bois (151 vh), repères de garage-piscine-03.
