# ETAT · entreprise-generale-v3-d01 · phase 2b (pages intérieures) faite

## Fait (phase 1)
DESIGN.md, copie du socle v3, polices, accueil et toutes les pages (20), build, dist élagué. Fichiers propres :
src/data/direction.ts, components/ColonneNumero.astro, BarreAppel.astro ; props ajoutées à Services (vignettes),
RangeeRealisations (couvertures), Base (colonne), EnTete (heures).

## Fait (phase 2, détail dans DESIGN.md « Mouvement et états »)
- Colonne en page de carnet : prop `zone` de ColonneNumero (zone de chantiers calée en bas, bureau ; `.devis__zone`
  masquée ≥ 900 px pour ne pas la répéter).
- Passage de relais : numéro et devis remontent dans l'en-tête quand la colonne sort ; barre d'appel 390 montée du bas.
- Cadre : fondu 200 ms par-dessus la photo sortante, recul d'échelle, légende sans fondu ; filet rouge tracé sous la
  ligne active, autres noms en retrait pendant le survol ; soulignement du composant Services coupé dans l'ouverture.
- Survols ailleurs : même filet rouge (rangée, chantiers, filets) ; numéro et navigation par couleur du trait ; :active
  tactile. Entrées `data-motion="suite"` (réalisations, équipe) par script propre dans index.astro (sans filet M1).
- Tête du devis collante en bureau. Mouvement au repos : aucun (décision écrite). Réduit : bascules sèches.
- Styles : fin de src/styles/base.css (bloc « Phase 2 ») + règles remplacées en place (en-tête, vue, barre, ligne active).

## Preuves (captures ciblées, port 6360, scratchpad entreprise-generale-v3-d01-p2/)
1440 repos / survol à 100 ms / survol / sortie / focus clavier ; 1366×768 et 1280×720 (bas liste 635, cadre 732 et
712 : déclencheur et visuel ensemble) ; 390 repos / sortie (barre visible, translate none) ; réduit ; pleine page
(entrées toutes posées). h1 56 px, numéro 48 px sur une ligne. 0 erreur console.

## Contrôle (controle-gabarit, après phase 2)
20 pages, 0 FAIL, 24 WARN, 149 s → scratchpad/entreprise-generale-v3-d01-p2/controle.json
WARN : page-pauvre 16, cliche-metier 7, phrases-copiees-accueil 1 (inchangés depuis la phase 1).

## Fait (phase 2b, pages intérieures, 26/12)
- direction.ts : travaux des 3 fiches qui n'en avaient pas (combles, garage-et-piscine, terrasses) ; récit terrasses
  réécrit sur les sujets des photos ; `questionsService` (≤ 2 par service) et `questionFiche` (1 par fiche, choisie par
  service) tirés d'exemples.json sans ses interdits ; `etapesPage` (Échange + visite sur place, Chantier + tour de fin) ;
  `legende()` (rang/N · état + sujet d'actifs.json, parenthèses retirées) ; 3e repère extérieur (piscine, carport).
- Fiche : légende rang · état · sujet sous la photo de tête et chaque vue ; texte des étapes de Sequence = sujet ;
  section « Une question qui revient » (crème, filets + trait rouge) ; appel décliné par le repère du service.
- Service : Deroule avec etapesPage ; section « Deux questions avant de commencer » (noir) avant l'appel.
- Index : phrase de bilan calculée par service ; appel de fin étoffé. Contact : zone en « · » (hors copie). 404 : lien
  /services/ (cible 32 px, `.lien-cible`).

## Mesures (port 6360, scratchpad entreprise-generale-v3-d01-p2b/)
Mots (controle2.json) : / 305 · /services/ 178 · services 252 à 286 · /realisations/ 183 · fiches 254 à 334 ·
/contact/ 157 · 404 47. Premier bloc 1440 / 390 : accueil 695 / 1200 ; /services/ 358 / 303 ; service 653 / 778 ;
index 451 / 553 ; fiche simple 724 / 1027 ; fiche à séquence 490 / 485 ; contact 467 / 307 ; 404 514 / 601.
Planches : pl-1440-a.png, pl-1440-b.png, pl-390.png (même famille : colonne numéro en bas, filets, cadre 3:4).

## Structure R6
- Fiche : en-tête nom + service en grand (lien) ✓ ; contexte (texte + récit) ✓ ; travaux ✓ (9/9) ; galerie ✓
  (Sequence pour batiment-en-pierre et maison-brique, sinon grille de 3 légendée, finie d'abord) ; liées ✓ (même
  service, sinon autres) ; appel + colonne numéro ✓. Données nulles (commune, année, surface) : aucune ligne.
- Service : ce que c'est ✓ ; inclus en filets ✓ ; repères de préparation ✓ ; déroulé ✓ ; chantiers liés ✓ ;
  questions ✓ (1 seule pour extérieur : pas d'autre matière) ; appel pré-rempli + numéro ✓.
- Index, contact (Formulaire du socle), 404 : conformes au cahier.

## Contrôle (après phase 2b)
20 pages, 0 FAIL, 8 WARN (cliche-metier 7 « devis gratuit », imposé ; phrases-copiees-accueil 1 sur /contact/ :
notes du Formulaire du socle + zone du pied de site, irréductibles sans réécrire le socle).

## Reste
- Écart connu : photo d'ouvrage fini sur la moitié de la largeur à 1440 non tenue (cadre 3:4 de 360 px voulu par le
  cahier) ; à trancher en QA/critique.
- Fiche simple : premier bloc 724 px à 1440, proche de l'accueil (695) ; différence de forme (pas de liste ni de
  colonne) mais hauteur voisine.
- Photos floues (annexe-01, annexe-08, renovation-*) gardées en vignettes 360 px dans les vues : à surveiller en QA.

## Pièges
- R9 : numéro sur une ligne (corps en cqi), contre la consigne « deux lignes » du cahier.
- Le style scopé de Services.astro (padding, gap, soulignement au survol) prime : sélecteurs .ouverture .ouverture__liste,
  `text-decoration-line: none !important` pour le soulignement.
- Fondu croisé de deux figures superposées : laisser la sortante pleine (transition différée) et cacher sa légende
  tout de suite, sinon image fixe à mi-course = deux photos à demi et deux légendes superposées.
- Faq.astro du socle ferme les réponses (`details`) : mots non comptés et contenu masqué (règle 4) ; questions des
  pages intérieures écrites en `dl.questions` visibles.

## Phase 3 (QA, essai 1, étape build) faite, 26/12
capture-gabarit (20 pages, 0 erreur) puis controle-gabarit : 20 pages, 0 FAIL, 8 WARN (qa/controle-build.json).
Retouche : « chantiers photographiés par » retiré de realisations/index.astro (rebuild + élagage + contrôle refaits).
FICHE.md, RAPPORT.md, apercu.png écrits. Reste : écarts ci-dessus, à trancher par la critique.

## Révision 1 (jury p1, 26/12) faite
Voir REVISION-1.md. direction.ts : legendesCadre, photosCorps, photoEquipe, serviceAuRepos = construction-neuve,
rangée réordonnée, séquence annexe brique, textes de séquence propres. Pages : héros service `.cadre-large`, bouton du
héros service retiré (R5 garde celui du déroulé), fiches légendées par l'état seul et tête toujours photographique.
Contrôle : 0 FAIL, 21 WARN (page-pauvre 12 à compenser par des données réelles). Captures : scratchpad
entreprise-generale-v3-d01-rev1/. apercu.png à refaire.

## Révision 2 (jury p2, 26/12) faite
Voir REVISION-2.md. direction.ts : `floue`, `ratioDe`, `largeurPermise` (actifs.json brut), heures au format du pied,
séquence maison sans neuf-05, photo d'équipe transformation-02, cadre toiture transformation-08. Fiche en-tête
`.tete-fiche` (photo large), vues au format du fichier (`--lmax`, `--ratio`), une mention d'état par galerie, rangée
de fin à 3 ; /services/ en cartes métier ; service : « Vu sur nos chantiers », photo de corps agrandie, Échange propre au
service ; filtres multi-services. CSS : bloc « Révision 2 » en fin de base.css. Contrôle : 0 FAIL, 26 WARN.

## Révision de collection (revue de collection, 26/12) faite
Voir REVISION-collection.md. F0 : ligne de service en une colonne sous 900 px + `overflow-wrap: normal` sur les titres
(32 mots coupés → 0, 9 routes × 6 largeurs). F1 : galeries « D'autres vues » à ratio unique calculé sous largeur_max
(`[slug].astro`), vue seule ou à part → `.vue-suite` dans le héros. F1 : cadre d'accueil sur `sanitaire-05`
(`serviceAuRepos = 'interieur'`), rangée en `sanitaire-08`, corps du service intérieur en `direct-2592`. apercu.png
recapturé. CSS : bloc « Révision collection » en fin de base.css. Contrôle : 20 pages, 0 FAIL, 25 WARN.

## Révision final2 (jury final, 26/12) faite
Voir REVISION-final2.md. direction.ts : repos sur extensions (annexe-02), légendes cadre (Isolation, Pose et finitions
de carrelage), toiture = transformation-02 / corps direct-2593, équipe garage-piscine-04. Fiche : planche tête + paire
(tête ≤ 400 px), séquence sans la photo de tête. Index : grille pleine largeur, passe-partout. Service : préparer +
questions fusionnés, 3 chantiers toujours. Contact : h1 > numéro. Menu : deux boutons. CSS : bloc « Jury final 2 ».
Contrôle : 20 pages, 0 FAIL, 23 WARN.

## Révision final3 (jury final2, 26/12) faite
Voir REVISION-final3.md. direction.ts : récits combles et garage, `largeurPermise` = largeur_max (plus de plafond 300 px
pour les floues), `etapesService`. Photo.astro : `data-floue` (éclairci), srcset 320/640. Fiche : tête + galerie crème
avec agrandissement (dialogue). Index : planche 2×2 pour une couverture floue. Accueil : colonne en 1re rangée, cadre
6 colonnes 5:4, zone en ligne, vignettes 96 px, rangée 3,3. Contact : carte crème + photo. CSS : bloc « Jury final 3 ».
Contrôle : 20 pages, 0 FAIL, 22 WARN.
