# ETAT · entreprise-generale-v2-d15

## Fait (phase 1, structure, contenu et voix, 24/12/2026)
- Copie du socle v2, DESIGN.md, palette et polices, `motion` M2 (fiche.json), « Appeler » en en-tête.
- Accueil et pages intérieures (21 pages), statiques : `src/data/coupe.ts`, `src/styles/coupe.css`,
  composants `Ouvrage`, `Jauge`, `Sol`, `Tete`, `Appel`.
- Jauge : liens d'ancre + repère courant par un petit script (version du mouvement réduit).
- Build OK ; controle-gabarit : 0 FAIL, 22 WARN, sur le build final.
  WARN : 17 pages courtes (cibles du cahier, rien n'est gonflé) ; 3 « phrases copiées » = légendes de photos et inclus
  (données) ; « devis gratuit » (/devis/) et « 25 ans d'expérience » (/entreprise/) = faits du client.
- Jauge numérotée 01 à 09 (index et fiche) : numéros d'ordre, à justifier dans FICHE.md en phase 3.

## Fait (phase 2, signature, art direction et mouvement, 24/12/2026)
- Jauge au scrub GSAP (sonde + plomb en bureau, remplissage du repère en barre mobile), calée : à 50 % de la coupe
  (0 → bas de la strate des fouilles) le trait de sol est à l'écran (366 px à 1440, 355 px à 390), la photo de la dalle
  dessous, jauge sur « sous la dalle » ; à 100 % photo des fouilles, « Terrassement… » et bouton, jauge sur « en fond
  de fouille » (1440×900 et 390×844, normal et réduit identiques).
- Fond de coupe recomposé (photo puis ligne strate + demande), bande `.fond` supprimée ; teintes continues sous le sol.
- Entrées `descend`, `lampe`, `trait` (motion/gsap.ts) ; états de survol et focus ; DESIGN.md à jour.
- Premier écran 1440×900 arbitré : conforme au cahier (titre, bouton, haut de l'arche), inchangé.
- Build OK ; capture-gabarit accueil (1440, 1024, 390) : 0 épinglage, rien de masqué en pleine page ;
  controle-gabarit : 0 FAIL, 22 WARN (les mêmes qu'en phase 1). Aucune erreur console (accueil, devis, réalisations).
- Les jauges de /devis/, /realisations/ et des fiches passent aussi au scrub (même composant, `data-motion="jauge"`).

## Fait (phase 2b, pages intérieures, 24/12/2026)
- Chaque type a sa variante de la coupe (aucun héros d'accueil ailleurs) ; premier bloc (tête) mesuré : 290 à 331 px à
  1440 et 197 à 263 px à 390 (devis 547 / 570 avec téléphone et horaires), contre le premier écran plein de l'accueil.
  - Index : une bande teintée par chantier (« Bande 01 · type », titre, texte, photo nette), jauge 01 à 09.
  - Fiche : tête au-dessus du trait, une bande par photo (« Photo 01 sur 05 »), jauge sol › 01… › travaux, service lié.
  - Service : bilan au sol (résumé, sauf gros œuvre : bilan calculé car le résumé est le chapeau de l'accueil), une
    bande par poste (repère dans le h2, noms joints), chantiers liés, capacité BCE au fond.
  - Devis : une couche de terre par groupe de champs (travaux, vous, maison), jauge sur les trois groupes.
  - Entreprise : qui (+ réponse FAQ « Qui suit le chantier »), depuis 2010 (+ jalons TVA 2010 et ONSS 2011 lus dans la
    garantie BCE), engagements, registres et capacités au fond.
  - Zone : siège au sol, une bande par secteur (capitale initiale), horaires et deux questions ouvertes au fond.
  - 404 : trait de sol « Page introuvable », strate vide (fouille en pointillé), « Décrire mon projet… », accueil,
    réalisations, téléphone.
- Légendes des pages intérieures : état en tête du même texte (« En cours · sujet », « Fini · sujet » ; repli : type
  ou titre ; « Avant travaux » jamais précédé d'« En cours »), statut de droite retiré : plus de phrases copiées.
- Jauges : toutes les cibles existent (19 pages) ; sonde testée sur 9 repères (/realisations/), fiches, devis.
- Mots visibles (contrôle) : index ~338, fiches 152 à 214, services 119 à 213, devis ~208, entreprise ~215, zone ~154+
  (deux réponses ouvertes). Cibles du cahier sans seuil : rien n'est gonflé (WARN page-pauvre attendus).
- Build OK ; controle-gabarit complet : 0 FAIL, 19 WARN (page-pauvre 17, cliche-metier 2 = faits du client) ;
  phrases-copiees-accueil : 0 (3 avant). Captures 1440/390 relues par type de page : même famille, pas la même page.

## Reste
- Phase 3 : captures, contrôle, apercu.png, FICHE.md, RAPPORT.md.

## Pièges
- Captures pleine page à 1440 : des photos `loading=lazy` restent vides (légende visible) quand la machine est chargée ;
  artefact de capture (l'image n'est pas encore décodée), pas un masquage : vérifier par une capture de fenêtre.
- `charger.ts` ne transmettait pas `nettete` : ajouté `Actif.floue` (utilisé par `largeurAffichee` et `photoBande`).
- `Methode.astro` répète le texte de l'accueil : sur l'accueil la méthode est réécrite (`methodeAccueil`), /devis/
  garde le texte des données ; retirée des pages service et entreprise.
- Le gabarit n'est ni commité ni publié ; `dist/gabarits/entreprise-generale-v2-d15/` est construit.

## Fait (phase 3, QA, essai 1, étape build, 24/12/2026)
- capture-gabarit 21 pages (`qa/captures/`, 0 erreur, ~11 min), planches relues ; mention « sans photo publiée »
  retirée des postes sans photo (pages service ; les captures datent d'avant ce retrait).
- controle-gabarit (`qa/controle-build.json`) : 0 FAIL, 19 WARN (justifiés dans RAPPORT.md).
- apercu.png, FICHE.md, RAPPORT.md écrits. La ligne « Reste » ci-dessus est soldée. Non commité.

## Fait (révision héros, planche tour 1, paire d12 / d15, 24/12/2026)
- Premier écran en photo pleine (matrice inchangée : `photo_pleine`) : neuf-04 couvre la strate d'ouverture, bornée à
  1200 px (`largeur_max`) et collée au bord droit, titre et bouton en haut à gauche sur un voile de terre, légende en
  pied de photo ; 390 : photo pleine largeur au bas de l'écran (≤ 135vw), arche entière. Détail et preuves :
  `REVISION-heros.md`, `qa/revision-heros/`. `directions.json` (concept.signature, mobile_390) et DESIGN.md à jour ;
  matrice-diversite 0 FAIL. apercu.png recopié.
- Build OK ; controle-gabarit (`qa/controle-revision.json`) : 0 FAIL, 19 WARN (les mêmes). Non commité.

## Fait (phase 3, QA, essai 1, étape héros, 24/12/2026)
- Build OK ; capture-gabarit 21 pages (`qa/captures/`, 840 captures, 84 planches, 0 erreur), planches accueil et
  service relues : premier écran en photo pleine tenu de 1440 à 360, normal et réduit.
- controle-gabarit (`qa/controle-heros.json`) : 0 FAIL, 19 WARN (les mêmes : page-pauvre 17, cliche-metier 2).
- apercu.png recopié depuis `qa/captures/accueil/1440-normal-p0.jpg` ; FICHE.md et RAPPORT.md à jour. Non commité.
