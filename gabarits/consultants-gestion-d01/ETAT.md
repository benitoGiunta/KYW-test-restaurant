# ETAT · consultants-gestion-d01 (2026-12-24)

## Fait · phase 1 (structure et contenu)
- DESIGN.md, tokens + registre.css, `components/Registre.astro`, `data/voix.ts`, toutes les pages (15).

## Fait · phase 2 (signature, états, mouvement ; détail dans DESIGN.md § Phase 2)
- Reprise après interruption : la fonction `afficher()` du registre avait disparu (ReferenceError, filtres et
  « voir les 28 » inertes dans le dist commité) ; réécrite (filtre exact, 10 lignes au repos, zébrure recalculée,
  compteur, bouton « voir les N » masqué une fois étendu ou filtré).
- Moment : filtre = transition de vue du même document, séquencée sans superposition (sortantes 0,12 s, puis
  glissement des gardées et de la section suivante, puis entrantes en fondu depuis la gauche, 28 ms par rang) ;
  compteur en un pas ; trait de surligneur sur la première ligne retenue. `clip-path` d'inscription retiré
  (texte coupé à 50 % à 390). Fiche : déroulé sous la ligne en bureau (puis ramenée dans l'écran), feuille plein
  écran à 390 (Fermer, Échap, focus piégé).
- États hover/focus par rôle, navigation « Registre (28) » sur toutes les pages, folios f° 01 à f° 05, filets
  tracés (`view-timeline`, décor seul), total FUSACQ recomposé (f° 01, surligné, libellé en sans, < h1).
- Preuves (scratchpad, non versionnées) : 1440 / 390 / reduced motion : repos 10 lignes, « cession » -> 15,
  toutes -> 10, voir les 28 -> 28, Yvelec se déplie et se referme à Échap, 0 erreur console, 0 débordement ;
  captures 0/50/100 % du filtre propres ; capture-gabarit accueil : 0 erreur.
- controle-gabarit : 0 FAIL, 11 WARN (inchangés, `controle.json` recopié). Build OK. Rien n'est commité.

## Fait · phase 2b (pages intérieures, 24/12)
- `components/TeteRegistre.astro` : tête de toutes les pages intérieures = variante « page » de la signature. Folio en
  marge (f° 06 expertises, f° 06.01-06.08 fiches, f° 07 cas, f° 08 cabinet, f° 09 contact, f° 10 proposition, f° 00
  404 ; l'accueil garde f° 01-05), h1 à droite, puis UNE ligne d'écritures surlignée chartreuse (comptes calculés au
  build : expertises/familles/opérations/cas ; famille, opérations au registre, cas, temps du déroulé ; cas par type ;
  fondation, forme, personnes, bureaux ; premier entretien « sans engagement », bureaux, téléphone ; lignes à remplir).
  Trait de surligneur à l'arrivée (`reg-surligner`, sous `html.motion`). Héros de l'accueil absent partout.
- Premier bloc (px) 1440 / 390 : accueil 840 / 1268 ; expertises 494 / 592 ; cession 363 / 390 ; évaluation 438 / 491 ;
  cas 360 / 423 ; cabinet 329 / 397 ; contact 329 / 424 ; proposition 407 / 490 ; 404 311 / 409. 0 débord, 0 erreur.
- /expertises : chaque famille est un folio (f° 06.1, 06.2 : titre et texte en marge, table à droite).
- Fiches : `Registre variante="fiche"` (colonne opération retirée, toujours la même) ; bloc « Repères » (3 lignes,
  `voix.ts` → `reperes`, matière d'exemples.json et du résumé, sans fait) pour évaluation, montage, reporting, conseil
  stratégique, transmission familiale ; texte de famille de l'aside reformulé (était copié de l'accueil).
- /etudes-de-cas : le client est le h2 dans la ligne (summary) ; l'intitulé du registre n'est plus répété dans le
  corps (phrases copiées), rôle en « Rôle du cabinet : … ». /cabinet : ligne d'équipe survolée surlignée + taquet.
  /proposition : avertissement de confidentialité en tête, au-dessus du h1. 404 : 51 mots.
- Mots visibles (controle) : cabinet 507, contact 295, accueil 374, cas 1140, expertises 335, acquisition 334,
  cession 479, conseil stratégique 331, évaluation 329, levée 329, montage 338, reporting 334, transmission 316,
  proposition 211, 404 51.
- controle-gabarit : 0 FAIL, 2 WARN (11 avant), `controle.json` recopié. Build OK. Rien n'est commité.

## WARN restants (à justifier dans RAPPORT.md)
- phrases-copiees-accueil (1) : /expertises/cession/ reprend 3 intitulés du registre visibles à l'accueil (le cahier
  veut le registre pré-filtré sur la fiche : c'est la donnée même).
- canonical-404 (1) : socle.

## Fait · phase 3 (QA, étape build, essai 1)
- En-tête 1024-1279 : nom écrasé à 0 px, corrigé dans `styles/registre.css` (« Appeler », liens insécables).
- Rebuild, capture-gabarit complet (0 erreur), controle-gabarit : 0 FAIL, 2 WARN (`qa/controle-build.json`,
  recopié dans `controle.json`). FICHE.md, RAPPORT.md, apercu.png écrits. Rien n'est commité.

## Fait · révision 1 (jury p1, 24/12)
- JURY-1.md (verdict calculé) et REVISION-1.md (27 corrections : 23 faites, 2 vérifiées sans changement, 2 non
  faites faute de donnée ou déjà en place). Repères supprimés (voix.ts), compteur de cas = lignes dépliables, filtres
  à la ligne, colonne année, rôle sous l'intitulé, f° 01 en très grand, `?operation=` filtre le registre de l'accueil,
  grille folio sur /cabinet et les fiches, jaune réservé à l'action et à la sélection.
- controle-gabarit : 0 FAIL, 3 WARN (`qa/controle-revision.json` → `controle.json`). Build OK. Rien n'est commité.

## Fait · révision final3 (25/12)
- JURY-final3.md (verdict calculé) et REVISION-final3.md : 22 corrections, 18 faites, 3 en partie, 1 non faite (F3).
  Déroulé type retiré des cas, année retirée du registre, portraits plafonnés à `--lmax`, appel unique « entretien »,
  f° 01 en bande encre, filtres avec fondu/chevron, registre à 16 px, lignes ouvrables marquées « + ».
- controle-gabarit : 0 FAIL, 10 WARN (`qa/controle-revision.json` → `controle.json`). Build OK. Rien n'est commité.

## Reste
- Rien pour la phase 3 build.

## Pièges
- Ne pas mettre de `data-motion` ni de transform sur un ancêtre du registre (fiche mobile en `position: fixed`).
- Les lignes au-delà de 10 sont masquées par `[data-sup]` avant JS, puis par `hidden` (attribut retiré par afficher()).
- Ligne surlignée au repos = la première (cahier : la 4e), pour rester visible à 390.
- Un groupe de transition de vue sans `view-transition-class` garde l'animation par défaut (0,25 s sans délai) :
  la section suivante et « voir les N » portent `reg-suite` pour suivre la séquence des lignes.
- TeteRegistre filtre les écritures nulles ou à 0 : une fiche sans opération ni cas n'affiche que sa famille.
- `.cas summary` : le h2 est le 2e enfant (les règles mobiles `span:nth-child` en dépendent).

## Fait · révision 2 (jury p2, 25/12)
- JURY-2.md (verdict calculé) et REVISION-2.md (26 corrections). Année retirée partout (consigne du cahier), 23 sous le h1,
  aucune ligne allumée au repos (citron au survol/focus/ligne ouverte), filtres en grille 2 colonnes à 390, équipe en
  fiches sous 1200 px, fiches conseil : renvois vers les étapes des autres expertises (bloc de compteurs retiré), cas :
  première phrase du résultat sur la ligne fermée et premier cas ouvert, têtes intérieures sans folio sous 860 px.
- Pièges : le résultat est coupé à la première phrase (`coupe()` dans etudes-de-cas) ; un filtre en grille étroite doit
  passer en `white-space: normal` (débord 26 px à 390 sinon).
- apercu.png à refaire (ligne active retirée du premier écran). Rien n'est commité.

## Fait · révision finale de collection (25/12)
- Détail et preuves : `REVISION-collection.md`. Accueil sans méta-discours (chapô, « Chiffre déclaré », explication
  23/28 retirés ; légende « Opérations 2026 » dans la barre du registre ; « Source : FUSACQ 2025 » gardée).
- Registre : colspan = nombre de `<col>` (4 / 3), plus de rétrécissement à l'ouverture ; première ligne retenue marquée
  d'un trait de surligneur (repos et après filtre), visible au premier écran à 1440 et 390.
- /proposition : expertises listées sous chaque famille. Fiches : résumé voisin et question du dirigeant plus doublés.
- controle-gabarit : 0 FAIL, 7 WARN (page-pauvre 6, phrases-copiees-accueil 1). Rien n'est commité.

## Fait · révision finale 2 (jury final, 25/12)
- JURY-final2.md (verdict calculé) et REVISION-final2.md (21 corrections : 17 faites, 3 en partie faute de donnée, 1 non faite).
  Panneau commun `CasRecit` (Situation, Travail du cabinet, Issue) ; surlignage sur le texte de la première ligne qui
  s'ouvre ; action unique « Demander un entretien » ; filtres en rangée défilante sous 1280 px ; équipe en 3 colonnes ;
  /proposition : facultatifs repliés ; fiches conseil : « Ce que couvre la mission ».
- controle-gabarit : 0 FAIL, 9 WARN (page-pauvre 8, phrases-copiees-accueil 1). apercu.png refait. Rien n'est commité.
- Pièges : une ligne sans cas ne doit jamais s'allumer (survol ni clic) ; le folio des têtes intérieures est retiré.
