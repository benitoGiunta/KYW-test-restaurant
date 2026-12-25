# d01 « Numéro direct » : état

## Fait (phase 1, 24/12/2026)
- `DESIGN.md`, gabarit copié du socle v2, polices locales (un fichier variable par famille dans `public/fonts/`).
- 21 pages construites dans `dist/gabarits/entreprise-generale-v2-d01/`, rien de commité.
- Contrôle (`controle.json`) : 0 FAIL ; WARN : pages courtes (voulu, consigne 7), « devis gratuit » et « 25 ans d'expérience » (faits du client), une phrase partagée avec l'accueil (méthode « Chantier »).
- Composants propres : `ListeLiee`, `ColonneNumero`, `NumeroGeant`, `AppelFixe` ; styles dans `styles/gabarit.css`.
- Socle adapté : `EnTete` porte les horaires dans le lien d'appel, `Base` force `appeler` et le fond sombre ; `CarteRealisation` et `Methode` retirés.
- La liste liée fonctionne déjà (survol, focus, toucher : classe `est-active`, événement `ligne-active` vers la colonne).

## Fait (phase 2, 24/12/2026)
- Liste liée (`ListeLiee.astro`) : filet clair tracé sur la ligne active (fond à deux couches, pas de `position: relative` sur la ligne, qui casserait l'aperçu absolu) ; aperçu de bureau en fondu de 150 ms, placé par mesure (`--y` centré sur la ligne, borné à la liste ; repli CSS sur `--i`), vérifié sur l'index des réalisations (lignes hautes) ; « Détail » révélé par découpe sur la ligne active (souris ≥ 1024 seulement).
- 390 / sans survol : la ligne sous le milieu de l'écran devient active au défilement (vérifié : 25 % Rénovation, 50 % Toiture, 90 % Aménagements extérieurs), vignettes inactives à 55 %, colonne mise à jour avec `aria-live="off"` (toucher et focus annoncent).
- Colonne : numéro à `min(5rem, 9vh, 5.6vw)` (80 px à 1440, h1 92 px reste le plus grand), libellé qui remonte (220 ms), soulignement brique en transition.
- Numéro de fin : entrée par groupe en `animation-timeline: view()` (fin de course dès que le groupe est entier, donc complet sur image fixe), survol par groupe en brique ; `data-motion="numero"` sans masquage M1.
- Filet brique sous la ville tracé au chargement (seul geste ; repos immobile, décision écrite dans DESIGN.md). Survols de l'en-tête, boutons, liens. Entrée des vignettes « Dedans » seulement (fondu des réalisations retiré).
- Mouvement réduit : tout visible, rien d'animé (seuls les aperçus inactifs restent masqués, comme en mode normal).
- Build OK ; `controle-gabarit` : 0 FAIL, 20 WARN (mêmes familles qu'en phase 1). Captures d'états dans le scratchpad (non conservées).

## Fait (phase 2b, pages intérieures, 24/12/2026)
- `ColonneNumero` a une prop `variante` (accueil, page, fiche) : numéro réduit et faits libellés (`dl`) sous les quatre groupes.
- `ListeLiee` : `type` par ligne (`data-type`) ; dans un conteneur `[data-filtrable]`, un changement de filtre réactive une ligne visible et replace les aperçus.
- `metier.ts` : `nette()` (lit `nettete` d'actifs.json, que le chargeur ne transmet pas), `photosDuService()`, `capacites` / `capacitesDe()` (liste enregistrée découpée, correspondance par service), `TYPES_PLURIEL`.
- Index : en-tête de collection (h1 + compte par type), filtre par type en boutons radio et CSS `:has()` (fonctionne sans JS, la liste se resserre), liste liée avec texte, colonne réduite (9 réalisations, 39 photos).
- Fiche : colonne « fiche » (type, photos dont N en cours, travaux), photos numérotées et légendées, travaux liés, « Un projet semblable ? » (étape Échange + question « Qui suit le chantier ? »), liste liée « Chantiers voisins » (même type puis service commun, 3 au plus), lien vers la suivante. La phrase « présent chaque jour » (copiée de l'accueil) est retirée.
- Service : colonne « page », inclus numérotés en capitales condensées, question « Quels travaux », liste liée des réalisations du service, 4 vignettes nettes du service, capacités enregistrées qui le couvrent, autres services.
- Entreprise : une colonne par fait (BCE + statut, TVA + date, début + ONSS, forme), 10 capacités numérotées sur 2 colonnes, équipe en trois lignes (rôle découpé, pour ne pas recopier l'accueil), question « Qui suit le chantier ? », engagements numérotés, services, siège et zone.
- Zone : petit h1, quatre entrées empilées au corps du titre d'ouverture, numérotées, « Malonne » soulignée brique ; réponse FAQ, siège, horaires, services avec résumé, FAQ (suivi, joindre).
- Devis : h1 réduit, le numéro géant domine l'ouverture. 404 inchangée.
- Premier bloc (1440 / 390) : accueil 729 / 1247 ; index 1295 / 2070 ; fiche 644 / 638 ; service 549 / 655 ; devis 931 / 736 ; entreprise 452 / 800 ; zone 623 / 360 ; 404 971 / 774 (tous différents de l'accueil). Aucun débordement horizontal.
- Mots visibles : accueil 282 ; index 220 ; fiches 245 à 309 (abords 263, annexe bois 268, annexe brique 309, bâtiment pierre 263, combles 274, garage 302, maison baie 296, salle de bain 245, terrasses 269) ; services 260 à 310 (neuf 310, extensions 261, extérieur 295, intérieur 279, rénovation 288, toiture 260) ; devis 175 ; entreprise 294 ; zone 172 ; 404 22.
- Build OK ; `controle-gabarit` : 0 FAIL, 4 WARN (cliché « devis gratuit » / « 25 ans », faits du client ; page-pauvre salle de bain 245 et zone 172, matière épuisée, pas de remplissage). Captures dans le scratchpad (non conservées).

## Reste
- Phase 3 : captures complètes (la capture `--pages toutes` dépasse 5 min : la lancer par lots), `apercu.png`, `FICHE.md`, `RAPPORT.md`.
- Entreprise à 294 mots (cahier 380) et devis à 175 (cahier 200) : aucune donnée réelle de plus.

## Pièges
- Les lignes filtrées sont en `display: none` : le filet du bas reste sur la dernière ligne de la liste (`:last-child`), pas sur la dernière visible.
- À 390 la colonne du numéro passe sous la liste (deux lignes) ; l'en-tête tient logo, Appeler + horaires, Devis, Menu, avec le nom sur deux lignes.
- Bouton `AppelFixe` en bas sur mobile (demandé par le cahier) : masqué au premier écran, sur le numéro géant et le pied.
- Trois actions d'appel au premier écran de bureau (en-tête, bouton, colonne) : imposées par le cahier.
- L'aperçu de bureau est placé par JS (`--y`) ; sans JS il retombe sur `--i × 4rem`. Le suivi au défilement ne démarre qu'au premier défilement : au repos « Aménagements intérieurs » reste active.
- M1 révèle tout `[data-motion]` après 2,5 s : une entrée en bas de page est invisible pour qui défile lentement ; le numéro de fin passe donc par `animation-timeline: view()`.

## Fait (phase 3, essai 1, étape build, 24/12/2026)
- Captures complètes (`qa/captures`, ~3 à 5 min par état), contrôle `qa/controle-build.json` : 0 FAIL, 4 WARN (justifiés dans RAPPORT.md).
- Corrigé : numéro de fin invisible en pleine page (`NumeroGeant`, départ à opacité 0,3).
- `apercu.png`, `FICHE.md`, `RAPPORT.md` écrits. Rien de commité.

## Fait (révision 1, 24/12/2026)
- `JURY-1.md` (verdict calculé recopié), `REVISION-1.md` (correction par correction, preuves).
- Numéro en deux lignes pleines / une ligne, devis avec formulaire au premier écran, accueil recomposé (photo moitié droite), galeries pleine largeur, liste à pleine luminosité, bascule avant/pendant/après, entreprise et zone recomposées, gris éclairci.
- Build OK ; `qa/controle-revision.json` : 0 FAIL, 15 WARN (cliché ×2 faits du client ; page-pauvre ×13 : redites et légendes retirées à la demande du jury, aucune donnée à ajouter). `apercu.png` recopié. Rien de commité.

## Reste
- Récit des chantiers et communes desservies : en attente du client (`a-demander-au-client.md`).

## Fait (révision 2, 24/12/2026)
- `JURY-2.md` (verdict calculé), `REVISION-2.md` (25 corrections, preuves par mesure).
- Avant / après de la grange en deux états côte à côte (accueil, Rénovation, fiche), légendes arbitrées dans `metier.ts` et `Photo.astro` ; service + numéro en légende de la photo d'accueil ; numéro sur une ligne en unités de conteneur ; intérieurs ≤ 640 px ; index en aperçu large ; services avec photo au premier écran ; zone en contours de provinces ; sections claires ; mentions administratives en petit.
- Build OK ; `qa/controle-revision.json` : 0 FAIL, 14 WARN. Rien de commité.

## Reste
- Portrait du fondateur, déroulé et matériaux par service, confirmation « même bâtiment » : client.

## Fait (révision finale de collection, 24/12/2026)
- `REVISION-collection.md` : débordement de /realisations/ (548 → 390/360), méta-discours « N photos sur M » retiré (11 → 0), « Services liés à ce chantier » avec postes visibles seulement, vignettes de services par poste (`montrePoste`), grille de 9 photos en bureau sur l'index, photo principale entière au premier écran des fiches (part 1,00 à 1440), comptes depuis `photosAffichees` (grange : 2).
- Build OK ; `qa/controle-revision.json` : 0 FAIL, 15 WARN. Rien de commité.

## Fait (révision finale 2, 24/12/2026)
- `JURY-final2.md` (verdict calculé), `REVISION-final2.md` (28 corrections : 22 faites, 2 en partie, 4 non faites avec motif).
- Horaires sans statut ni week-end, volet avant/après superposé (input range), numérotation continue, « En cours » sous les photos en cours, galeries de petites sources à leur largeur utile, photo pleine largeur au premier écran mobile, plus d'extrait BCE, filtres à la ligne, devis collant, 404 avec pied en bas.
- Build OK ; `qa/controle-revision.json` : 0 FAIL, 20 WARN. Rien de commité.

## Reste
- Récit des chantiers (commune, durée, demande) et portrait : client. Carte de zone (F3), retouche d'exposition (F2 partiel), colonne du numéro à l'accueil (F2).

## Fait (révision finale 3, 25/12/2026)
- `JURY-final3.md` (verdict calculé), `REVISION-final3.md` (22 corrections : 16 faites, 2 en partie, 4 non faites avec motif) ; controle 0 FAIL, 20 WARN.
- État des photos lu dans actifs.json avec le sujet (`etatDe`, `etat`, `rangEtat` dans `metier.ts`) : avant travaux, gros œuvre, en cours, finitions en cours ; posé partout (services, entreprise, accueil, fiches), « finitions » au niveau de la fiche.
- Accueil : h1 agrandi, colonne du numéro liée à la ligne active, triptyque avant/après, section « Gros œuvre, élévation, finitions », numéro de fin en quatre lignes ; galeries `.galerie-remplie` ; devis avec « Comment ça se passe » sous le numéro ; fil d'Ariane, en-tête 768, « Cinq engagements ».

## Reste
- Index /realisations/ en liste liée à aperçu avec colonne (F2), photo d'abord sous 1440 (F2), carte de zone en vrais contours (F2), portrait (client).
