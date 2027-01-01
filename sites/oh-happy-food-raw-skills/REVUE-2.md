# Revue raw-skills · Oh Happy Food · passe 2

Verdict : PUBLIABLE

Lecture en une ligne de l'idée du site : la fiche recette de Gwen (carte scotchée, titres surlignés, cases à cocher, étapes numérotées) sert à vendre ses ateliers de cuisine à Wépion.

Preuves : planches et rapports de `.shots-oh-happy-food-raw-skills-revue2/` (accueil, ateliers) ; script propre sur les 5 pages (dont gwen, infos, `404.html`, absentes du QA) à 360, 390, 768, 1024 et 1440 px : console, axe, débordement, nav, liens, clavier, cases. Le build n'a pas été relancé : `dist/` est postérieur à `src/`.

Mesures : 0 erreur console, 0 réponse >= 400, 0 lien interne mort, aucun débordement (25 cas), un `h1`, `noindex` et mention partout, axe sans violation hors `image-redundant-alt` mineure (accueil). LCP mobile 1708 ms, CLS 0 (QA).

## Vérification de REVISION-1

| Finding | État | Preuve |
|---|---|---|
| F0-1 plan faux | vérifié | aucun `svg.plan` ; infos : adresse et itinéraire seuls |
| F1-1 positionnement mobile | vérifié | « sans gluten », « index glycémique », « végétarien », « vegan » présents aux 5 largeurs |
| F1-2 nav rognée | vérifié | nav 320/320 à 360, 350/350 à 390 ; planches m-01 |
| F1-3 tarifs | vérifié | chapeau ateliers : prix fixe parent-enfant, prix de départ teambuilding |
| F1-4 procédure inventée | vérifié | chapeau infos réécrit, « voie la plus simple » absent du dist |
| F2-1 « sur demande » | vérifié | « Prix des ateliers à thème et du traiteur : à voir avec Gwen. » |
| F2-2 8 personnes | vérifié | ateliers à thème « dès 8 personnes », une fois sur la carte teambuilding |
| F2-3 prix ambigu | vérifié | « Atelier parent-enfant : 65 € le duo » |
| F2-4 petites mains | vérifié | absent du dist |
| F2-5 listes répétées | vérifié | liste teambuilding supprimée, coches au parent-enfant |
| F2-6 « 6. » | vérifié | planche d-06 |
| F2-7 indice de défilement | vérifié | affiché à 360, 390, 768, masqué à 1024 et 1440 ; liste 1434/390, focalisable ; plus de violation axe |
| F2-8 flèches | vérifié | captures gwen et infos, planches : flèches sur la ligne du lien |
| F2-9 phrase du client | vérifié | « Parce que manger, c'est la santé ! » sur Gwen |
| F2-10 « 5 » orphelin | vérifié | captures gwen 1440 et 390 |

15 corrections annoncées, 15 vérifiées, aucune régression trouvée.

Alertes du QA écartées : « focus invisible » sur 3 cases (contour porté par le `svg` voisin, visible sur capture ; 40 Tab parcourent toute la page puis reviennent) ; violation de contraste de la « 404 » (page générique de la racine servie par `serve.mjs`, hors site ; le `404.html` du site n'a aucune violation).

## Scores /10
- Design : 7. Métaphore tenue sur les 5 pages ; surligneur partiel sur les libellés cochés à deux lignes.
- Usabilité : 8. Nav entière à 360 px, formules signalées, 6 cases cochables au clic.
- Créativité : 7. Cases à cocher, plaque du goûter, fiche réelle photographiée.
- Contenu : 8. Aucun fait faux trouvé ; restent des répétitions et surtitres.
- Technique : 9. 0 erreur, 0 débordement, CLS 0, clavier complet.

## Findings (aucun F0, F1 ni F2)

### F3, nouveaux
- **N-1** `src/pages/ateliers.astro`, appel final : « Gwen vous répond » est un engagement qu'aucune source ne donne. Terminer la phrase à « vos dates. ».
- **N-2** `src/styles/mouvement.css`, `.coche span` : sur un libellé à deux lignes coché, le jaune couvre mal les deux lignes (capture accueil 390 cases cochées). Ajouter `box-decoration-break: clone`.
- **N-3** `src/pages/index.astro`, photo du hero : l'`alt` dit « légumes, fruits et graines » alors qu'on voit aussi saumon, œuf et pain.
- **N-4** `src/pages/infos.astro` : « chez le client » sous le titre « À Wépion, ou chez vous » ; écrire « chez vous ».

### F3, repris de la passe 1 (hors périmètre de la révision, toujours présents)
- **F3-1** étiquette « Agave Syrup » lisible sur le premier bocal (gwen).
- **F3-2** répétitions « La recette de la maison » / « Cinq ingrédients de la maison ».
- **F3-3** surtitre au-dessus de presque chaque titre.
- **F3-4** cases du hero sans invite visible.
- **F3-5** numéros des formules sur une ellipse très étirée à 390 px.
- **F3-6** `alt` identique à la légende sur la plaque (axe mineur, 6 cas).

À confirmer avec le client (sans changement) : e-mail `gwen@ohhappyfood.be` ou gmail ; lieu de La Plante.

## Ce qui est bien
1. Aucun faux menu, horaire ni avis ; les prix affichés sont ceux du dossier.
2. Le positionnement (sans gluten, IG bas, vegan) est visible dès le hero sur mobile.
3. Nav courte à trois liens, appel et formulaire à portée sur chaque page.
