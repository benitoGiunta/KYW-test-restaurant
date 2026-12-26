# JURY-final3 · entreprise-generale-v3-d01 (verdict calculé par le workflow, recopié tel quel)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.8 < 7.2","4 F0/F1 (dont 1 des règles v3)","5 F2 design/usabilité > 2"],"note_stricte":6.8,"notes":{"design":6.5,"usabilite":7.5,"creativite":6.5,"contenu":6.5},"lecture_5s":{"que_fait":"Entreprise générale du bâtiment à Malonne, du gros œuvre à la salle de bain (H1 et sous-titre, accueil-1366x768.jpg et accueil 1440).","services":"Construction neuve et gros œuvre ; extensions et annexes ; rénovation et transformations ; toiture, isolation et façade ; aménagements intérieurs ; aménagements extérieurs.","contact":"0479 25 26 16 (lun.-ven. 8 h - 19 h) ou le bouton « Demander un devis », tous deux en haut à droite.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"ok","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6.5},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

## Corrections (ordre du verdict)
1. F0 contenu : fiche combles-amenages (src/data/direction.ts l. 135) : « une chambre ou un bureau profite d'une fenêtre de toit » donne aux pièces un usage absent de donnees.json, dossier.md et actifs.json ; retirer la proposition.
2. F2 design : fiche batiment-en-pierre à 1440 et 1024, étape « L'isolation de la façade » de la séquence : photo en largeur dans un cadre 3:4, le reste du cadre est noir.
3. F2 contenu : fiche garage-et-piscine : « sans reprendre le travail de l'autre » affirme un bénéfice de méthode absent des données.
4. F3 design : /realisations/ : la carte « Combles aménagés » est une petite image dans un grand passe-partout sombre (sources floues) ; la grille est désormais régulière.
5. F3 design : fiche combles à 1440 : bloc de trois petites images avec un vide à droite (sources de 200 à 300 px).
6. F3 design : fiches abords, bois et terrasse, salle de bain et maison en brique : vignettes « D'autres vues » petites dans une large bande sombre.
7. F3 design : /contact/ à 1440 : colonne des coordonnées nue, sans relief.
8. F1 design : realisations-normal-pleine.jpg et realisations-normal.jpg, carte « Combles aménagés » : une petite photo paysage flotte dans un grand rectangle noir, on croit à une image cassée. Choisir une couverture qui remplit le 3:4 (ou recadrer), et éclaircir.
9. F1 design : realisations-combles-amenages-normal(-pleine).jpg : le héros n'est fait que de vignettes sombres dans un grand vide. Même défaut sur la vignette flottante de terrasses-et-allees et sur les « D'autres vues » (annexe-bois-terrasse, garage-et-piscine, maison-brique). Mettre une grande image de tête, puis une galerie pleine largeur avec agrandissement.
10. F2 design : realisations-batiment-en-pierre-normal.jpg (1440, 1024) : dans « Le chantier, étape par étape », la photo paysage occupe le haut d'un cadre plus haut qu'elle et le bas reste noir. Donner au cadre le format de chaque photo ou recadrer ; à 768, mettre les images en pleine largeur au lieu d'environ 60 %.
11. F2 design : accueil-normal.jpg 1440 et accueil-1366x768.jpg : la seule photo du premier écran est une bande verticale étroite (environ 300 px), alors que la colonne de droite est aux deux tiers vide. Élargir la photo et réduire la « Zone de chantiers » à une ou deux lignes.
12. F2 contenu : realisations-*-normal-pleine.jpg et controle.json page-pauvre : chantiers sans commune, durée, demande du client ni résultat ; maison en brique et bâtiment en pierre n'ont en tête qu'une photo « En cours de chantier ». Ajouter ces faits (marqués illustratifs s'il le faut) et une vue finie quand elle existe.
13. F2 design : contact-normal-pleine.jpg : page grise et plate, colonne gauche en texte nu au-dessus d'un grand vide. Mettre numéro, bureau et zone dans un bloc en relief (fond crème), avec une photo de l'équipe ou une carte de la zone.
14. F2 contenu : services-*-normal-pleine.jpg : les étapes « Devis » et « Chantier » et le bloc « Un appel suffit pour commencer » sont identiques d'une page service à l'autre. Écrire une phrase propre au métier par étape, ou condenser le bloc commun.
15. F2 design : services-normal-pleine.jpg (1440, 1024) : la moitié gauche ne porte qu'un mot par famille et les photos restent petites. Passer le titre de famille au-dessus et agrandir les visuels.
16. F3 usabilité : realisations-normal.jpg, contact-normal-pleine.jpg, 404-normal.jpg : le numéro apparaît dans l'en-tête et de nouveau en géant juste dessous. N'en garder qu'un par écran.
17. F3 usabilité : accueil-normal-pleine.jpg 1440 et 1024, « Sur nos chantiers » : « Précédent / Suivant » au-dessus de trois cartes qui remplissent la rangée, rien n'annonce une suite. Laisser dépasser la carte suivante, ou retirer les boutons s'il n'y a rien à voir.
18. F3 contenu : accueil-1366x768.jpg : « province de Namur » et « province de Hainaut » sans majuscule en tête de ligne ; la légende « Annexes » n'apprend rien. Mettre les majuscules et une légende avec ouvrage et commune.
19. F3 design : accueil-normal-pleine.jpg 390 et 360 : vignettes de service trop petites pour reconnaître l'ouvrage. Les agrandir (environ 96 px).
20. F3 technique : controle.json image-surdimensionnee, /realisations/ à 390 : deux images servies à 2,3 fois leur taille affichée. Ajouter une largeur intermédiaire au srcset.
21. F1 design : R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md).
