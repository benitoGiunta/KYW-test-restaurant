# ETAT d04 « La main passe »

## Fait (phase 1, structure et contenu)
- DESIGN.md ; copie du socle consultants-gestion ; motion M2 ; polices locales.
- Pages : accueil, /expertises, 8 fiches, /etudes-de-cas, /cabinet, /contact, /proposition, 404 (15 pages).
- Fichiers propres : src/data/contenu.ts (voix, passations), src/styles/passage.css, src/components/{Passation,Suite}.astro.
- Build OK ; controle-gabarit : voir la ligne « Contrôle » ci-dessous.

## Fait (phase 2, signature, 24/12)
- Signature « le témoin passe » : src/motion/passations.ts (genre `passations` de motion/gsap.ts), src/styles/signature.css ; scène `.passations__scene`, h2 visible et jauge en bureau. Détail dans DESIGN.md § Signature.
- Épinglage CSS sticky 145 vh (mesuré : course_vh 145 à 1440) ; 390 sans épinglage (filet vertical au scrub). Clavier : focus d'un lien masqué → la course vient à sa passation. Réduit : statique (vérifié).
- États : survol des lignes (filet framboise), liens, bouton :active. Mouvement au repos : aucun (décision écrite).
- Preuves : capture-gabarit --pages accueil (1440, 390, normal et réduit) ; capture ciblée 0/50/100 % de la passation 1, 50 % de la 3, 100 % de la 5, à 1440, 1024 et 390 ; planche à deux avec matrix ; aucune pageerror.

## Fait (phase 2b, pages intérieures, 24/12)
- Témoin intérieur `src/components/Temoin.astro` (dernier enfant de la colonne `.jour` d'un `.partage`) : verbe framboise arrêté à la jonction ; axes inversés par rapport à l'accueil (bureau : à cheval sur le haut de la ligne de partage, filet 3 px qui descend le long de la ligne ; mobile : filet horizontal sur la jonction clair | nuit). Variantes `page`, `cas` (plus petit), `mini` (404 : au pied de la ligne, l'en-tête collant cachait le haut). Verbes dans `contenu.ts` → `temoins` ; études de cas : verbe de la passation (5) ou de la source (R-Medic, SI-HBEL, Houppe, Solidfog).
- Fiches : périmètre des expertises sans déroulé = résumé découpé en items dans la colonne « Avec Closing » (`perimetres`) ; « Dans la même conversation » (`voisines`, lien tiré du résumé/déroulé) ; « Le cabinet en a écrit » (`lectures`, ressources[] par date) ; acquisition : inscription acquéreur (lien externe de la source).
- 404 : une phrase de plus et le témoin « par ici ».
- Premier bloc (sonde Playwright) : accueil 361 / 348 px (1440 / 390) ; /expertises 385 / 264 ; fiche 342-432 / 242-283 ; études de cas, cabinet, proposition 295 / 264 ; contact 327 / 292 ; 404 630 / 644. Aucun chevauchement du témoin, aucun débord, aucune pageerror.
- Mots visibles (controle 24/12) : / 359 ; /expertises 309 ; /etudes-de-cas 1403 ; /cabinet 460 ; /contact 196 ; /proposition 213 ; 404 58 ; fiches : cession 467, acquisition 337, évaluation 287, levée de fonds 273, montage 259, conseil stratégique 255, reporting 237, transmission familiale 208.
- Contrôle phase 2b : 15 pages, 0 FAIL, 6 WARN (page-pauvre des 6 fiches peu documentées, au-dessus de la moitié du seuil ; cahier : « plus courtes, sans remplissage » ; exemples.json entièrement utilisé), puis 4 pages recontrôlées après retouche : 0 FAIL.

## Reste
- Fiches sous 300 mots (WARN assumé, aucune matière de plus dans les données) : évaluation, levée de fonds, montage, conseil stratégique, reporting, transmission familiale.
- Phase 3 : QA complète, apercu.png, FICHE.md, RAPPORT.md.

## Pièges
- La grille de Passation réserve un padding-bottom de 10u dans les DEUX colonnes pour le témoin (sinon chevauchement-texte).
- Verbe en framboise : bloc framboise à texte ivoire, pour rester lisible à cheval sur les deux fonds.
- En-tête 1024-1279 px : « Accueil » masqué et téléphone remplacé par « Appeler » (passage.css), sinon le nom est tronqué.
- /contact passe action={null} à Base (pas de bouton d'en-tête qui pointe vers la page courante).
- WARN phrases-copiees-accueil : secteurs des références répétés sur l'accueil et les pages intérieures (données).
- Contrôle phase 1 (24/12) : 15 pages, 0 FAIL, 9 WARN.
- Contrôle phase 2 (24/12) : 15 pages, 0 FAIL, 7 WARN (page-pauvre ×7, pour la phase 2b), 168 s.
- Signature : les règles de signature.css sont préfixées `.passations.est-…` (spécificité 0,3,0) pour battre le style scopé de Passation.astro (0,2,0, ordre de bundle non garanti). Le h2 de la section est dans la scène (sr-only hors bureau, rendu visible sous .est-epinglee).

## Phase 3 (QA, essai 1, étape build, 24/12)
- Build OK ; capture-gabarit (qa/captures) ; controle-gabarit (qa/controle-build.json) : 15 pages, 0 FAIL, 6 WARN justifiés.
- FICHE.md, RAPPORT.md, apercu.png écrits. Aucun code modifié. Reste : la revue (jury).

## Révision 1 (jury p1 A_REVISER, 25/12)
- Corrections : voir REVISION-1.md (F1 ×3 faites, F2 ×11 faites dont la 15 en partie, F3 ×7 sur 8).
- Contrôle révision 1 : 15 pages, 0 FAIL, 3 WARN (page-pauvre ×3), qa/controle-revision.json.
- Reste : WARN page-pauvre évaluation / montage / reporting (aucun cas de la source à rattacher) .

## Révision 2 (jury p2, 25/12)
- JURY-2.md recopié ; REVISION-2.md écrit. Contrôle : qa/controle-revision.json, 15 pages, 0 FAIL, 5 WARN (page-pauvre au-dessus de la moitié du seuil).
- Signature : passation en 5 rangs (noms | vide | témoin 8rem | vide | faits), côtés en display: contents ; l'entreprise (`.passation__bagage`) voyage sur le filet avec le verbe ; le cédant pâlit après la ligne, un trait framboise se tire au-dessus du repreneur ; faits (métier, opération) et « Le rôle après » en bas.
- Accueil : portraits de l'équipe (Portrait.astro). Fiches : précisions + question (contenu.ts → precisions), méthode renvoyée vers /cabinet#methode, registre compact en tableau. Études de cas : sommaire, filtre radio (CSS :has), enjeu / issue / rôle, suites repliées.
- Reste : apercu.png non recopié (le haut de l'accueil, tête et h1, n'a pas changé) ; 5 passations du cahier non rétablies (voir REVISION-2) ; filet carmin des fiches (F3 16) non traité.

## Révision finale (revue de collection, 25/12)
- REVISION-collection.md : F0 FUSACQ et 4 F1 faits (diagonale cédant → verbe → repreneur, panneau sombre et repreneur qui arrivent avec l'entreprise, noms à l'échelle d'affiche, études de cas sur rôle + fait + issue).
- Contrôle : qa/controle-revision.json, 15 pages, 0 FAIL, 5 WARN (page-pauvre). apercu.png régénéré.
- Pièges : le panneau sombre est le ::before de la passation (isolation: isolate, z-index −1) ; la première passation est jouée par un tween à l'entrée (intro.v), pas par la course.

## Révision finale 2 (jury final, A_REVISER, 25/12)
- JURY-final2.md recopié ; REVISION-final2.md écrit. Contrôle : qa/controle-revision.json, 15 pages, 0 FAIL, 5 WARN (page-pauvre). apercu.png recopié (bandeau resserré).
- Signature : plus de bagage sur le filet (verbe seul, au milieu du filet à t = 1), pan encre fixe et repreneur en fondu, cédant à pleine encre ; mobile : verbe sur la jonction, filet en L.
- Fiches : questions du dirigeant dans « Avant », interlocuteur (Portrait + phrase du parcours) dans « Avec Closing », témoin réservé aux transmissions.
- Reste : cas et livrables des fiches peu documentées, URL des publications (a-demander), 1024×768 repreneur 23 px sous le pli.

## Révision finale 3 (jury final 3, A_REVISER, 25/12)
- JURY-final3.md recopié ; REVISION-final3.md écrit. Contrôle : qa/controle-revision.json, 15 pages, 0 FAIL, 0 WARN.
- Fiches : plus d'interlocuteur (F0) ; « Avant » = situation du dirigeant + questions (`avant`), texte descriptif dans « Avec Closing », « Le bon moment » (`moments`) sur les 4 fiches courtes ; plus de témoin entre Avant et Avec.
- Paires de noms (études de cas, cas des fiches) : `.paire-tete` + `.partage.a-paire` (passage.css) ; cédant nommé (`casCedants`) quand la source le nomme.
- Signature : transition à durée fixe (1,1 s) à chaque changement de passation ; noms sur une ligne sous 860 px de haut.
- Reste : 3 passations au lieu de 5 ; fiches au même gabarit (pas de cas au dossier pour 4 d'entre elles) ; portraits orphelins.
