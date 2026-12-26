# ETAT · entreprise-generale-v3-d07 « Maison en coupe »

## Fait (phase 1 : structure, contenu, voix), 25/12
- Copie du socle v3, polices Gloock et Figtree (reprises de v2-d07), DESIGN.md.
- `components/Maison.astro` (dessin isométrique repris de v2-d07, sans pastilles, `data-service` par zone), `Panneau.astro`, `Mini.astro`.
- `data/parties.ts` (zones, photos, catégories, ordre), `data/reperes.ts` (un repère par service), `data/travaux.ts` (travaux et conseil par fiche).
- 20 pages ; choix d'une partie (survol, focus, toucher ; clic souris = page du service), liste qui allume la partie au défilement, devis pré-rempli (`/contact/?type=<id>`), filtre des réalisations par coupe ou boutons.
- `RangeeRealisations` : prop `couvertures`, `data-service`. `Base.astro` : « Appeler » en en-tête.
- Build + élagage OK ; controle-gabarit : 0 FAIL, 19 WARN (16 page-pauvre : fiches et services courts faute de matière, 2 phrases reprises de l'accueil = résumés, inclus et zone, 1 « devis gratuit » du sous-titre imposé par le cahier). Dernier contrôle fait après la dernière retouche (photo unique par page).

## Fait (phase 2 : signature, art direction, mouvement ; M1 sans moteur), 26/12
- Épinglage CSS de la scène `.ouverture__grille` (coupe | panneau + liste) dans `.ouverture__piste` : classe `est-epingle`
  posée par le script si `html.motion` et ≥ 900 × 700 ; scène `top: 0`, hauteur 100vh, en-tête dans le padding,
  marge négative ; piste `::after` 149 vh (capture-gabarit : 1341 px à 1440×900, positions exactes). Filet : si une
  colonne dépasse la scène, `sans-epingle` (1280×720 : coupe collante simple, panneau entier au premier écran).
- Paliers : un service par 16 % de course dans l'ordre de la liste (Rénover, Construire, Aménager). Image fixe : 0 %
  Rénovation (murs, transformation-02 via parties.ts), 50 % Extensions et annexes, 100 % Aménagements extérieurs.
  DÉCISION : le « 50 % toiture » du concept datait de l'ordre initial ; l'ordre du tour 1 de la critique l'emporte,
  la toiture tient 16-32 %. Un choix du visiteur (survol souris, focus, toucher) tient jusqu'au palier suivant.
- Une seule fonction `activer` : zone, panneau, ligne lue (`.est-lu`, aplat de la partie qui se déplie en
  background-size), disque d'aplat derrière la coupe (`data-teinte`, écho de l'étalon schaerholzbau), écho « Vos
  travaux », devis pré-rempli. Sans épinglage : la ligne au milieu de l'écran pilote tout (IO).
- ≥ 900 px : panneau en deux colonnes (photo | texte), six panneaux superposés dans une case (hauteur constante) ;
  épinglé : liste en index compact (catégorie à gauche, noms en --t-m, lignes secondaires masquées). Services en
  `titre={null} niveau="h2"` (R2 : deux niveaux de titre au premier écran).
- Panneau ouvert après un choix : se déplie du haut (clip-path 0,3 s, classe `vient`, jamais au chargement : LCP).
  Inclus marqués d'un trait de 1,5 px. Réalisations : zoom 1,03 de la photo au survol/focus.
- 390 : toucher une partie = la partie s'allume et le panneau se déplie juste dessous (remonté dans l'écran s'il est
  sous le pli) ; cible de la dalle élargie (traits invisibles de 22 px, `.cible`). Focus clavier des zones : trait
  couleur de focus 3 px.
- Décisions : pas d'entrée au défilement sous la coupe (filet M1 2,5 s, view() vide les captures) ; pas de mouvement au
  repos (outil, pas spectacle) ; pas de jauge (la ligne lue en tient lieu).
- Vérifié : capture-gabarit accueil (planche épinglage 1440 et 1024 : 5 états lisibles, 0 erreur), mesures
  1440×900 / 1366×768 épinglés (panneau, zone et dernière ligne dans l'écran), 1280×720 filet, survol, focus,
  mouvement réduit (pas d'épinglage, liste pilote la coupe), toucher 390 (dalle, toiture), aucune erreur console. Build OK.

## Fait (phase 2b : pages intérieures), 26/12
- Service (`services/[id].astro`) : en-tête teinté de la partie (fil, h1 = nom, phrase « ce que c'est » propre à la page,
  devis pré-rempli | coupe en grand, seule la partie du service en aplat) ; « Pour quels projets » (phrase propre +
  inclus, une ligne chacun) ; repère | photo (blanc) ; déroulé (appel sur Échange) ; réalisations du service (sable) ;
  fin ardoise (phrase d'appel déclinée au service, zone en étiquettes, devis pré-rempli). Le résumé du service reste
  à l'accueil (phrases copiées). Phrases nouvelles : `chapeauDe` / `projetsDe` dans `data/reperes.ts` (sans fait).
- /services/ : la phrase « pour quels projets » remplace le résumé (copie de l'accueil).
- Fiche (`realisations/[slug].astro`) : en-tête nom + service en grand (lien) | coupe mini, partie en aplat ; vue
  principale bornée à min(source, largeur_max, 1152) (plus d'agrandissement flou, salle de bain 700 px) ; le projet |
  les travaux (blanc) ; galerie en rangées de 3 au plus sans trou (2, 3, 4 = 2×2, 5 = 3 + 2 sur grille de six) ou
  Sequence (grange) ; « Avant un chantier semblable » (sable : conseil de la fiche + 3 repères du service + renvoi au
  service) ; voisines ; fin ardoise (devis pré-rempli au service). La section « service concerné » qui recopiait le
  résumé est retirée.
- Index : phrase d'aide (coupe = filtre, ordre gardé) et appel final allongé. 404 : phrase propre ajoutée.
- Premier bloc (1440 / 390, px) : accueil 2386 / 1777 ; index 1929 / 4283 ; fiche 1353-934 / 813-786, grange 451 / 521 ;
  /services/ 356 / 260 ; service 659 / 721 ; contact 356 / 288 ; 404 910 / 870 : tous diffèrent de l'accueil.
- Contrôle final (après la dernière retouche) : 0 FAIL, 11 WARN (9 page-pauvre, image-surdimensionnee de l'accueil,
  « devis gratuit » de l'accueil) ; plus aucune phrase copiée de l'accueil. Mots visibles : index 154, contact 157,
  /services/ 263, 404 50, fiches 208-239 (grange ≥ 250), services ≥ 250 sauf extensions 239 (deux inclus seulement).
- Structure R6 : service = ce que c'est, pour quels projets, déroulé, réalisations, appel présents ; questions
  fréquentes absentes (les cinq réponses de la FAQ sont générales et déjà à l'accueil : copie). Fiche = en-tête,
  contexte (une phrase de données seulement : matière absente), travaux, galerie, liées, appel présents.

## Reste (phase 2b / 3)
- controle-gabarit non relancé après la phase 2 (phase 3) ; regarder `premier-ecran-*` (la liste entre au premier
  écran à 1440) et `epinglage-trop-long` (course 149 vh attendue).
- Planches normales/réduites de l'accueil 360-768 non relues en détail (seulement mesures et captures 390 ciblées).
- Planche à deux avec l'étalon faite (disque d'aplat ajouté).

- Contact : la coupe est en tête de la colonne de coordonnées, pas collée au champ « type de travaux » (le formulaire
  du socle n'est pas réécrit) ; la partie choisie s'y allume bien (pré-remplissage `?type=`).
- Fiches toujours en WARN page-pauvre possible (textes de données d'une phrase) ; index et cartes : 9 réalisations = 4 + 4 + 1.

## Pièges
- Galerie de fiche : une règle `.a:not(.b)` en media query bat `.galerie--n` (spécificité) ; écrire `.realisation__galerie.galerie--n`.
- `PARTIES[].id` = zone du dessin (murs, toiture, dalle, annexe, interieur, terrasse), `service` = id de donnees.json.
- Panneaux masqués par `html.js .panneau:not(.est-actif)` (sans JS : les six empilés).
- Le disque `::before` de `.ouverture__colle` exige un ancêtre positionné : `relative` sous 900 px et en épinglé, sticky
  sinon (ne pas poser `position: relative` sans media query : la coupe perd son collant).
- `epingle` est lu dans `activer` dès l'appel initial : déclarer les `let` avant (TDZ sinon, script mort).

## Phase 3 (QA), 26/12
- Build, captures, contrôle : 0 FAIL, 11 WARN (justifiés dans RAPPORT.md). Retouche contact (espace). FICHE.md,
  RAPPORT.md, apercu.png écrits. Étape build terminée.

## Révision 1 (JURY-1 A_REVISER 6,65), 26/12
- Fait : liste des six services avant le panneau (index compact ≥ 900 px, 6/6 noms visibles à 1440×900, 1366×768,
  1280×720) ; nom du panneau masqué ≥ 900 px et bouton « Devis pour ces travaux » retiré ; coupe bornée à
  100svh − 17,5 rem ; 390 : panneau (texte d'abord) sous la coupe, défilement calé sur le texte ; « Vos travaux » sans
  seconde coupe, neutre tant que rien n'est choisi ; photos floues (nettete d'actifs.json brut, `data/nettete.ts`) en
  vignettes ≤ 240 px, tête terrasses en pierre bleue ; « Chantiers où ces travaux figurent » ; filtre par services des
  photos (bouton Toiture) à la teinte du service ; zones en une ligne ; repères en liste courte ; grilles 3 colonnes.
- Reste (non fait, voir REVISION-1.md) : /contact/ (coupe miniature près du champ, relief), /services/ (photo par
  service), menu 390 avec services, fiche garage sombre, déroulé (données absentes), envoi réel (socle).
- Contrôle : 0 FAIL, 13 WARN.

## Révision 2 (JURY-2 A_REVISER 6,9), 26/12
- Fait : séquence grange bornée à 500 px, tête = photo finie ; fiches ouvertes sur la photo (5fr | 7fr), coupe en
  repère 7,5 rem ; récit en deux paragraphes (`data/travaux.ts`, `recitDe`), repères du service retirés des fiches ;
  vignettes fusionnées dans « En photos », voisines complétées à 3 (vue nette) ; accueil : catégories en 3 colonnes
  ≥ 900 px (panneau 692/768 à 1366), flèche de lien, liste sous le dessin à 390, « Qui suit le chantier », un seul h2
  au bloc devis ; /services/ photo par service + fin ardoise ; /contact/ coupe 144 px sous le champ, carte sable.
- Reste : déroulé par service et envoi réel (données / socle), menu 390, teintes distinctes, détail dépliable sous
  la ligne à 390, 11 WARN page-pauvre. Contrôle : 0 FAIL, 12 WARN.

## Révision finale (revue de collection), 26/12
- Fait : 0 mot coupé (overflow-wrap normal sur les titres, liste en deux colonnes sous 1366 px, h1 de fiche borné de
  900 à 1365 px) ; toucher : choix au pointerup, focus et clic émulés ignorés, verrou 1,5 s sur le pilotage au
  défilement, détail ouvert dans la ligne active sous 900 px ; cadre de tête des fiches au ratio de la photo ; tête de
  combles = coupe zoomée + bande de vues floues ; héros sans boutons (R2). Voir REVISION-collection.md.
- Contrôle : 0 FAIL, 12 WARN. apercu.png recopié.
- Piège : la partie active se détache (translate) ; tout geste tactile sur la coupe doit choisir au pointerup.

## Révision final 2 (JURY-final2 A_REVISER 7,0), 26/12
- Fait : récits factuels en deux temps (F0), « résultat » seulement avec une vue finie, galerie 4:3 sans vignettes, tête
  combles photo éclaircie, séquence grange centrée, accueil scène centrée + course 120 vh + services en deux colonnes ≥ 1366,
  héros service avec photo, registre 390 filtres défilants, équipe en paragraphe, FAQ alignée, relief (--ombre-photo).
- Reste : panneau 390 (six noms fermés d'abord), services à deux chantiers sur 3 colonnes, état initial réduit 1024, contact.
- Contrôle : 0 FAIL, 13 WARN. Voir REVISION-final2.md.

## Révision final 3 (JURY-final3 A_REVISER 7,0), 26/12
- Fait : scène collante = h1 + intro + grille (même image au défilement 0 et en course, `--reste`), panneau photo 1fr/1fr
  (exterieur-04 pour les extérieurs), plus de pilotage au défilement sans épinglage, /services/ nom au-dessus de la photo
  (16:9, sans mini-dessin), contact 1:1 sans coupe, « Pour quels projets » 5fr/7fr, registre 390 filtres en bande (règle
  mobile déplacée après la base), duo de chantiers en 2 colonnes, « Sur les dernières photos » (combles, terrasses),
  étape Devis déclinée aux inclus.
- Reste : dessin grand avec prestations (page service), largeur_max +21 à +46 px (galerie 4:3), données null (contrainte,
  solution), photos finies des combles. Voir REVISION-final3.md.
