# JURY-1 — consultants-gestion-d08 (verdict calculé par le workflow)

```json
{"verdict":"A_REVISER","motifs":["note stricte 6.6 < 7.2","5 F0/F1","5 F2 design/usabilité > 2"],"note_stricte":6.6,"notes":{"design":6.5,"usabilite":6.5,"creativite":7,"contenu":6.5},"etalon":{"lecture":"en_dessous","gabarit":{"design":7,"creativite":7.5},"etalon":{"design":7.5,"creativite":6.5}},"signature_image_fixe":"tenue"}
```

- Verdict : **A_REVISER**
- Motifs : note stricte 6.6 < 7.2 ; 5 F0/F1 ; 5 F2 design/usabilité > 2
- Notes : design 6.5 · usabilité 6.5 · créativité 7 · contenu 6.5 (stricte 6.6)
- Étalon : en dessous (gabarit design 7 / créativité 7.5 ; étalon 7.5 / 6.5) ; signature en image fixe : tenue

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F2 | contenu | /contact : la question « Faut-il avoir un dossier prêt ? Non. Une intention suffit pour commencer… » (src/pages/contact.astro l. 33) n'a de source ni dans donnees.json ni dans exemples.json ; la retirer ou la remplacer par une matière d'exemples.json. |
| 2 | F2 | design | Accueil et 404 à 1440 : l'en-tête (logo à x=120) n'est pas aligné sur le contenu élargi (h1 à x=50). |
| 3 | F3 | contenu | Accueil, « Levées de fonds et opérations » : R-Medic et la Brasserie Houppe apparaissent deux fois (liste des cas et « Ouvertures de capital »). |
| 4 | F3 | usabilite | Accueil à 1440×900 : l'avertissement de confidentialité et la mention RGPD passent sous la ligne de flottaison ; avec la phrase remplie, le bouton touche le bas de l'écran (867 à 897 px). |
| 5 | F3 | design | /cabinet à 360 : portraits sur une colonne de 320 px, dont Oscar Demeyer, plus de la moitié de l'écran (consigne 2). |
| 6 | F3 | contenu | L'avertissement V2 est reformulé sur /proposition et les fiches au lieu du texte exact de la consigne 12 (exact sur l'accueil). |
| 7 | F1 | usabilite | planche-expertises-montage-financier-normal.png (390 et 360, défilement 0), recoupé par les planches pleine évaluation, transmission familiale et conseil stratégique : le bouton collant « Recevoir une proposition » couvre le champ e-mail (absent ou tranché). Ne le rendre collant qu'une fois sa place d'origine dépassée, ou réserver sa hauteur sous le champ. |
| 8 | F1 | design | etat-envoye-1440.png : « Taille de l'organisation2 à 9 personnes », libellé collé à la valeur. Élargir la colonne des libellés et ajouter une gouttière. |
| 9 | F1 | contenu | planche-accueil-normal-pleine.png, « Levées de fonds et opérations » : R-Medic et Brasserie Houppe figurent deux fois, à gauche et sous « Ouvertures de capital ». Une seule liste sans répétition. |
| 10 | F1 | technique | À vérifier à la main. controle.json : après un remplissage type, l'accueil refuse (« votre message » obligatoire) et /expertises/acquisition/ refuse (« nom »). etat-envoye-1440.png affiche la société « Atelier » alors que etat-sig-1440-100.png saisit « Atelier Meuse ». Corriger les cas confirmés et signaler ce qui est facultatif. |
| 11 | F1 | design | etat-sig-1440-0.png et planche-404-normal.png : à 1440, titre et phrase calés à 50 px alors que le logo et le reste du site sont à 120 px. Aligner le héros et la 404 sur la grille. |
| 12 | F2 | creativite | etat-envoye-1440.png : après l'envoi, le titre « décrivez votre projet » et sa consigne restent, suivis d'un tableau banal. Rendre la phrase complétée en grand, comme une lettre signée, et dire qui répond et sous quel délai. |
| 13 | F2 | creativite | planche-accueil-normal.png et planche-accueil-reduit.png sont identiques : aucun mouvement visible. Donner un geste propre à la phrase (trait qui se tire, besoin choisi qui appelle sa fiche et l'associé concerné, passage vers la fiche qui emporte la phrase). |
| 14 | F2 | usabilite | etat-sig-1440-50.png contre etat-sig-1440-100.png : les champs grandissent, les mots changent de ligne pendant la saisie et le bouton descend au bord de l'écran. Figer les retours à la ligne (une proposition par ligne). |
| 15 | F2 | design | Planches pleine expertises, cabinet, études de cas : partout titre à gauche, liste à filets à droite, petits corps. Faire porter la composition de chaque page par la phrase et varier le rythme. |
| 16 | F2 | contenu | planche-etudes-de-cas-normal-pleine.png : neuf lignes repliées puis un registre de 28 lignes presque identiques, très long au téléphone. Montrer au moins un dossier déplié (situation, mission, issue) et filtrer le registre par besoin. |
| 17 | F2 | contenu | planche-expertises-normal-pleine.png : « Préparation : … Action : … négociations, conventions » est une suite de mots-clés. planche-cabinet-normal-pleine.png : puces « notre… » sans majuscule. Réécrire en phrases adressées au dirigeant. |
| 18 | F2 | design | planche-accueil-normal-pleine.png : « Ce que contient votre demande » explique le formulaire, laisse une colonne vide et souligne des intertitres comme des liens ; la liste des besoins apparaît deux fois. Supprimer ou fondre la section. |
| 19 | F2 | design | planche-cabinet-normal-pleine.png (360) : un portrait par écran, page interminable. planche-accueil-normal-pleine.png : portraits sur une demi-largeur avec vide à droite à 390, 2 + 1 orphelin à 768. Deux colonnes au téléphone, trois portraits alignés à 768. |
| 20 | F3 | design | etat-sig-390-100.png et etat-reponse-390.png : la jauge de progression logée dans le bouton ressemble à un défaut d'affichage. La placer au-dessus du bouton, comme à 1440. |
| 21 | F3 | design | etat-menu-390.png : filets presque invisibles, page courante non marquée, deux tiers d'écran vides. |
| 22 | F3 | contenu | planche-expertises-montage-financier-normal.png (390) : fil d'Ariane qui passe à la ligne avec « / » en tête. planche-contact-normal-pleine.png : Namur répété dans « Nous joindre ». Pied de page : « linkedin » sans capitale. |
