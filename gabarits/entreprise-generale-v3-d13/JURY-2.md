# Jury 2 · entreprise-generale-v3-d13 (verdict calculé par le workflow, recopié tel quel)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.25 < 7.2","8 F0/F1 (dont 1 des règles v3)","9 F2 design/usabilité > 2"],"note_stricte":6.25,"notes":{"design":6,"usabilite":7,"creativite":6,"contenu":5.5},"lecture_5s":{"que_fait":"Entreprise générale à Malonne (lu à la fin d'un titre de quatre lignes qui commence par « Votre projet en quelques réponses »).","services":"Construction neuve et gros œuvre, rénovation et transformations, extensions et annexes, toiture, isolation et façade, aménagements intérieurs, aménagements extérieurs.","contact":"Téléphone 0479 25 26 16 (en-tête et sous les réponses), page Contact dans le menu.","effort":[]},"grille":{"services_visibles":"ok","hierarchie":"defaut","interaction_utile":"ok","pages_structurees":"ok","finition_pro":"defaut","segment_equilibre":"ok"},"etalon":{"lecture":"en_dessous","gabarit":{"design":6.5,"creativite":6.5},"etalon":{"design":8,"creativite":7}},"signature_image_fixe":"tenue"}
```

## Corrections (ordre du workflow)

1. F1 design : Accueil, photo du premier écran floue : fichier servi 800×379 pour un cadre portrait 459×707 en cover, agrandie 1,87 fois à 1440 (1,63 à 1366, 1,26 à 390) ; sizes="40vw" ignore le recadrage. La vue par défaut (exterieur-08) est un chantier encombré, ouvrier coupé au bord gauche.
2. F1 contenu : /services/ : le h2 « Un seul interlocuteur, du gros œuvre aux finitions » est un engagement absent de donnees.json et du dossier ; le remplacer par un fait prouvé ou un titre neutre.
3. F2 contenu : Pages service : élision manquante, « chaque poste de extensions et annexes », « de aménagements intérieurs », « de aménagements extérieurs ».
4. F2 design : Fiches : « Le chantier en images » réduit à une ou deux petites vignettes à gauche d'une bande vide (combles : une seule vue sombre ; bâtiment en pierre et annexe bois : deux).
5. F2 design : Fiches à séquence : grands blocs presque vides pour une seule ligne (« Élévation en blocs » sans texte) à côté d'une photo ; les resserrer.
6. F2 design : /services/ garde dix pavés de capacités BCE en grille à trous ; « Échange, Devis, Chantier » en trois pavés identiques sur l'accueil, /services/ et les six pages service (jury 1, n° 15 et 16 non faits).
7. F2 contenu : Fiche combles : la photo de tête renovation-01 est sombre, floue et au sol brut, sous un texte qui dit « parquet posé ».
8. F3 contenu : Fiche bâtiment en pierre : la légende « Avant travaux · Pendant le chantier » se contredit.
9. F3 design : Accueil : h1 sur quatre lignes à 1440 et 1366, avec la coupure « entreprise / générale ».
10. F3 design : Bouton « Autre chose » en fin de fiche très pâle (paraît désactivé) ; contact : grille « Avant d'envoyer » avec une case vide ; pied : horaires éloignés de leur libellé.
11. F3 technique : 15 WARN page-pauvre (données maigres, rien à gonfler) ; 1 WARN contraste faux positif sur /services/construction-neuve/.
12. F0 contenu : planche-services-exterieur-, -interieur-, -extensions-normal-pleine.jpg : fautes visibles « chaque poste de aménagements extérieurs », « de aménagements intérieurs », « de extensions et annexes ». Écrire la phrase par service, avec l'élision.
13. F1 design : accueil-1366x768-haut.jpg : le héros montre un garage inachevé avec gravats, seaux, câbles et ouvrier accroupi. Mettre un chantier terminé et bien cadré (annexe bardée de bois, terrasses) et faire de même pour les photos liées à chaque réponse.
14. F1 usabilite : accueil-1366x768-haut.jpg : titre de quatre lignes à deux-points, second titre « Quels travaux ? » presque aussi fort, aucun appel primaire, seul accent sur « Autre chose », téléphone en double. Titre « Entreprise générale à Malonne », question en sous-titre net, « Autre chose » neutre, un seul téléphone.
15. F1 technique : interaction-questions.jpg (q-1440-fin) : après le questionnaire rien n'est envoyé, le visiteur doit ouvrir sa messagerie. Envoyer depuis le site et proposer un formulaire court sur la page Contact.
16. F1 contenu : planche-services-*-normal-pleine.jpg : six pages gabarit presque identiques, une ligne de description (« Annexes et garages. »), 198 à 237 mots. Ajouter pour chaque service ce qui est compris, les matériaux et le déroulé propre.
17. F2 contenu : Bas des pages service : « Construire, c'est aussi extensions et annexes », « Aménager, c'est aussi aménagements intérieurs » sonnent faux. Remplacer par « Voir aussi : Extensions et annexes ».
18. F2 design : fiche-sequence.jpg et planche-realisations-garage-et-piscine : cadres d'étape hauts et presque vides, texte petit, « Élévation en blocs » sans description, photo réduite. Agrandir la photo, resserrer les cadres, compléter la légende.
19. F2 design : interaction-questions.jpg : le cadre de la photo change de hauteur et de cadrage à chaque question, textes centrés et alignés à gauche mêlés. Fixer le cadre et un seul alignement.
20. F2 usabilite : planche-services-* : « Votre projet ressemble-t-il à ceci ? Oui / Pas tout à fait » est un appel déguisé, second bouton presque invisible. Un bouton « Demander un devis » et un lien vers les réalisations.
21. F2 design : planche-accueil et planche-services (1024 et 1440) : la carte « Aménagements extérieurs » n'est pas alignée avec sa rangée, étiquettes « Construire, Rénover, Aménager » minuscules. Aligner la grille, grossir ou retirer les étiquettes.
22. F2 contenu : planche-services : jargon administratif (« Capacités entrepreneuriales enregistrées », « Métiers enregistrés officiellement » sur chaque page service) et grille de dix métiers avec une case orpheline. Réduire à une phrase pour le client.
23. F2 usabilite : planche-accueil à 390 : premier écran sans image, sept boîtes empilées ; planche-realisations : filtres sur quatre rangs qui repoussent les photos. Réponses sur deux colonnes, filtres en bande défilante.
24. F3 design : « Entreprise Depasse » sur deux lignes à 390 et 360, horaires « 8 h – 1 9 h » mal espacés au pied de page, « Ou de vive voix » gris pâle sur crème ; contraste 2,09:1 sur « Garage et piscine » (construction neuve, 1440) à vérifier.
25. F1 design : R8 finition amateur : site cru (un seul fond, pas de relief, sections indistinctes, schémas naïfs) (CRITIQUE.md).
26. F2 design : R2 hiérarchie : trop de texte, de titres ou d'images par écran (CRITIQUE.md).
