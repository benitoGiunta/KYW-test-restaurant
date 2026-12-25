# Jury final 3 — entreprise-generale-v2-d04 (verdict calculé par le workflow)

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 6.65 < 7.2", "5 F0/F1", "6 F2 design/usabilité > 2"], "note_stricte": 6.65, "notes": {"design": 6.5, "usabilite": 7, "creativite": 6.5, "contenu": 6.5}, "etalon": {"lecture": "en_dessous", "gabarit": {"design": 7, "creativite": 6.5}, "etalon": {"design": 8, "creativite": 7}}, "signature_image_fixe": "tenue"}
```

- Verdict : **A_REVISER**
- Motifs : note stricte 6.65 < 7.2 ; 5 F0/F1 ; 6 F2 design/usabilité > 2
- Notes : design 6.5, usabilité 7, créativité 6.5, contenu 6.5 (note stricte 6.65)
- Étalon : en dessous (gabarit design 7 / créativité 6.5 ; étalon 8 / 7) ; signature image fixe : tenue

## Corrections (dans l'ordre du verdict)

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | contenu | Grange : « Avant, pendant, après » (fiche batiment-en-pierre) et « du début à la fin » (accueil) alors que la dernière vue (transformation-03) est en cours, abords en terre. Intituler sans « après » ni « fin ». |
| 2 | F2 | design | Séquence de la grange à 1440 et 1024 (accueil et fiche) : photo plafonnée à 500 px, grand fond nu dessous ; sur la fiche, la section « Les travaux » ne contient que deux liens. |
| 3 | F2 | creativite | /services/construction-neuve/ : la carte active change à l'épinglage mais la photo reste la même aux cinq positions. Changer la photo avec le poste ou retirer l'effet. |
| 4 | F2 | contenu | /realisations/terrasses-et-allees/ : le héros montre une terrasse en bois composite et une pelouse sous le titre « Terrasses et allées en pierre bleue ». Ouvrir sur une vue en pierre bleue ou en dalles. |
| 5 | F2 | contenu | /entreprise/ : les engagements prévus au cahier (qualité, écoute, présence, transparence, passion) sont absents de la page ; ils ne figurent que sur l'accueil. |
| 6 | F2 | contenu | /entreprise/ (entreprise.astro:36) : « ses accès à la profession couvrent 10 métiers du bâtiment » est un compte dérivé de la liste BCE qui inclut « entreprise générale » comme un métier. Retirer le nombre. |
| 7 | F3 | design | Accueil 1440 et 1024 : grand vide sous la photo « Ce que l'équipe prend en main » face aux six cartes. |
| 8 | F3 | design | Fiches réalisation : le titre « Les travaux » est redit par le libellé « LES TRAVAUX » juste dessous. |
| 9 | F3 | contenu | /realisations/ : vues en cours (maison en échafaudage, gros œuvre, façade bâchée) sans statut ni cartouche ; sur la fiche grange, « Avant travaux » est redit dans la légende. |
| 10 | F3 | contenu | /devis/ : sous-titre « Vos travaux, et où. » bancal. |
| 11 | F3 | design | /zone/ : aucun visuel (les données ne donnent aucun contour de zone). |
| 12 | F1 | design | planche-realisations-normal.png, planche-services-construction-neuve-normal.png, planche-realisations-annexe-brique-foncee-normal.png : à 1440, la photo de tête est rétrécie entre deux marges brunes, alignée ni sur le titre ni sur la grille (à 1024 elle remplit). La faire aller d'un bord à l'autre de la grille (recadrage cover, hauteur fixée). |
| 13 | F1 | creativite | planche-realisations-batiment-en-pierre-normal-pleine.png, planche-accueil-normal-pleine.png (grange) : à 1440 et 1024, avant, pendant et après ne montrent qu'une petite photo à la fois. Montrer les trois grandes et comparables, ou un volet avant/après piloté par le défilement, et en faire la deuxième signature du site. |
| 14 | F1 | usabilite | planche-accueil-reduit-pleine.png (1440 et 1024, section grange) : en mouvement réduit, deux étapes sur trois restent grisées et une seule photo s'affiche. Empiler les trois étapes avec leurs photos, texte en pleine encre, comme à 768. |
| 15 | F1 | contenu | planche-entreprise-normal-pleine.png : « Un nom, une équipe » sans aucune personne ; la seule image est une façade bâchée déjà vue ailleurs. Mettre un portrait d'Eric Depasse et de l'équipe sur chantier (à défaut, une photo avec des ouvriers au travail). |
| 16 | F1 | contenu | planche-realisations-combles-amenages-normal-pleine.png, planche-realisations-batiment-en-pierre-normal-pleine.png, controle.json (140 à 190 mots) : les fiches décrivent les photos, pas le projet. Ajouter demande du client, contrainte, solution, commune, durée et surface (marqués illustratifs si besoin). |
| 17 | F2 | design | planche-services-construction-neuve-normal.png (1440, milieu) et planches -pleine des services : « Avant d'ouvrir le chantier » est une petite colonne seule dans un écran presque vide. Resserrer, ou la placer sous la photo de « Ce qui est compris », là où reste un trou. |
| 18 | F2 | design | planche-realisations-garage-et-piscine-normal-pleine.png (bas de page) : « Mêmes travaux » et « Chantier suivant » sont des pastilles de texte. Les remplacer par des vignettes, le chantier suivant en grande image. |
| 19 | F2 | design | planche-accueil-normal.png (1440, haut) : l'en-tête posé sur la photo coupe le toit du bâtiment phare. Faire commencer la photo sous l'en-tête ou recadrer sur le bâtiment entier. |
| 20 | F2 | usabilite | planche-accueil-normal.png (1440 et 1024) : « Extensions et annexes à Malonne » pèse très peu face à DEPASSE et le bouton crème se perd en bas à droite. Grossir la ligne métier et aligner le bouton dessous. |
| 21 | F2 | contenu | planche-accueil-normal-pleine.png (bande des cinq valeurs) : « L'écoute », « La transparence », « La passion du métier » conviennent à n'importe qui. Remplacer par des faits (fondateur présent chaque jour, deux ouvriers et un apprenti, 10 métiers) ou supprimer. |
| 22 | F2 | contenu | planche-services-construction-neuve-normal.png, planche-accueil-normal-pleine.png : la piscine illustre « Construction neuve et gros œuvre », la section services de l'accueil et la fiche Garage et piscine, où aucun garage fini ne se reconnaît. Mettre la maison en brique en tête de Construction neuve et varier les images. |
| 23 | F2 | technique | planche-services-construction-neuve-normal-epingles.png : épinglage de 17vh imperceptible, titre et première carte coupés sous l'en-tête. Le supprimer, ou lui donner une vraie course où la photo change avec le poste, décalée sous l'en-tête. |
| 24 | F2 | contenu | planche-realisations-batiment-en-pierre-normal-pleine.png : « Les travaux » suivi d'un surtitre « LES TRAVAUX », et « Avant, pendant, après » se termine par « Dernière vue ». Retirer le surtitre et nommer la troisième étape « Après ». |
| 25 | F2 | design | planche-zone-normal-pleine.png : page de listes sans image ni carte. Ajouter un schéma de la zone autour de Malonne avec les communes ou les chantiers. |
| 26 | F3 | design | planche-services-toiture-facade-normal-pleine.png (1024) : le point final de « En photos : … terrasse . » tombe seul à la ligne. Le coller au lien ou le retirer. |
| 27 | F3 | contenu | planche-realisations-batiment-en-pierre-normal-pleine.png : les liens « rénovation et transformations, toiture, isolation et façade » sont en minuscules et les légendes répètent le titre d'étape (« Avant travaux : … »). Mettre la capitale et ôter la répétition. |
