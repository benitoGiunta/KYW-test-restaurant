# ETAT d05 « Trois associés » (consultants-gestion)

## Phase 1 (structure, contenu, voix) : FAITE le 2026-12-24
- Build OK (23 pages) : `scripts/q.sh consultants-gestion-d05-build node scripts/build-site.mjs gabarits/consultants-gestion-d05`.
- `controle-gabarit` : 0 FAIL, 25 WARN (page-pauvre 15, meta-description-longueur 5, phrases-copiees-accueil 5).
- 1440x900 et 390x844 : h1, trois noms et trois visages sans défiler ; pas de débordement à 390 ; polices locales chargées.
- DESIGN.md (concept, système, wireframes, 20 consignes).
- Voix et textes réécrits d'exemples.json : `src/data/voix.ts`. Apparence : `styles/tokens.css`, `styles/gabarit.css`.
- Composants ajoutés : `TroisAssocies.astro` (heros, fiches, bande, vignettes), `Invitation.astro`, `LeCabinet.astro`.
- En-tête : « Demander un entretien » (V1, `data/navigation.ts`).

## Phase 2 (signature, art direction, mouvement) : FAITE le 2026-12-24
- Build OK (23 pages). Détail du mouvement : DESIGN.md, « Mouvement M1 ».
- `TroisAssocies.astro` : flex-grow 1 → 2 (survol, focus), 3 au toucher sous 900 px (premier toucher élargit,
  second ouvre la fiche), filet en pseudo-élément, pose des filets, filet fond de 1 px entre colonnes, script pageswap.
- `Photo.astro` : prop `immediat` (chargement immédiat sans priorité) pour les deux portraits non LCP du premier écran.
- Transition de vue : `styles/gabarit.css` (@view-transition, classes portrait/nom), `/cabinet/[id]` (noms sous
  no-preference), `index.astro` (pagereveal au retour, `link rel=expect`).
- /etudes-de-cas : ouverture en 0,45 s puis texte qui monte ; survol de « Lire le cas ».
- Preuves (script de capture ciblée, port 5488) : 1440 repos 3 × 480 px ; survol de Rémy Templier 720 / 360 / 360 ;
  transition figée à mi-course puis arrivée sur sa page ; 390 repos 3 × 130 px, toucher 234 / 78 / 78 sans texte
  coupé (noms 66 px dans 78), reste sur l'accueil, second toucher ouvre la fiche. Reduced motion : état final statique.
  capture-gabarit accueil 1440/390 normal/réduit : 0 erreur, aucun épinglage. Étalon juxtapose mis en regard.
- Console : une seule erreur, « Transition was aborted… opt-in disabled », quand Chromium sans tête saute la
  transition (une fois sur deux en 390) ; pas d'erreur du gabarit.

## Phase 2b (pages intérieures) : FAITE le 2026-12-24
- Build OK (23 pages). `controle-gabarit` complet : 0 FAIL, 0 WARN (199 s, avant le seul réglage CSS du portrait à 90svh).
- Variantes de signature : `/expertises/[id]` colonnes bord à bord `colonnes--elargir` (gabarit.css : filet vert 3 → 8 px
  et flex-grow 1 → 1,45 au survol ou focus, mesuré 523/443/411 → 464/397/515 px) ; `/cabinet/[id]` bande des associés
  (`TroisAssocies sauf=<id>`, classe `ta--deux` et cadrage 20 % à deux colonnes) ; /expertises bande ; /cabinet fiches ;
  /contact vignettes ; /proposition un portrait ; 404 sans portrait.
- Contenu propre : fiche d'expertise = cas liés (secteur, année, 1re phrase du contexte si ≤ 2 cas), registre des
  opérations du type en section (`#registre`, colonnes), voisines de la famille avec résumé, publication rattachée par
  sujet (`lectureDe`, voix.ts), méthode détaillée (`LeCabinet methode="detaillee"`, `texteDesTemps`) ; page de personne
  = méthode détaillée, premier échange et bureaux (sans téléphone propre), bande des associés.
- Phrases copiées de l'accueil supprimées : texte des familles retiré de `LeCabinet` (métiers) et de la fiche ;
  /etudes-de-cas « Secteur : … » et « Chiffre déclaré par le cabinet : … » ; secteur + année sur les fiches.
- Méta des pages de personne allongées (≥ 70 car.) ; 404 portée à 49 mots.
- Mots visibles : / 385 · /expertises 302 · cession 801 · acquisition 535 · levée 517 · évaluation 439 · montage 386 ·
  conseil stratégique 359 · reporting 357 · transmission 352 · /etudes-de-cas 651 · /cabinet 399 · Franeau 493 ·
  Templier 414 · Claes 412 · Mont 436 · De Roo 385 · Demeyer 417 · Dehout 483 · Seghers 518 · /contact 256 ·
  /proposition 213 · 404 49.
- Premier bloc 1440 / 390 (accueil 824 / 780) : /expertises 450/512 · cession 2296/2806 · reporting 869/1171 ·
  /etudes-de-cas 362/343 · /cabinet 362/343 · Templier 825/1329 (colonne de texte, 1 px de l'accueil par hasard ;
  composition différente : portrait 734 px + texte) · De Roo 734/1187 · /contact 306/305 · /proposition 364/408 · 404 467/468.
  Aucun débordement, aucune erreur de page.

## Reste
- Phase 2b : vérifier visuellement /etudes-de-cas ouvert à 1440 (non capturé) ; capture-gabarit --pages toutes non
  lancée (script ciblé de 11 pages × 2 largeurs à la place).
- Phase 3 : QA, controle-gabarit (non relancé en phase 2), FICHE.md, RAPPORT.md, apercu.png ; lire les WARN.

## Pièges
- Cadrage des portraits en bande basse : `object-position: 50% 33%` (à 24 %, le menton est coupé).
- `page-pauvre` compare /cabinet/[id] au minimum de /cabinet (350) et les fiches à celui de /expertises (300).
- Transition de vue : ne jamais poser `view-transition-name` en dur sur l'accueil (trois portraits nommés traînent) ;
  noms au pageswap seulement, et sur la page d'arrivée sous `prefers-reduced-motion: no-preference`.
- Sous 900 px, toute colonne resserrée (toucher ou focus) passe son nom en Karla 14 px : l'Archivo large ne tient pas
  dans 78 px.

## Phase 3 (QA build, essai 1) : FAITE le 2026-12-24
- Build OK (23 pages) ; `controle-gabarit` : 0 FAIL, 0 WARN (`qa/controle-build.json`).
- capture-gabarit : 1040 captures, 0 erreur (`qa/captures/`, ~70 Mo, 521 s sous charge).
- Correction : bande à deux colonnes (`ta--deux`) coupant les visages, voir RAPPORT.md (captures des fiches de personne
  antérieures à la retouche).
- FICHE.md, RAPPORT.md, apercu.png écrits. Rien de commité.

## Révision heros (planche tour 1, paire d05/d15) : FAITE le 2026-12-24
- Rémy Templier premier portrait (à gauche, LCP) via `ORDRE_ASSOCIES` dans `src/data/voix.ts` ; David Franeau reste l'ouverture de d15.
- Mesure 1440/390, normal/réduit : 1re photo du premier écran = remy-templier. controle-gabarit 0 FAIL, 0 WARN. Détail : REVISION-heros.md.

## Phase 3, étape heros (essai 1/2) : FAITE le 2026-12-24
- Build OK (23 pages) ; capture-gabarit complète : 1040 captures, 0 erreur ; controle-gabarit : 0 FAIL, 0 WARN
  (`qa/controle-heros.json`). Aucune retouche de code. FICHE.md, RAPPORT.md, apercu.png à jour. Rien de commité.

## Révision 1 (jury p1, A_REVISER 6,3) : FAITE le 2026-12-25
- 20 corrections traitées (19 faites, la n° 12 gardée dans le système sans attribution, consigne 17) : détail dans REVISION-1.md.
- `LeCabinet` = rappel court ; /etudes-de-cas : premier cas ouvert, récits titrés, registre groupé et replié ; bande en ratio.
- controle-gabarit : 0 FAIL, 11 WARN page-pauvre (`qa/controle-revision.json`). Rien de commité.

## Révision 2 (jury p2, A_REVISER 6,65) : FAITE le 2026-12-25
- 25 corrections : 21 faites, 1 en partie (fiches minces : liste « Ce que recouvre la mission »), 3 non faites
  (signature des cas et expertises et visage de /proposition : consignes 17 et 20, sans donnée ; logo KYW : socle). Détail : REVISION-2.md.
- Fiche d'expertise : deux colonnes égales, cas en bande pleine largeur (situation, cabinet, issue), registre replié
  après 5 lignes, famille en bas ; `colonnes--elargir` retiré des fiches. /etudes-de-cas : cas ouvert sur toute la largeur.
- Accueil : section des parcours fondue dans les portraits (phrase + « Lire le parcours ») ; chiffre 23 en grand, source en note.
- Fiches de personne : même cadre 3:4 de 480 px, collant ; bureaux en une ligne. /contact : formulaire en tête. 404 : trois vignettes.
- controle-gabarit : 0 FAIL, 13 WARN page-pauvre (`qa/controle-revision.json`). apercu.png recopié. Rien de commité.

## Révision finale (revue de collection) : FAITE le 2026-12-25
- 5 corrections faites (F0 méta-discours, F1 visages /cabinet, F1 rôle du cas selon garde-fou 3.2, F1 cas repliés à 390, F2 transition portrait étendue aux vignettes et texte qui monte après le portrait). Détail : REVISION-collection.md.
- Nouveaux éléments : `operationDuCas`, `roleCourt`, `titreCas`, `roleCas` (voix.ts) ; `CAS_OUVERTS` (fiche d'expertise) ; `profil-texte` (transition).
- controle-gabarit : voir REVISION-collection.md. Rien de commité.

## Révision final 2 (jury final, A_REVISER 6,65) : FAITE le 2026-12-25
- 22 corrections : 19 faites, 1 en partie (blocs communs des profils, page-pauvre), 2 non faites (signature déjà en place ; visage de /proposition, consigne 20). Détail : REVISION-final2.md.
- Nouveaux : `typeCas`, `lienPublication` (voix.ts), prop `tailles` de TroisAssocies, `.profil__marge`/`.profil__complement`.
- controle-gabarit (port 5488 du serveur déjà lancé) : 0 FAIL, 14 WARN page-pauvre. apercu.png recopié. Rien de commité.

## Révision final 3 (jury final, A_REVISER 6,6) : FAITE le 2026-12-25
- 28 corrections : 24 faites, 2 en partie (moment signature sans lien associé → opérations, consigne 17 ; fiches maigres), 2 non faites (mention FUSACQ, écarts au cahier). Détail : REVISION-final3.md.
- Accueil : portraits 540 px à 1440×900 (60 vh), nom sous la photo, bio en volet au survol/focus/toucher. Nouveau composant `OperationsCabinet` (remplace `LeCabinet` sur fiches de personne et fiches sans cas). Cas d'expertise repliés partout.
- controle-gabarit (port 5488) : 0 FAIL, 13 WARN page-pauvre. apercu.png recopié. Rien de commité.
