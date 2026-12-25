# Révision finale d06 · revue de collection (24/12/2026)

Entrée : section « d06 » de `data/portfolio-entreprise-generale-v2/REVUE-COLLECTION.md` et défauts communs 2 et 4.
Une première passe de ce rôle (interrompue vers 20 h 20) avait déjà posé une partie des corrections dans `src/` ;
cette passe les a vérifiées, complétées et prouvées.

`controle-gabarit.mjs … --json qa/controle-revision.json` → **0 FAIL, 23 WARN** (page-pauvre 17, cliche-metier 4,
phrases-copiees-accueil 2). `formulaire-champ-fichier` a disparu avec le champ retiré.
Preuves : scripts Playwright du scratchpad (`entreprise-generale-v2-d06-rev/pile.mjs`, `fiches.mjs`), grep sur `dist/`.

| # | Niveau | Correction | État | Preuve |
|---|---|---|---|---|
| 1 | F0 contenu | Photo AVANT en couverture de « Transformation d'un bâtiment en pierre » ; légendes « rénovée … en cours » sur l'accueil | fait | `couverture()` (collection.ts) écarte toute photo « Avant travaux » et prend la photo finie et nette ; tête de fiche et carte de /realisations/ : « Grange rénovée : parement en pierre, pignon vitré… » (capture `f-bp.png`, `f-index.png`). `legendeCourte` : aucun suffixe « en cours » quand le sujet dit « rénové / achevé / posé / terminé ». Légendes de l'accueil après : « Longère en brique rénovée : toiture neuve en tuiles noires », « Grange rénovée : parement en pierre » (grep `figcaption` sur `dist/…/index.html`). |
| 2 | F0 technique | Champ « Photos ou plans » qui ne transmet rien | fait | Plus aucun `type="file"` dans /devis/ (grep : 0) ; à la place, la phrase du socle « Photos ou plans : envoyez-les à info@entreprise-depasse.be » (lien mailto). Le code du champ fichier ajouté en révision 2 est retiré de `Formulaire.astro` (composant du socle revenu à son contrat, hors intertitres en onglet). |
| 3 | F1 design | Onglet 01 masqué, 02 coupé par l'en-tête | fait | La pile passe sous l'en-tête (marge négative, scène de 100svh dont le haut est réservé à l'en-tête). Mesure à 1440×900 sur les 5 états posés : en-tête bas 77 px, onglets 01 à 76-132, 02 à 132-188, … 05 à 300-356 ; aucun onglet sous l'en-tête. Captures `apres-1440-no-preference-e1…e5.png`. |
| 4 | F1 design | Volets 02 à 05 en vignette : photo à mi-largeur et pleine hauteur | fait | Les 5 volets ont la mise en page du héros : texte sur la moitié gauche, photo en `object-fit: cover` sur la moitié droite, toute la hauteur de l'aplat. Mesure 1440×900 : image 720 px de large, hauteur = hauteur du corps (712, 656, 600, 544 selon l'état) ; en mouvement réduit 720×712 ; à 390, photo sous le texte (357 px), `scrollWidth` 390. |
| 4b | (filet) | Texte coupé aux hauteurs d'écran courantes d'ordinateur portable | fait | La passe précédente avait mis `overflow: clip` sur le corps des volets, ce qui neutralisait le filet du Classeur (`scrollHeight`) : à 1280×720, le texte du volet 05 descendait à 842 px (écran 720) et le bouton du héros passait sous l'onglet 02. `overflow: clip` retiré, et `Classeur.astro` bascule aussi en flux quand un texte d'aplat dépasse le bas de l'écran (ou, pour le premier, l'onglet 02 qui dépasse). Mesure : 1440×900 reste en pile ; 1280×720, 1280×800, 1366×768 et 1024×768 passent en flux (aplats empilés lisibles). |
| 5 | F1 contenu | Casse « couverture epdm » et « eternit » | fait | `minuscule()` (services/[id].astro) ne baisse que l'initiale d'un mot en capitale suivie de minuscules : grep sur `dist/` → « couverture EPDM », « Bardage bois ou Eternit », 0 occurrence en bas de casse. |
| 6 | F1 contenu | Couvertures d'annexes qui ne montrent pas le sujet | fait | `COUVERTURE` : annexe-bois-terrasse → `annexe-05` (annexe bardée finie, terrasse), annexe-brique-foncee → `annexe-02` (annexe en U entière) au lieu de la sous-face et du portique ; /services/extensions/ ouvre sur `annexe-02` au lieu de la photo de gros œuvre déjà montrée au volet 04 de l'accueil (captures `f-abf.png`, `f-abt.png`, `f-index.png`). |

Non traité ici (hors de la liste d06) : la carte « Rénovation et transformations » des métiers de l'accueil reprend
la photo de la grange du volet 02 ; trois cartes de métiers n'ont pas de photo dans les données. Le WARN
`phrases-copiees-accueil` passe de 1 à 2 (/services/construction-neuve/ reprend le résumé réel du chantier
« Garage et piscine », qui appuie désormais le volet 03) : donnée du client, pas d'invention.

`apercu.png` recopié (état 1 de l'accueil à 1440×900).
