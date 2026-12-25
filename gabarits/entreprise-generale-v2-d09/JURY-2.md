# JURY-2 · entreprise-generale-v2-d09 (verdict calculé par le workflow, passe p2)

```json
{"verdict":"A_REVISER","motifs":["note stricte 5.8 < 7.2","12 F0/F1","10 F2 design/usabilité > 2"],"note_stricte":5.8,"notes":{"design":5.5,"usabilite":6,"creativite":6,"contenu":6},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":6.5},"etalon":{"design":8,"creativite":6}},"signature_image_fixe":"partielle"}
```

- Verdict : **A_REVISER** · note stricte **5,8** (design 5,5 · usabilité 6 · créativité 6 · contenu 6).
- Motifs : note stricte 5,8 < 7,2 ; 12 F0/F1 ; 10 F2 design/usabilité > 2.
- Étalon : en dessous (gabarit design 7, créativité 6,5 ; étalon design 8, créativité 6). Signature sur image fixe : partielle.

## Corrections (ordre du verdict)

1. F0 contenu — Fiche « Transformation d'un bâtiment en pierre » : « Trois photos, toutes prises en cours de chantier » et « État sur les photos : en cours de chantier », alors que l'une est légendée « Avant travaux ». Traiter la phase « avant » à part.
2. F0 contenu — /entreprise/ affiche « Source : KBO Public Search, consulté le 23/12/2026 », méta-discours de production. Retirer le paragraphe .source (src/pages/entreprise.astro, ligne 56).
3. F1 design — Au chargement, le triptyque du premier écran n'est pas à 60° (126° à 1440x900, 116° à 1440x828, 132° à 390x844, 90° à 360x640) : dos invisibles et, à 1440x900, bas du triptyque sous la ligne de flottaison. Dans src/motion/triptyque.ts, la branche premier écran exige que la rangée tienne entière dans la fenêtre, sinon le scrub démarre avant le défilement.
4. F1 design — À 390, le triptyque à volets disparaît (trois photos empilées, sans volets ni dos) : le composant mobile du cahier (centre à 70 %, volets de biais) et la consigne « vrai triptyque à volets » ne sont pas tenus.
5. F2 design — Signature partielle sur image fixe : l'état de départ (volets entrouverts à 60°) manque à 1440 et à 390 ; il est tenu à 768, à 1024 et sur les triptyques suivants.
6. F2 design — À 60°, le bas des volets passe sur la légende du panneau central (accueil, index, fiches, services ; recouvrement de 16 à 27 px à 1440). Sur la fiche grange, le texte de la légende est masqué par endroits.
7. F2 design — Index et fiches : triptyques de largeurs très inégales (le premier à 1152 px, d'autres nettement plus étroits, plafonnés par largeur_max). Le triptyque de fiche est rendu à 60° au lieu d'être « déjà ouvert » comme le demande le cahier.
8. F2 contenu — /realisations/ : « Faites défiler : les volets s'ouvrent… rattachées à un même service » expose le mode d'emploi et la mécanique des données ; c'est aussi faux à 390, où il n'y a pas de volets.
9. F3 creativite — Les dos des volets sont réduits à un mot tiré du titre (« Salle », « Maison », « Abords », « Page / introuvable ») au lieu d'un inclus du service.
10. F3 design — À 390, les 2e et 3e photos restent des bandes étroites tant que le défilement n'a pas avancé.
11. F0 design — planche-services-construction-neuve-normal.png et planche-services-exterieur-normal.png (1440) : le bas des volets fermés recouvre la légende, des mots sont illisibles. Réserver sous la scène la hauteur du volet en perspective, ou rogner les volets à la hauteur de la photo.
12. F0 technique — planche-accueil-reduit-pleine.png (colonne 768, Construction neuve) : la photo centrale du triptyque est un aplat aubergine plein. Vérifier le chargement et le plan d'affichage du panneau central ; en mouvement réduit, aucun volet ne doit couvrir la photo.
13. F0 design — planche-realisations-normal-pleine.png et planche-accueil-normal-pleine.png (768) : les mots des volets sont coupés (« ménagement », « Transformat »). Dimensionner le texte sur la longueur du mot, ou le retirer.
14. F1 usabilite — planche-accueil-normal-pleine.png, planche-realisations-normal-pleine.png, planche-signature-chargement.png (1024, 768) : volets fermés, environ deux tiers des photos sont cachés et le premier écran montre une petite vignette entre deux portes. La version en mouvement réduit (triptyque ouvert) est nettement meilleure. Partir ouvert ou aux trois quarts ouvert et faire du mouvement un bonus.
15. F1 creativite — planche-signature-1440.png (trip1 à 0, 50, 100 %) : presque rien ne change entre 0 et 50 %, la photo est coupée au pli et son bord incliné ressemble à un défaut. Faire du premier écran une ouverture complète et visible (des volets fermés à ouverts, photo entière dans la fenêtre), une fois et en grand ; ailleurs, sobriété.
16. F1 contenu — planche-services-construction-neuve-normal-pleine.png et les fiches réalisations : les légendes sont des textes alternatifs affichés (« un ouvrier de dos et des bonbonnes de gaz », « feuilles et outils sur le chantier », « étiquettes sur les vitrages »), avec le nom du projet répété sous chaque photo. Garder la description en alt, écrire une légende courte (ouvrage et étape), nommer le projet une seule fois.
17. F1 usabilite — planche-realisations-batiment-en-pierre-normal-pleine.png (390) et les autres fiches : les photos du triptyque reviennent aussitôt dans « Photo par photo ». Choisir le triptyque avec des photos absentes de la suite, ou la galerie seule.
18. F1 usabilite — planche-realisations-normal-pleine.png : neuf fois le même triptyque en colonne étroite, avec neuf boutons « Ouvrir », impossible de comparer les chantiers. Reprendre la grille de l'accueil (« Les réalisations, une par une ») avec les filtres et réserver le triptyque à la fiche.
19. F2 design — planche-services-*-normal-pleine.png et planche-realisations-*-normal-pleine.png (1440) : triptyques d'environ un quart de la largeur, titre à gauche, scène centrée, chapeau isolé à droite. Passer la scène en pleine largeur de grille et aligner titre et chapeau.
20. F2 design — planche-realisations-combles-amenages-normal-pleine.png et les autres pages intérieures : un seul aplat ocre saturé jusqu'au pied de page, les photos sombres s'y éteignent. Alterner avec le fond clair de l'accueil.
21. F2 contenu — planche-services-construction-neuve-normal-pleine.png et planche-realisations-normal-pleine.png : les volets découpent les intitulés en mots sans sens (« Terrassement / Travaux », « Rénovation / Abords », « Aménagement / Salle »). Mettre deux libellés utiles (« Avant / Après ») ou aucun.
22. F2 usabilite — planche-accueil-normal-pleine.png : le bouton « Ouvrir / Refermer » ne dit pas ce qu'il ouvre. Le supprimer si la scène part ouverte, sinon écrire « Voir les 3 photos ».
23. F2 design — planche-zone-normal-pleine.png (390, 1440) : dans Horaires, les heures sont décalées d'une demi-ligne par rapport aux jours, avec un corps et une graisse différents. Grille à deux colonnes, même corps, même ligne de base, comme dans le pied de page.
24. F2 contenu — planche-entreprise-normal-pleine.png : aucune photo d'Eric Depasse ni de l'équipe, cinq cartes d'engagements interchangeables, bloc administratif BCE compact. Ajouter un portrait ou une photo d'équipe, remplacer les engagements par des faits, replier les données officielles.
25. F2 contenu — planche-realisations-maison-brique-baie-cintree-normal-pleine.png et les autres fiches : ni commune, ni année, ni durée, ni demande du client. Ajouter trois lignes par chantier (besoin, travaux, résultat) à partir de données confirmées.
26. F2 usabilite — planche-accueil-normal-pleine.png (390) : page très longue (menu en deux boîtes, six sections de services à trois photos, puis neuf réalisations). Retirer les redondances et montrer une photo par service sur téléphone.
27. F2 design — planche-realisations-normal-pleine.png et planche-signature-390.png : sur téléphone, les photos pas encore ouvertes sont des bandes étroites au cadrage illisible. Les afficher directement en pleine largeur.
28. F2 design — planche-404-normal.png (1440, 1024, 768) : un bloc aubergine fermé « Page introuvable », sans photo, ressemble à une image manquante, alors qu'à 390 une photo s'affiche. Ouvrir les volets sur cette photo.
29. F3 contenu — planche-zone-normal-pleine.png : zone d'intervention sans carte ni communes, « province de Namur » sans majuscule en tête de ligne. Ajouter des communes confirmées et la majuscule.
30. F3 usabilite — planche-signature-chargement.png (390, 360) : pas d'appel direct dans l'en-tête pour un artisan. Ajouter « Appeler » près de « Devis ».
31. F3 design — planche-entreprise-normal-pleine.png (1440, 1024) : cinq cartes disposées en 3 + 2. Passer en liste ou en cinq colonnes.
