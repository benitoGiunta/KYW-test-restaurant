# ETAT · entreprise-generale-v3-d06 « Aplats de métier »

## Fait · phase 1 (structure et contenu)
- Gabarit copié du socle v3, polices locales (Literata, Work Sans), jetons et `theme.css`.
- Accueil : `Aplats.astro` (3 aplats sticky CSS), rangée de 6, `Engagements.astro`, devis (formulaire et coordonnées).
- Pages : /services/, /services/[id]/ (6), /realisations/ (registre filtré), fiches (9, `data/travaux.ts`), /contact/, 404.
- Build OK, dist élagué. `controle.json` : 0 FAIL, 26 WARN (page-pauvre 16, cliche-metier 6 : faits du dossier,
  epinglage-trop-long 3, phrases-copiees-accueil 1). Vu à 1440×900, 1366×768, 390×844, sans erreur JS.

## Fait · phase 2 (signature, mouvement)
- `Aplats.astro` : une scène collante (≥ 900 × 620, mouvement permis, `@supports (animation-timeline: view())`),
  aplats 2 et 3 en absolu posés par `view-timeline` CSS ; course 142 vh (pas 58 + palier 10, ×2, repos 6) à 1440,
  1366 et 1280 ; l'aplat recouvert recule (échelle 0,955), contenu en léger retard, filet or de l'onglet tiré en fin de
  pose, ombre de bord apparue avec l'aplat. Texte et photo de chaque aplat entiers dans la scène à 1440×900, 1366×768,
  1280×720 (mesure). Clavier : focus → course amenée sur l'aplat (vérifié 1366, 9 liens visibles). Mouvement réduit,
  390, tablette : sections successives ; entrées M1 décalées (photo LCP jamais masquée). Engagements : filet or tiré
  (`view()`, départ visible 25 %). Survols : soulignement or des noms, bouton clair inversé (l'or reste aux filets).
- Contrôle (`controle.json`) : 0 FAIL, 23 WARN (page-pauvre 16, cliche-metier 6, phrases-copiees-accueil 1) ;
  `epinglage-trop-long` résolu. capture-gabarit accueil : 0 erreur, planche `-epingles` pin 142 vh à 1440 et 1024.

## Fait · phase 2b (pages intérieures, 26/12)
- `src/data/pages.ts` : matière par service, tirée du dossier seulement. Capacités BCE filtrées depuis `site.certifications`,
  deux questions au plus par service (FAQ générale et exemples.json : TVA, rester chez soi, permis, demande, suivi),
  étapes du déroulé en une phrase chacune (visite, demande, chantier) avec « À la fin » (fin-de-chantier), relance par service.
- Service : aplat de catégorie (nom, résumé, devis) / Pour quels projets (inclus, capacités BCE, autre service de la famille)
  / Déroulé et fin de chantier / Chantiers de ce métier / Vos questions (intercalaires) / appel décliné, sur l'aplat.
- Fiche : aplat (titre, service en grand et lien) ; résumé du service retiré (copie de l'accueil) / Le chantier (texte,
  autres métiers vus sur les photos avec liens, travaux, ce que couvre le métier) / En photos (phase et sujet nettoyé, « Avant
  les travaux » lu dans le sujet ; 4 photos → 2 × 2) / Pour un projet comparable (2 ou 3 conseils selon le service) / voisins / appel.
- /realisations/ : colonne « Au programme » (deux premiers travaux) et phrase d'appel. 404 : phrase et lien vers /services/.
- Forme de signature : `.intercalaire` (onglet couleur de catégorie sur filet or, theme.css) sur questions et conseils ;
  aplats de catégorie en tête et en pied de page.
- Premier bloc (mouvement réduit) : accueil 824 / 1036 px ; service et fiche 689 / 807-857 ; registre 2564 / 2350 ;
  contact 1179 / 1426 ; 404 610 / 544 (1440 / 390). Aucun débordement ni erreur JS.
- Mots visibles : /realisations/ 250, fiches 261 à 328 (pierre 267, abords 261), services 256 (toiture) à 305, /services/ 150,
  /contact/ 152, 404 42. Contrôle : 0 FAIL, 1 WARN (phrases-copiees-accueil /contact/ : zone et notes du Formulaire du socle,
  présentes aussi à l'accueil qui porte le formulaire ; irréductible sans réécrire le socle).
- R6 : sections présentes sur services et fiches ; FAQ en `<dl>` visibles (pas de `<details>` fermés). `Sequence` non
  utilisé : les données n'ont que deux phases (en cours, fini), la galerie se range vue aboutie d'abord.

## Fait · phase 3 (QA, essai 1, 26/12)
- Build par `build-site.mjs`, capture (810, 0 erreur), contrôle `qa/controle-build.json` : 0 FAIL, 1 WARN (justifié).
- `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits. Aucun code modifié.

## Reste
- Rien.

## Pièges
- Pas de phrase qui compte les photos (« tient en N photos ») : WARN meta-discours.
- Écarts assumés : voir DESIGN.md (photo d'ouverture en cours, 4 colonnes ; registre au lieu d'une grille).
- Le liseré des vignettes vient de `liseres()` (CSS par slug) : à poser sur chaque page qui montre une rangée.
- `aboutiesDAbord` (charger.ts) repousse les photos floues : ne pas revenir au tri du socle.
- Scène : l'en-tête mesure 76 px en bureau ; la course se lit sur `.aplats__pas` (pas + palier) et `top` de la scène,
  pas sur une constante. L'aplat 1 n'a pas d'animation de pose ; seuls `:first-child` et l'aplat du milieu reculent.

## Révision 1 (jury p1, 26/12)
- Voir REVISION-1.md : onglets des familles dépassant sous le premier aplat (6 services au premier écran), bouton
  d'envoi lisible + « Copier ma demande », grille de réalisations, photos finies et recadrées, bloc équipe, contenus.
- Contrôle : 0 FAIL, 11 WARN (page-pauvre 10 après retraits demandés, phrases copiées du socle).
- Pièges : `--repos-y` et `--bas` de la scène se lisent sur `--rang`/`--suivants` ; la tranche ne déclenche pas la
  course au focus ; noms de service en h2 (jamais de h3 au premier écran : WARN premier-ecran-titres).

## Révision 2 (jury p2, 26/12)
- Voir REVISION-2.md : titres de déroulé sans visite (F0), devis + téléphone au héros, héros annexe-05 (fini), galerie
  bornée à `largeur_max` (floue ≤ 320 px, `exclure_grand_format` exclue), grande photo 4:3 en tête de fiche, deux
  colonnes 600-899 px, bande des aplats effacée au début de la pose, menu par familles (slot `menu` d'EnTete), légendes
  « Pendant le chantier » retirées, rangée avec la salle de bain.
- Non fait : envoi direct du formulaire et récit des chantiers (données null, demandées au client).
- Contrôle : 0 FAIL, 11 WARN (page-pauvre 10, phrases-copiees-accueil 1).
- Pièges : une vue bornée par `max-width` garde un `sizes` en vw → WARN image-surdimensionnee : borner aussi `sizes`
  (`min(50vw, <lmax>px)`).

## Révision finale (revue de collection, 26/12)
- Voir REVISION-collection.md : index des familles retiré du premier aplat (plus de services en double en mode empilé),
  vignettes de /services/ de même largeur (borne commune = plus petite `largeur_max`, Rénovation sur transformation-07),
  déroulé propre à chaque service (`ETAPES_SERVICE`), premier aplat revenu à transformation-08 (cahier), toiture-facade
  sur annexe-08.
- Contrôle : 0 FAIL, 11 WARN (page-pauvre 10, phrases-copiees-accueil 1).
- Pièges : « devis gratuit » est un cliché de la fiche métier (WARN cliche-metier) : ne pas l'écrire dans les étapes.

## Révision final 2 (jury final 2, 26/12)
- Voir REVISION-final2.md : récit des fiches (Au départ / Le projet / À l'arrivée + travaux en colonne), galerie 4:3
  dans l'ordre du chantier, vues étroites à côté du texte, questions par service, faits au lieu des valeurs, tranche
  opaque, bandes photo en mobile, filtre par métiers, libellés unifiés, photos avivées.
- Non fait : envoi réel (socle), « Chantiers de ce métier » à deux cartes, égalisation de Rénover (F3).
- Contrôle : 0 FAIL, 6 WARN (page-pauvre 5, phrases-copiees-accueil 1).

## Révision final 3 (jury final 3, 26/12)
- Voir REVISION-final3.md : 5 engagements du dossier rétablis, plus de registre (BCE/capacités) sur le site, héros
  recadré sur la partie finie + avivé, tranche réduite au nom de famille dès la levée, photos d'aplat bornées,
  /services/ noms avant photos, pages service en tuiles + vue finie, filtres en rangée défilante (390), légendes sans redite.
- Non fait : envoi réel, données null des fiches, F3 #6 (vide combles), #7, #20, #21, #24.
- Contrôle : 0 FAIL, 6 WARN (page-pauvre 5, phrases-copiees-accueil 1).
