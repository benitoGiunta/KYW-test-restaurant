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
