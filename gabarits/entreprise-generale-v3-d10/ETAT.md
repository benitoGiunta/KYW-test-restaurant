# État · entreprise-generale-v3-d10

## Phase 1 (structure, contenu, voix) : faite le 25/12/2026
- 20 pages ; build + élagage OK ; `controle-gabarit` : 0 FAIL, 49 WARN (17 cliche-metier sur des faits des données, 16 phrases-copiees-accueil, 16 page-pauvre).
- Fichiers propres : `components/Seuil.astro`, `data/{categories,photos}.ts`, `styles/d10.css` ; `Services.astro` étendu (prop `detail`), `Base.astro` (fond sombre, « appeler » en en-tête, polices).

## Phase 2 (signature, art direction, mouvement) : faite le 26/12/2026
- Seuil (`Seuil.astro`) : rangées sans filets intermédiaires, hauteur de chaque côté = photo (`--h-photo`), rangées `minmax(min-content, 1fr)` (Dedans au double pas), deux listes finissant sur le bas de la photo à 1440x900, 1366x768 et 1280x720 (mesuré : listes 435/366/341 px = photo − libellé). `min-height: 0` sur `.services__lien` en bureau (les 44 px du socle gonflaient les rangées de 13 px).
- Mouvement : wipe directionnel des vues (Dehors par la gauche, Dedans par la droite), porte en fondu, plein mousse glissant de la bascule, lignes inclus en fondu + 0,5rem depuis la porte, côté non choisi en gris pierre ; survol/focus d'un nom = ses lignes seules ; glissé horizontal sur la photo à 390 (testé : -120 → dedans, +120 → dehors, +20 sans effet). Mouvement réduit : mêmes états sans transition (capture vérifiée). Aucune entrée au défilement (décision écrite dans DESIGN.md).
- Échos : réalisations, photo resserrée entre deux filets mousse au survol/focus ; déroulé, noms d'étape en Instrument Serif 2 à 2,75rem ; devis, formulaire cadré par les deux filets, colonne de gauche collante ≥ 900 px, h2 agrandi.
- 900 à 1199 px : colonne centrale `auto` et photo ≤ 34vw (à 1024 la photo débordait sur les noms Dedans, défaut de phase 1).
- Preuves : image fixe repos / Dehors / Dedans à 1440, 1366, 1280, 1024, 390 ; mi-course (animations figées à 125 ms) : moitié allée / moitié salle de bain, aucun texte coupé ; aucune erreur console ; planche à deux avec l'étalon builtenvirons (calme d'une photo centrée tenu). `capture-gabarit --pages accueil` : 40 captures, 0 erreur. `controle-gabarit --pages /` : 0 FAIL, 1 WARN (cliche-metier : « Un devis gratuit… » est une étape de `site.methode`).

## Phase 2b (pages intérieures) : faite le 26/12/2026
- `data/pages.ts` (nouveau) : travaux par réalisation (relevés du texte et des sujets de photos), déroulé des pages intérieures (intitulés de `methode`, phrases d'`exemples.json` et de la FAQ), conseil de préparation, deux questions par service (FAQ + exemples, sans ajout), photos nettes d'abord (`nettete` lue dans actifs.json brut). `RangeeRealisations` : prop `resume` (phrase de la réalisation, pages intérieures seulement). `d10.css` : `.rangee.en-grille` (grille, sans boutons Précédent / Suivant) + écho du seuil (photo resserrée entre deux filets au survol/focus) sur les grilles intérieures et le registre.
- Service : tête = côté, h1, résumé, « Pour quels projets » (inclus) et photo verticale à filets de l'autre côté (miroir si Dedans) ; pierre déroulé (phrases propres, appel sur Échange) ; clair réalisations en grille avec leur phrase ; questions (2) ; appel (conseil + zone, type pré-rempli).
- Fiche : tête = h1, Dehors/Dedans en petit, service en grand (lien), première photo nette verticale à filets ; clair Le projet | Les travaux réalisés ; galerie nette en rangées de 3 au plus ; pierre bloc service (nom lié, résumé, inclus) + 3 du même service ; appel avec conseil. Plus de déroulé ni de bloc générique commun à toutes les fiches.
- Index : chapeau propre, filtre Dehors | filet | Dedans (5 services présents ; toiture-façade n'a aucune réalisation), première photo nette, conseil en fin. Contact : chapeau sans « devis gratuit », pièces jointes et zone en une ligne dans les coordonnées (`photosEnReponse` retiré : phrase copiée de l'accueil).
- Mesures : `controle-gabarit` 20 pages : 0 FAIL, 13 WARN (49 avant) ; phrases-copiees-accueil 16 → 0 ; cliche-metier 17 → 1 (accueil, étape « Devis » de `methode`). Premier bloc 1440 / 390 : accueil 767 / 1225 ; service 655-827 / 1045-1186 ; fiche 655 / 722-790 ; index 611 / 726 ; contact 373 / 280 ; 404 583 / 573 ; /services/ 333 / 252. Aucun débord, aucune erreur console, un h1 par page (capture ciblée 9 pages × 2 largeurs, planches lues).
- Mots visibles : services 239 (extensions), 242 (toiture-façade), 256-276 (autres) ; fiches 115-169 (annexe-brique 115, annexe-bois 119, bâtiment-pierre 127, combles 145, sdb 147, garage 161, maison-brique 164, abords 168, terrasses 169) ; /realisations/ 143 ; /services/ 266 ; /contact/ 168 ; 404 42.
- Structure R6. Service : ce que c'est, projets, déroulé, réalisations, questions, appel : présents. Fiche : en-tête nom + service, contexte (1 phrase : `texte` n'en a pas plus), travaux, galerie, liées, appel : présents ; liées < 3 quand le service a peu de réalisations.

## Phase 3 (QA), essai 1/2, build : faite le 26/12/2026
- capture-gabarit (20 pages, 0 erreur) puis controle-gabarit : 0 FAIL, 13 WARN (`qa/controle-build.json`), justifiés dans RAPPORT.md. Aucune correction de code.
- `apercu.png` (1440x900), `FICHE.md`, `RAPPORT.md` écrits.

## Révision de diversité (planche des heros, tour 1) : faite le 26/12/2026
- Paire d10 / d13 : fond du premier écran ardoise → pierre chaude #F0DFC2 ; accent mousse 96° gardé en valeur foncée #3F5A2D (#8DBA6E sur le plan ardoise) ; trois plans pierre chaude / chaux / ardoise. Fond moyen mesuré #454849 → #dacbb2, aucune paire nouvelle. `directions.json` (fond_percu clair_chaud, palette) et matrice 0 FAIL. `controle-gabarit` 0 FAIL, 13 WARN (`qa/controle-revision.json`). Détail : REVISION-heros.md.

## Reste
- À demander au client : phrases de contexte par chantier ; photos nettes des combles.

## Pièges
- `RangeeRealisations` en grille : préfixer par `#realisations` (le style scopé du composant gagne à spécificité égale).
- Lancer `node` via `scripts/q.sh` ; le contrôle complet prend ~160 s, `--pages /` ~37 s.
- Seuil : ne pas remettre de `border-bottom` sur `.services__item` ni de hauteur fixe sur `.seuil__vues` (tout passe par `--h-photo`, partagé avec la hauteur des côtés).
- Captures pleine page : les images `loading="lazy"` sous le pli restent vides (grilles grises) ; ce n'est pas un défaut, vérifier par capture ciblée après défilement.
- Phrases copiées : la zone du pied de page compte déjà pour 1 sur chaque page ; le formulaire de l'accueil en ajoute 2 sur /contact/ (ne pas remettre `photosEnReponse`).

## Phase 3 (QA), étape heros, essai 1/2 : faite le 26/12/2026
- Rebuild + élagage, capture-gabarit (20 pages, 0 erreur), controle-gabarit : 0 FAIL, 13 WARN (`qa/controle-heros.json`). Aucune correction de code. `apercu.png`, FICHE.md, RAPPORT.md à jour. Serveur 6378 arrêté.

## Révision 1 (jury p1) : faite le 26/12/2026
- Sequence sur 5 fiches à phases, héros intérieurs à moitié de largeur, rénovation « Dehors et dedans », métiers soulignés avec détail au repos, plans alternés, libellés unifiés, liées filtrées sur le service principal. `controle-gabarit` 0 FAIL, 16 WARN (`qa/controle-revision.json`). Détail : REVISION-1.md.
- Reste : menu mobile (F3) ; état initial de la bascule (cahier gardé) ; envoi réel du formulaire (socle).

## Révision 2 (jury p2) : faite le 26/12/2026
- Bascule : repos = porte + six noms, la bascule révèle lignes et lien ; rénovation Dedans partout, bâtiment en pierre sous toiture-façade (Dehors) ; séquences au format d'origine (contain, 3:2, étapes 45svh) ; aucune photo au-delà de largeur_max (`data-lmax`/`--lmax` posés par `Photo.astro`) ; filtres du registre compacts avec compte ; héros service d'une seule photo ; étapes et questions propres ; menu mobile en boutons. Détail : REVISION-2.md. `controle-gabarit` : 0 FAIL, 16 WARN (`qa/controle-revision.json`).
- Reste : envoi réel du formulaire et récit des chantiers (à demander au client) ; nom d'en-tête sur deux lignes à 390.
- Piège : styles de `Sequence.astro` scopés à spécificité égale à `d10.css` : doubler les classes et `!important` sur les colonnes, la hauteur et `min-height` des étapes.

## Révision finale (revue de collection) : faite le 26/12/2026
- Barre collante du registre (filtre actif, compte, « Tout afficher ») ; seuil : photo pleine colonne centrale (1,3fr, 491 × 396 à 1440), rangées resserrées avec le premier « compris » au repos, bascule montée sur la rangée des têtes (têtes masquées visuellement en bureau) ; cadre des séquences au format médian de leurs photos. `controle-gabarit` 0 FAIL, 16 WARN (`qa/controle-revision.json`). Détail : REVISION-collection.md.
- Piège : la suite des « compris » est en `display: none` (pas `visibility`) : un texte masqué en `visibility` garde sa place et décentre la ligne visible dans la colonne alignée à droite.

## Révision final2 (jury final) : faite le 26/12/2026
- Résumé court par service identique au repos et actif ; Dehors actif par défaut (façade neuf-03) ; devis sous le sous-titre ; h1 sur une ligne dès 900 px (6/6 services à 1024×768) ; plusieurs services par chantier (`servicesDe`), filtre Rénovation ; déroulé et questions propres à chaque service ; cadre de séquence à hauteur utile ; photos sombres redressées (`photos/exposees/`) ; « Copier ma demande ». `controle-gabarit` 0 FAIL, 14 WARN. Détail : REVISION-final2.md.
- Reste : 390 (2/6 services au premier écran) ; photos floues ou bornées encore agrandies (combles, recadrage annexe-05) ; colonne Dedans au repos.

## Révision final3 (jury final2) : faite le 26/12/2026
- Seuil : repos neutre (neuf-01, arche visible), Dehors = allée terrasse-05, Dedans = salle de bain, second clic = repos ; ≥ 1200 px les boutons de la bascule titrent les colonnes (côté choisi plein mousse + filet) ; 640-1199 px photo pleine largeur au-dessus des deux listes. Services de chaque chantier identiques partout (`servicesDe`) ; combles à l'accueil ; cadres 4:3 pour les photos paysage ; cartes au même cadre ; /services/ en grandes photos avec les travaux des pages service (`INCLUS` dans `data/pages.ts`). `controle-gabarit` 0 FAIL, 15 WARN. Détail : REVISION-final3.md.
- Reste : envoi réel (socle, adresse de réception à demander) ; 390 (2/6) ; séquence garage ; menu mobile ; compteur du filtre ; transformation-03 ×2,6 ; avant/après interdit par le cahier.
