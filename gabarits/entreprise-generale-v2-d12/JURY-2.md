# Jury 2 · entreprise-generale-v2-d12 (verdict calculé par le workflow)

- Verdict : **A_REVISER**
- Motifs : note stricte 5.6 < 7.2 ; 12 F0/F1 ; 7 F2 design/usabilité > 2
- Note stricte : 5.6 — design 5.5 · usabilité 5.5 · créativité 6 · contenu 5.5
- Étalon : en dessous (gabarit design 7 / créativité 6.5 ; étalon design 8 / créativité 7)
- Signature image fixe : non tenue
- Preuves : `jury/p2/PREUVES.md`, carte du critique : `jury/p2/CRITIQUE.md`

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Fiches : « Type · terminé » sur 8 fiches sur 9 alors que les données n'ont aucun statut de chantier. Faux visible sur annexe en brique foncée (gros œuvre « en cours » ; la regex FINI de src/data/metier.ts lit « gros œuvre terminé »), bâtiment en pierre (« en cours »), salle de bain et combles (étapes toutes « pendant le chantier »). Retirer le statut de l'en-tête (consigne 6). |
| 2 | F0 | contenu | /entreprise/ : méta-discours sur le site, « Les capacités enregistrées à la BCE couvrent ce que vous lisez sur ce site […] Le numéro de TVA figure au pied de chaque page. » |
| 3 | F1 | design | Accueil à 768 : la légende de la façade est écrasée dans une colonne de 69 px de large et 419 px de haut, deux à trois lettres par ligne. |
| 4 | F1 | design | Signature non tenue sur image fixe : à 0 % l'image occupe déjà 72 % de la largeur sous le titre, à 50 % 86 %, à 100 % la pleine largeur mais recadrée ; les trois images sont presque identiques, sans petite image entre les deux moitiés du titre. |
| 5 | F2 | design | Accueil à 1440 et 1280 : la façade entière n'est jamais montrée (toit, sommet de l'arche et pied de façade rognés par le cadre bas). |
| 6 | F2 | creativite | /realisations/ en grille de cartes : la variante signature et la rangée à ouverture du cahier ont disparu ; la même grille revient à l'accueil et sur les pages services. |
| 7 | F2 | design | Fiches et services : photo d'en-tête étroite, texte rejeté en bas à droite, grand aplat bleu vide ; sur la fiche combles, les photos 02 et 03 font environ 200 px à côté d'une grande. |
| 8 | F3 | design | Index : dernière carte seule sur sa rangée ; devis : bloc « Après votre demande » en retrait sans raison. |
| 9 | F3 | contenu | /zone/ : la note « Schéma sans échelle : les provinces sont placées par rapport à notre adresse » alourdit le schéma. |
| 10 | F0 | technique | planche-accueil-normal-epingles.png et planche-accueil-normal.png, 768 : la légende de la photo d'ouverture s'écrit une ou deux lettres par ligne, en colonne. Lui donner toute la largeur sous la photo, comme en mouvement réduit. |
| 11 | F0 | contenu | planche-realisations-salle-de-bain-sous-toiture / annexe-brique-foncee / combles-amenages / batiment-en-pierre-normal-pleine.png : l'en-tête dit « Terminé », les étapes « Pendant le chantier » et les légendes « en cours », « sol brut », « sans menuiseries ». Aligner le statut sur les photos ; sans photo finie, écrire « En cours ». |
| 12 | F0 | design | planche-realisations-combles-amenages-normal-pleine.png : les photos 02 et 03 s'affichent en timbres-poste au quart de leur colonne, comme cassées. Fournir des fichiers assez grands ou les étirer à la colonne, sinon les retirer. |
| 13 | F1 | design | planche-accueil-normal-pleine.png (390 et 360) et planche-accueil-normal.png : sur téléphone, la photo d'ouverture reste à environ 80 % de la largeur, avec une bande bleue à droite. La mettre pleine largeur d'emblée, comme dans planche-accueil-reduit-pleine.png. |
| 14 | F1 | creativite | planche-accueil-normal-epingles.png : la première image est amputée d'un bon quart à droite et un écran de défilement épinglé ne sert qu'à la compléter. Partir en pleine largeur et remplacer par un moment qui raconte : le coffrage de l'arche qui laisse place à la façade finie, au même cadrage. |
| 15 | F1 | design | planche-realisations-*-normal-pleine.png et planche-services-*-normal-pleine.png, 1440 et 1024 : petite photo à mi-largeur, grand vide bleu à droite, texte minuscule posé en bas. Passer la photo en large (deux tiers ou pleine largeur) et grossir le chapeau. |
| 16 | F1 | contenu | planche-entreprise-normal-pleine.png : « Eric Depasse, chaque jour sur le chantier » sans aucune photo de lui, de l'équipe ni d'un chantier. Ajouter un portrait sur chantier, ou au moins la photo des deux ouvriers aux fondations (garage et piscine, étape 02). |
| 17 | F1 | contenu | planche-services-*-normal-pleine.png et planche-entreprise-normal-pleine.png : « Entreprise enregistrée pour ce métier : ... », « Les capacités enregistrées à la BCE couvrent ce que vous lisez sur ce site... Le numéro de TVA figure au pied de chaque page » sont du texte de dossier. Supprimer et dire ce que le client obtient (déroulé, délais, ce qui est compris). |
| 18 | F2 | contenu | planche-realisations-normal-pleine.png et pages de réalisation : légendes rédigées comme des textes alternatifs (« étiquettes sur les vitrages », « pelouse au premier plan », « feuilles et outils sur le chantier »). Garder la description en alt et écrire pour chaque chantier demande, solution, résultat (controle.json page-pauvre : 121 à 162 mots). |
| 19 | F2 | contenu | planche-realisations-maison-brique-baie-cintree-normal-pleine.png et garage-et-piscine : « étape par étape » répète « Pendant le chantier » à chaque photo ; sur la maison, l'ordre des vues ne se lit pas. Nommer chaque étape (maçonnerie, arche, menuiseries) dans l'ordre du chantier. |
| 20 | F2 | design | planche-zone-normal-pleine.png : trois ovales qui se chevauchent, avec la note « Schéma sans échelle », ressemblent à un diagramme de Venn. Dessiner une carte simplifiée avec les contours des provinces, ou retirer le schéma. |
| 21 | F2 | usabilite | planche-devis-normal-pleine.png : adresse et horaires apparaissent deux fois de suite (bandeau puis pied). Supprimer le bandeau et proposer le téléphone avant le formulaire sur mobile. |
| 22 | F2 | usabilite | planche-accueil-normal-pleine.png, bloc marine : les prestations non cliquables (colonne gauche) sont plus fortes que les liens « Nos autres travaux », en bleu pâle d'aspect désactivé. Inverser la hiérarchie et signaler les liens (flèche, soulignement). |
| 23 | F2 | design | planche-accueil-normal.png, 1440 : le logo de l'en-tête est en retrait d'environ 100 px par rapport au titre et à la photo. Aligner l'en-tête sur la même marge. |
| 24 | F2 | design | planche-devis-normal-pleine.png et planche-realisations-garage-et-piscine-normal-pleine.png : le titre décalé appliqué à deux mots (« Votre / projet », « Garage / et piscine ») les écarte aux deux bords et casse la lecture. Réserver le décalage aux titres longs. |
| 25 | F3 | usabilite | Pages de service et de réalisation (planche-services-construction-neuve-normal-pleine.png) : aucune rubrique marquée active dans l'en-tête, alors que les pages de niveau 1 le sont (planche-zone-normal-pleine.png). Souligner la rubrique parente. |
| 26 | F3 | design | planche-realisations-normal-pleine.png : la neuvième fiche reste seule sur sa rangée à 1440, 1024 et 768. Passer à trois colonnes dès 1024, avec une fiche mise en grand. |
| 27 | F3 | contenu | planche-realisations-salle-de-bain-sous-toiture-normal-pleine.png : la couverture montre un mur de douche sombre. Prendre la vue d'ensemble sous la pente (étape 01). |
