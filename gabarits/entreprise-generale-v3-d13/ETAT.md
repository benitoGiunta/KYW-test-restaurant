# ETAT d13 · révision finale 3 faite le 26/12/2026 : 0 FAIL, 17 WARN (détail : REVISION-final3.md)
- Fait : F1 devis (question, bouton, e-mail au récapitulatif), R8 relief, montants insécables, surface/budget séparés,
  photo mobile retirée après la question 1, demande alignée à gauche en sans serif, légende de la photo + même photo sur
  Contact (`components/PhotoDemande.astro`), déroulé recomposé, faits de confiance sous le h1, en-tête mobile à icônes,
  fiches pierre/combles (exposition, tête en deux colonnes à 768), listes à filets, filtres défilants.
- Reste : pages réalisation maigres (données null, à demander au client), F3 n° 7, 18, 20, 22, 23 ; photo de repos
  avec `?travaux=`.

# ETAT d13 « Une question à la fois » (v3) · phase 3 build faite le 26/12/2026 : 0 FAIL, 17 WARN

## Fait
- `DESIGN.md`, copie du socle v3, polices (reprises du d13 v2), palette nuit, 20 pages.
- Build + élagage OK. `controle-gabarit` : 0 FAIL, 19 WARN (`controle.json`).
- Vérifié au navigateur (1440 et 390) : parcours complet (erreur « commune », récapitulatif, succès avec brouillon
  d'e-mail), aucune erreur console, aucun débordement ; `?travaux=<id>` coche le service et ouvre à la commune ; nom
  d'en-tête entier de 360 à 1440 ; h1 et réponses dans l'écran à 1366×768 ; progression de la fiche en pierre.

## Où sont les choses
- `src/components/Demande.astro` : pas à pas au-dessus de `Formulaire.astro` (non modifié).
- `src/data/d13.ts` : questions, photos par service, réalisations de l'accueil, progressions, travaux par chantier,
  déroulé reformulé des pages intérieures. `categories.ts`, `src/styles/d13.css`.
- Socle modifié dans la copie : `Services.astro` (prop `photos`), `Base.astro` (fond nuit, téléphone en en-tête).

## WARN restants (justifiés)
- 17 `page-pauvre` : fiches et services peu documentés au dossier, rien n'est gonflé.
- 1 `cliche-metier` : « devis gratuit » vient des données (methode, faq).
- 1 `phrases-copiees-accueil` : `/services/` reprend la liste de l'accueil, demandé par le cahier.

## Fait en phase 2 (détail : DESIGN.md › Mouvement)
- `Demande.astro` : `aller()` (View Transition 300 ms, repli WAAPI), réponse qui se tasse, cascade d'arrivée des
  réponses, rappel « Travaux : … » (bouton vers la question 1), mise en vue du bouton sur écran bas.
- `d13.css` (section « Phase 2 ») : segments en `scaleX`, états survol / actif / focus par rôle, flèche des réponses,
  récapitulatif deux colonnes en bureau, keyframes de la transition (de côté sous 640 px), cascade, réglages 390.
- `mouvement/Cascade.astro` (inclus par `Base.astro` en M1) + `data-motion="cascade"` sur les 4 sections de l'accueil.
- Accueil : questions en duo avec une relance (« Votre question n'est pas ici ? », téléphone, retour à la demande).
- Photo du service Rénovation : `transformation-08` (longère rénovée) au lieu de `transformation-01` (avant travaux) ;
  vérifié : une seule fois sur /services/renovation/ et absente de la rangée de l'accueil.
- Preuves (sondes Playwright du scratchpad) : repos / commune / échéance (50 %) / récapitulatif (100 %) à 1440, 1366,
  1280, 390, normal et réduit, 0 erreur console ; transition figée à 0, 100, 200 ms à 1440 et 390 (aucune double
  question lisible) ; envoi dans l'écran à 1440×900 (838), 1366×768 (752), 1280×720 (704) ; 390×844 : « Voir les
  services » à 760. `controle-gabarit` sur /, /contact/, /services/renovation/ : 0 FAIL, 3 WARN (déjà justifiés).
- `qa/captures` refaites (accueil, 5 largeurs, normal et réduit), `apercu.png` recopié après la dernière modification.
- Planche face à l'étalon (loamhouse) : leçon reprise = la flèche discrète des questions (affordance « avancer ») ;
  rien de sa photo assombrie ni de sa carte vitrée.

## Fait en phase 2b (pages intérieures)
- `components/Reponses.astro` (écho de la signature) : une question + 2 réponses en blocs pleins (même bloc, flèche
  ambre, marge ambre au survol) qui mènent à la demande pré-remplie. En tête des services (« Votre projet ressemble-t-il
  à ceci ? » : « Oui, je le décris » / « Pas tout à fait ») et en fin de fiche (« Un projet comme celui-ci ? »). Deux
  usages au plus par page (R3). Styles : `d13.css` › « Phase 2b ».
- `d13.ts` : `RECITS` (contexte de chaque fiche en 2-3 phrases, texte du client + sujets des photos, phase respectée),
  `TRAVAUX` en [poste, ce que le chantier montre], `VUS` (poste de services[].inclus → chantiers qui le montrent),
  `CAPACITES` (capacités BCE de `garanties` par service).
- Fiche : récit en chapeau, « Le chantier touche aussi » (services des photos, actifs.json, reliés), travaux en blocs à
  deux lignes, galerie avec état « Terminé » / « Pendant le chantier » (actifs.json), famille du service en postes reliés
  aux autres chantiers, 3 liées, question finale en blocs.
- Service : un poste par ligne avec « Vu sur <chantier> », ligne des capacités BCE, déroulé (appel sur Échange,
  pré-rempli), liées, « Deux réponses avant de commencer » en `dl` visible (devis, qui est sur place ; mêmes faits que la
  FAQ, autres mots, nom du dirigeant une fois), appel + téléphone + l'autre service de la catégorie.
- /services/ : section « Un seul interlocuteur, du gros œuvre aux finitions » (10 capacités BCE + « vérifiables à la
  Banque-Carrefour des Entreprises ») : page-pauvre levé. Contact : nom, bloc « Avant d'envoyer » (pièces jointes,
  surface et budget facultatifs, « Autre chose »), horaires titrés « Bureau » : page-pauvre levé. 404 : phrase propre,
  trois catégories (liens vers /services/), « Décrire mon projet » + « Retour à l'accueil ».
- Hauteur du premier bloc (1440 / 390) : accueil 673/719 ; /services/ 252/181 ; service 496/671 ; fiche 521-709/460-824 ;
  contact 606/641 ; 404 523/634. Aucun débordement à 1440 et 390 ; à 768, débordement corrigé (`.reponses` en
  `minmax(0,1fr)`, réponses en une colonne sous 640).
- Mots visibles (controle-gabarit) : fiches 182 à 235 (abords 197, annexe bois 182, annexe brique 222, pierre 220,
  combles 190, garage 235, maison ≥ 250, salle de bain 214, terrasses 188) ; services 205 à 244 (neuf 234, extensions 205,
  extérieur 244, intérieur 231, rénovation 207, toiture 213) ; /services/ ≥ 150 ; contact ≥ 80 ; index et 404 sans WARN.
- `controle.json` (20 pages, 26/12) : 1 FAIL, 17 WARN (14 page-pauvre, 1 contraste douteux, cliché, phrases copiées /services/).

## Structure R6 (2b)
- Réalisation : en-tête nom + service en grand (lien) PRÉSENT ; contexte 2-3 phrases PRÉSENT (RECITS) ; travaux PRÉSENT ;
  galerie ordonnée PRÉSENTE (Sequence si ≥ 3 stades, sinon grille de 3 avec état) ; liées PRÉSENT (3) ; appel PRÉSENT.
- Service : ce que c'est PRÉSENT ; pour qui ABSENT (les données ne le disent pas), quels projets PRÉSENT (postes reliés) ;
  déroulé PRÉSENT ; liées PRÉSENT ; FAQ PRÉSENTE (2, redites) ; appel PRÉSENT.

## Reste
- **FAIL à lever en phase 3** : `contraste` /services/construction-neuve/ @1440 (« Vu sur Garage et piscine », #474a55 mesuré
  sur rgb(18,20,26)). Au navigateur la ligne est sur #fbf8f1 (fond calculé du `li`, ratio réel ≈ 8:1) ; la ligne est au
  pli (top 845 sur 900) à la position 0 : probable artefact de mesure, à vérifier (sinon remonter la section ou changer la
  couleur du `span`).
- page-pauvre restant (justifié : rien n'est gonflé, matière du dossier épuisée) : 8 fiches (182-235 mots), 6 services
  (205-244). Pistes si la QA l'exige : fondre les fiches les plus courtes (annexe bois, terrasses, combles) dans leur service.
- Fiches sans séquence : la galerie garde des vues floues (annexe-01, annexe-08 ; combles-amenages n'a que des photos
  floues) en tiers de largeur (pleine largeur à 390) : à trancher en phase 3.
- Phase 3 : QA complète des 20 pages, `FICHE.md`, `RAPPORT.md`. Captures 2b (1440, 390) au scratchpad seulement.
- Toujours vrai : sur /contact/, la ligne d'appel perd le téléphone sous 480 px (les coordonnées le portent) ; photo
  « Toiture » (`transformation-02`, en cours) faute de vue finie propre ; à 1024, relance des questions sur deux lignes.

## Pièges
- La View Transition capture la scène entière : sans `overflow: clip` sur `::view-transition-group(d13-question)`,
  l'ancienne question (7 blocs, plus haute) déborde sur la section Services pendant le repli (390).
- Flèche des réponses : la règle de base `.demande :is([data-champ]) .champ__option:not(…)::after` (0,4,1) bat
  `.champ__option:hover::after` : l'état passe par des variables (`--fleche-o`, `--fleche-x`) posées sur le label.
- Une capture Playwright pendant une View Transition sort vide si on ne fige pas : patcher `startViewTransition`,
  puis à `vt.ready` mettre `document.getAnimations()` en pause à `currentTime = t`.
- `titreSucces` commence par « Merci » mais ne dit jamais « envoyée » : rien ne part sans l'e-mail du visiteur.
- Avancer au clic seulement (`ev.detail > 0`) : les flèches du clavier cochent sans changer de question.
- Réponses en blocs dans une grille : sans `grid-template-columns: minmax(0,1fr)` sur `.reponses`, la liste
  `auto-fill minmax(min(100%,15rem),1fr)` déborde à 768 et 390 (855 px pour 768).

## Phase 3 (essai 1, build) · faite
- `qa/controle-build.json` (copié en `controle.json`) : 20 pages, 0 FAIL, 17 WARN (justifiés dans RAPPORT.md).
- Le FAIL contraste listé dans « Reste » est levé ; `FICHE.md`, `RAPPORT.md`, `apercu.png` écrits. Reste : revue.

## Révision 1 (26/12/2026) · détail : REVISION-1.md
- Fait : photo du héros d'accueil qui suit la réponse (`HEROS_ACCUEIL`, `<template>` dans `index.astro`, slot `photo` de
  `Demande.astro`), héros photo des fiches (`HEROS_FICHE`, `.tete__photo` ≤ largeur_max), galerie filtrée (nette, ≥ 400),
  séquence seulement avec 3 vues ≥ 1200, étapes en blocs (40 svh), « Copier le message » + adresse, titre réduit dès la
  question 2, « Autre chose » sur toute la rangée, phrases mécaniques réécrites, couverture combles = renovation-01.
- Contrôle : 0 FAIL, 18 WARN (`qa/controle-revision.json`). `apercu.png` recopié.
- Reste : h1 accueil 24ch, pavés BCE de /services/ (F2), déroulé relié (F2), F3 5/19-22.

## Révision 2 (26/12/2026) · détail : REVISION-2.md
- Fait : h1 « Entreprise générale à Malonne » + question en sous-titre, un seul téléphone, « Autre chose » neutre ; héros
  terrasse-03 (fini) en cadre carré fixe, `sizes` 50vw ; 390 : photo sous le h1, réponses en 2 colonnes ; pages service
  sans pavés ni ligne BCE, présentation par service (`PRESENTATIONS`), bouton devis + lien réalisations, « Voir aussi » ;
  /services/ sans pavés BCE ni déroulé ; netteté lue dans actifs.json brut (galeries et séquence sans floues) ; galeries
  1/2 colonnes ; séquence en blocs serrés (spécificité relevée) ; sous-grille des catégories de services.
- Non fait : envoi réel depuis le site (maquette statique, socle) ; grille « Avant d'envoyer », horaires du pied, nom
  d'en-tête à 390 (F3).
- Contrôle : 0 FAIL, 16 WARN (`qa/controle-revision.json`). `apercu.png` recopié.
- Piège : les règles de la révision 1 sur `.sequence__etape` (40svh) ne s'appliquaient pas (le style scopé du composant
  gagne à spécificité égale) ; préfixer `.sequence.sequence--photos`.

## Révision de collection (26/12/2026) · détail : REVISION-collection.md
- Fait : héros au repos `exterieur-05` (abords en pierre bleue, net, fini ; cahier aligné : `photo_ouverture`,
  `chantier_ouverture`, matrice 0 FAIL), une vue nette par service au survol (7 vues distinctes, « Autre chose » = repos) ;
  barre de progression masquée avant la première réponse (`data-commence`) ; « Continuer » (bouton principal) visible dès
  la question 1, message « Choisissez une réponse. » sans réponse.
- Contrôle : 0 FAIL, 16 WARN (`qa/controle-revision.json`). `apercu.png` recopié.
- Reste : défauts communs du socle (mots coupés, fiches, mailto, Deroule, pages pauvres) côté session mère.

## Révision finale 2 (26/12/2026) · détail : REVISION-final2.md
- Fait : légendes sans « Pendant le chantier » ; fiches à étapes empilées (photo à son ratio, plus de cadre collant) ;
  héros au repos annexe-05 (`sizes` calculé sur le recadrage) + rangée avec l'annexe en brique, cahier et matrice alignés
  (0 FAIL) ; combles réduits à ce que montre la photo ; « Dans la même famille » retiré ; services en deux colonnes ;
  contact recomposé ; déroulé d'accueil relié et illustré (exterieur-07) ; F3 de texte, filtres, 2×2, 404.
- Non fait : envoi réel (socle), harmonisation d'exposition des photos (F2 n° 16), bouton d'en-tête masqué (F3).
- Contrôle : 0 FAIL, 16 WARN (`qa/controle-revision.json`). `apercu.png` recopié.
