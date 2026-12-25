# JURY final3 · entreprise-generale-v2-d08

Verdict calculé par le workflow (recopié tel quel).

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.75 < 7.2","5 F0/F1","7 F2 design/usabilité > 2"],"note_stricte":6.75,"notes":{"design":6.5,"usabilite":7,"creativite":7,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7.5},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"partielle"}
```

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | design | Accueil, « Six réalisations » (1440 et 1024) : la colonne centrale reste vide à côté de la grande tuile, ce qui laisse un grand trou dans la grille. |
| 2 | F2 | creativite | Signature partielle : le cahier demande quatre traits de rappel pleins au repos ; un seul (le repère actif) est tracé à 1440 et aucun à 390. |
| 3 | F2 | design | Photos verticales minuscules dans des boîtes grises (fiches bâtiment en pierre, combles, salle de bain, terrasses) ; service rénovation avec une photo portrait étroite et une large zone vide. |
| 4 | F2 | design | La section annexe de l'accueil montre deux photos repérées au lieu des quatre prévues par la structure du cahier. |
| 5 | F2 | contenu | Chapeau « L'étape suivante d'une annexe de ce type » : les photos sont du même chantier que le héros (annexe-brique-foncee), la formulation laisse croire à une autre annexe. |
| 6 | F2 | contenu | Phrases de l'accueil recopiées sur les services, la zone et les fiches (10 WARN phrases-copiees-accueil). |
| 7 | F2 | usabilite | /realisations/ à 390 : les grandes étiquettes blanches des repères masquent en partie l'ouvrage nommé. |
| 8 | F3 | usabilite | Fiche garage et piscine : colonne épinglée trop longue (WARN epinglage-trop-long) ; entrées « Planche n » peu parlantes. |
| 9 | F3 | design | Héros : l'ordre des repères (portique, étais, baie, murs) diffère de la consigne (portique, murs, étai, baie). |
| 10 | F3 | contenu | « Deux ouvriers qualifiés, Un apprenti » (majuscule au milieu) ; notes de service au ton administratif (capacités au registre public) ou générales (extensions : « La question se règle en préparant le chantier »). |
| 11 | F3 | usabilite | Carte de la zone lettrée A à D : les provinces ne sont pas écrites sur la carte. |
| 12 | F1 | design | planche-accueil-normal-pleine.png et planche-accueil-normal.png (1440, 1024), « Six réalisations » : la grille décalée laisse un grand vide au milieu, qui ressemble à des images non chargées. Passer en grille pleine (une grande et deux empilées à hauteur égale, ou 3 x 2). |
| 13 | F1 | design | planche-realisations-batiment-en-pierre-normal-pleine.png, -combles-amenages-normal.png, -salle-de-bain-sous-toiture-normal.png, -terrasses-et-allees-normal-pleine.png : à 1440 les photos portrait sont des vignettes perdues dans une colonne vide. Les agrandir (hauteur d'écran, légende à côté) ou les apparier. |
| 14 | F1 | contenu | planche-accueil-normal.png, légende sous le hero : « Étais : poste « Annexes » du lot Extensions et annexes » se lit comme une sortie de base de données. Écrire une phrase par repère qui dit à quoi sert l'élément et ce que le client y gagne. |
| 15 | F1 | contenu | planche-realisations-*-pleine.png et controle.json (page-pauvre, 162 à 237 mots sur les neuf fiches) : photos et étiquettes sans récit. Ajouter la demande, l'état de départ, les travaux faits, la commune et l'année, et marquer l'ordre avant, en cours, fini. |
| 16 | F1 | design | planche-entreprise-normal-pleine.png : aucune image, un mur de données de registre, puis les mêmes données répétées en cartes. Montrer le fondateur ou l'équipe sur chantier (à défaut une photo de chantier à repères) et supprimer la redite. |
| 17 | F2 | contenu | planche-realisations-normal-pleine.png et planche-realisations-annexe-bois-terrasse-normal-epingles.png : l'annexe en bois, en tête de liste, est montrée en chantier et dite « en cours » alors que sa fiche contient des photos « fini » bien plus fortes. Mettre la vue finie en couverture. |
| 18 | F2 | creativite | planche-accueil-normal-pleine.png et planche-realisations-normal-pleine.png : sur les vignettes, un « 1 » seul et un grand cartouche blanc cachent le sujet (marches, baignoire, fenêtre de toit) sans rien relier. Les retirer, ou montrer 2 à 4 repères avec légende sous l'image. |
| 19 | F2 | contenu | planche-services-toiture-facade-normal-pleine.png, planche-services-construction-neuve-normal.png, planche-services-interieur-normal.png : le texte de service parle de « capacités enregistrées au registre public depuis le 4 août 2010 ». Le remplacer par ce qui se vérifie avant de chiffrer, comme sur les pages rénovation et extensions. |
| 20 | F2 | usabilite | planche-accueil-normal-pleine.png (1440) : le tableau « Qui fait vos travaux », les légendes, descriptions et statuts gris sont minuscules. Texte à 14 px au moins, étiquettes à 12 px, gris plus foncé. |
| 21 | F2 | contenu | planche-realisations-garage-et-piscine-normal-pleine.png et -maison-brique-baie-cintree-normal-pleine.png : « Planche 1 à 6 · 3 repères » ne dit rien. Nommer chaque lien (Fondations, Dalle, Mur en blocs) et remplacer « poste » et « lot » par des mots de client. |
| 22 | F2 | contenu | controle.json, phrases-copiees-accueil (entreprise, zone, cinq services, garage, annexe brique foncée) : réécrire les phrases reprises mot pour mot de l'accueil. |
| 23 | F2 | creativite | planche-zone-normal-pleine.png : carte sans aucun nom, lettres A à D à décoder dans la liste. Écrire les noms sur la carte et situer Malonne et Namur. |
| 24 | F2 | design | planche-realisations-normal-pleine.png (1440, 1024) : les deux cartes empilées dépassent la grande et laissent un blanc sous elle. Aligner les hauteurs. |
| 25 | F2 | contenu | planche-realisations-garage-et-piscine-normal-pleine.png : aucune photo ne montre ni ne nomme le garage annoncé par le titre. Ajouter la photo ou renommer la fiche. |
| 26 | F2 | usabilite | planche-accueil-normal.png : le repère 3 « Baie courbe en attente » est posé sur l'assise au sol et aucune baie ne se voit. Tracer la courbe ou le nommer « Assise de la baie courbe ». |
| 27 | F3 | contenu | planche-entreprise-normal-pleine.png : « Deux ouvriers qualifiés, Un apprenti », majuscule fautive sur « Un ». |
| 28 | F3 | design | planche-404-normal.png : le cadre vide avec « ? » ressemble à une image cassée. Y mettre une photo de chantier portant le repère « ? ». |
| 29 | F3 | design | planche-devis-normal-pleine.png (1024, 768) et planche-entreprise-normal-pleine.png : cartes orphelines (2+1, 4+1, 3+2). Ajuster le nombre de colonnes. |
| 30 | F3 | usabilite | controle.json, epinglage-trop-long, et planche-realisations-garage-et-piscine-normal-epingles.png : colonne épinglée sur 221 vh. Raccourcir ou faire suivre à la colonne la planche en cours. |
| 31 | F3 | design | planche-devis-normal.png (1440) : la moitié droite reste vide pendant la saisie. Y placer « Après votre demande ». |
