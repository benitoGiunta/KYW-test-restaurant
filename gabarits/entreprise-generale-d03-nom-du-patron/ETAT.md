# ETAT · gabarit entreprise-generale-d03-nom-du-patron

## Fait (phase 1, 22/12/2026)
- DESIGN.md, socle copié, polices, `src/data/site.ts`, photos du client, 13 pages (accueil, services, réalisations + 7 fiches, a-propos, devis, 404), composants Header (voie basse), CartoucheFixe, Feuille, Chantier, Services, Exemple, Footer + KywFooter.

## Fait (phase 2, 22/12/2026)
- Signature dans `src/motion/setup.ts` (setTransition) : rideau `#curtain` = 4 panneaux `.pli` (markup dans Base.astro, 2 sous 900 px) + intitulé `.pli__titre`. Rideau dans le cadre, z 45, sous la voie basse (cartouche et feuilles visibles). Replier gauche → droite (0,6 s / 0,4 s), déplier droite → gauche depuis le cartouche, focus h1 (`tabindex=-1`, sans contour). Classe `html.depli` (remise après `astro:after-swap`) garde le cartouche réduit visible sur l'accueil desktop pendant le pliage.
- Reduced motion : `#curtain { display: none }`, focus h1 au `astro:page-load` ; vérifié (0 reveal caché, focus H1, Tab → première case chantier).
- États hover/focus/actif (fin de `src/styles/base.css`, bloc « Phase 2 ») : aplat craie déplié (Devis, bouton, a.ligne), flèches `.fleche` (+6 px), filet brique 2 px sur cases liens, feuilles et fixe__tel, zoom 1,035 des photos. Anciens hover à couleur seule retirés. Hover sous `@media (hover: hover)`.
- Mobile : barre basse toujours complète (Feuilles | Téléphone | Devis), même en haut de l'accueil (masquage du réduit limité à ≥ 900 px).
- Comparaison avec l'étalon unionconstruction (planche à deux) : tient sur la composition et la typo ; « retire un accessoire » : pré-titre « Entreprise » visible supprimé (sr-only).
- og.jpg refait (capture 1200x630 de l'accueil).
- Captures ciblées (port 4504) : 1440 et 390, transition à 120/180/250 ms, arrivée, hover Devis/téléphone/feuille : 0 erreur console. Build OK (13 pages).

## Reste (phase 3)
- QA complète (captures, audit, axe, LCP, CLS), apercu.png, FICHE.md, RAPPORT.md. Rien n'est commité.

## Pièges et points à vérifier
- og.jpg : la 3e rangée du cartouche est coupée en bas à 1200x630 (acceptable, à refaire si une capture plus propre est voulue).
- Navigation pendant un pliage : `killTweensOf` remet les panneaux ; à vérifier au clic rapide double.
- Le 404 n'a pas d'intitulé de feuille sur le rideau (normal : aucun lien de navigation).
- Points phase 1 non regardés : 1024x768, largeur de la voie basse entre 900 et 1360 px, grille des chantiers.
- Titres et descriptions des chantiers illustratifs (marqués « description d'exemple »), méthode et TVA marquées « exemple ».

## Fait (phase 3, 22/12/2026)
- QA, corrections, apercu.png, FICHE.md, RAPPORT.md. Rien n'est commité.

## Fait (révision 1, 22/12/2026)
- Corrections de JURY-1.md : 11 faites sur 12 (7 F2, 4 F3), détail et preuves dans REVISION-1.md ; F3 n° 12 non faite (faux positif : cartouche réduit masqué par conception sur l'accueil bureau).
- Photos : variantes `-640.webp` et `-960.webp` dans public/photos (srcset par Photo.astro) ; toute nouvelle photo de plus de 700 px doit recevoir ses variantes.
- Build OK (13 pages). Rien n'est commité. Prochaine étape : jury 2.

## Pièges (révision 1)
- Une case à `aspect-ratio` garde `min-height: auto` (même avec `overflow: clip`) : une photo portrait l'agrandit ; image en `position: absolute; inset: 0` + `min-height: 0`.
- `.planche figure img` (ancienne règle) l'emportait sur `.planche__photo img` : sélecteur `.planche__case .planche__photo img`.
- `legend` d'un `fieldset` : `float: left; width: 100%` + `clear: both` sur les cases suivantes, sinon la légende déborde au-dessus.

## Fait (révision 2, 22/12/2026)
- Corrections de JURY-2.md : 4 F2 faites, F3 n° 5 en partie (photo des services), F3 n° 6 et 7 non faites ; détail et preuves dans REVISION-2.md.
- Fiche : mini-cartouche 5 cases (« à confirmer » marqué) ; une vue seule en demi-largeur à côté de la suite ; `sizes` selon le nombre de vues.
- Patron : cartouche photo réelle + faits + numéro à l'échelle du hero ; équipe en cases. Services : une case texte + photo à hauteur du texte, côté alterné.
- Build OK (13 pages). Rien n'est commité. Prochaine étape : jury 3.

## Pièges (révision 2)
- `sizes` d'une image doit suivre la largeur réelle de sa case : un 33vw sur une case pleine largeur sert la variante 640 et rend la photo floue.
- Une `.planche` flex à `flex-grow: 1` étire une vue seule sur toute la largeur : la traiter à part (`.planche--seule`).
