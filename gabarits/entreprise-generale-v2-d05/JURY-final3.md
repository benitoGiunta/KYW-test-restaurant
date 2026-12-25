# JURY-final3 · entreprise-generale-v2-d05 « Ton sur ton »

Verdict calculé par le workflow (recopié tel quel, non discuté).

```json
{"verdict": "A_REVISER", "motifs": ["note stricte 6.9 < 7.2", "10 F0/F1", "9 F2 design/usabilité > 2"], "note_stricte": 6.9, "notes": {"design": 7, "usabilite": 7, "creativite": 7, "contenu": 6}, "etalon": {"lecture": "en_dessous", "gabarit": {"design": 7, "creativite": 7}, "etalon": {"design": 8, "creativite": 7}}, "signature_image_fixe": "tenue"}
```

- Verdict : **A_REVISER**
- Motifs : note stricte 6.9 < 7.2 ; 10 F0/F1 ; 9 F2 design/usabilité > 2.
- Notes : design 7 ; usabilité 7 ; créativité 7 ; contenu 6 (note stricte 6.9).
- Étalon : en dessous (gabarit design 7 / créativité 7 ; étalon design 8 / créativité 7).
- Signature en image fixe : tenue.

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | /zone/ « Venir voir la maison : Pour chiffrer, on vient voir la maison » : visite avant devis inventée (visiteSurPlace, src/data/conseils.ts ; a-demander-au-client l.85 : rien à afficher). Supprimer. |
| 2 | F0 | contenu | /entreprise/ « Un chantier se termine par un tour des travaux avec vous… noté et traité » et /services/interieur/ « Le tour des pièces » : réception avec reprise des réserves inventée (finDeChantier et « Le tour des pièces », conseils.ts). Supprimer les deux. |
| 3 | F0 | contenu | /services/construction-neuve/ « on passe en revue avec vous les démarches nécessaires, comme le permis quand il est requis » : prestation inventée. Supprimer. |
| 4 | F1 | contenu | Bloc « Ce qu'on trouve en ouvrant » (/services/renovation/, /services/toiture-facade/) : « On le constate ensemble sur place, et la suite se décide avec vous avant de continuer » engage une visite et un mode de décision absents des données. Retirer l'engagement ou le bloc. |
| 5 | F1 | design | /realisations/combles-amenages/ : photo floue renovation-03 affichée à 768 px à 1440 (largeur_max 600, consigne : intérieurs sous 640 px). Borner à 600 px. |
| 6 | F2 | design | /realisations/combles-amenages/ : renovation-05 et renovation-02 affichées à 300 px pour une largeur_max de 200 (agrandies et floues). |
| 7 | F2 | design | Entreprise (ainsi que zone et réalisations) à 1440 et 1024 : deux bords gauches concurrents. Adopter une seule grille. |
| 8 | F2 | design | /zone/ : carte schématique brouillonne (« Malonne » chevauche son cercle) et quatre pavés qui répètent le texte et la carte. |
| 9 | F2 | design | Avant/après à 1440 (accueil et fiche bâtiment en pierre) : environ un tiers de la largeur avec de grands vides. La taille est bornée par la source, il faut donc recomposer le bloc. |
| 10 | F2 | contenu | /entreprise/ « Les chantiers par matière » : légendes visibles égales à des descriptions d'image (« pelouse au premier plan », « gros œuvre terminé, ouvertures sans menuiseries »). Légender par l'ouvrage. |
| 11 | F2 | contenu | « Le chiffrage poste par poste » (accueil, /devis/) : les données disent seulement « devis clair et détaillé ». |
| 12 | F3 | contenu | « couverture epdm » et « eternit » en minuscules dans les lignes « Compris » des fiches. |
| 13 | F3 | design | 390 et 360 : « Entreprise Depasse » sur deux lignes dans l'en-tête ; à 768, les tuiles Brique et Bois passent en partie sous le pli. |
| 14 | F3 | design | /entreprise/ : garage-piscine-04 affichée à 614 px pour une largeur_max de 600. |
| 15 | F3 | contenu | Sous-titre, ordre des tuiles et tuile Brique (neuf-03 au lieu d'annexe-03) diffèrent des consignes du cahier à la suite de décisions de révision : mettre le cahier à jour. |
| 16 | F0 | contenu | planche-accueil-normal (tuile Brique), planche-services-construction-neuve-normal-pleine, planche-entreprise-normal-pleine : la photo légendée « Maison en brique à grande baie cintrée » montre une porte rectangulaire, sans cintre. Mettre la photo de la baie cintrée (héros de planche-realisations-maison-brique-baie-cintree) ou corriger la légende. |
| 17 | F1 | usabilite | planche-devis-normal-pleine, planche-accueil-normal-pleine : « Type de travaux » n'offre que Brique, Pierre, Bois et « Autre ». Salle de bain, carrelage, toiture, isolation, blocs et piscine tombent dans « Autre ». Aligner les choix sur les six services ou les cinq matières. |
| 18 | F1 | creativite | planche-realisations-normal-pleine, planche-realisations-combles-amenages-normal-pleine : les combles sont rangés sous « Bois » dans l'index mais titrés « Bois et plâtre », et les photos montrent surtout des murs enduits ; « Blocs et béton » est illustré par une piscine finie. Donner une matière cohérente par chantier et une vignette qui la montre. |
| 19 | F1 | contenu | planche-services-toiture-facade-normal-pleine : « Brique » coiffe des toitures EPDM, de l'isolation et du bardage bois ou Eternit, puis « La matière : brique » montre le coffrage d'une arche. Titrer selon les travaux et montrer une toiture ou un bardage. |
| 20 | F1 | contenu | planches realisations-* (controle.json « page-pauvre », 8 chantiers de 122 à 154 mots) : une phrase de récit puis la liste générique des services recopiée dans « Compris : ». La remplacer par la demande, la contrainte, la solution, la commune et la durée (marquées illustratives si inventées). |
| 21 | F2 | design | planche-realisations-normal-pleine, planche-zone-normal-pleine (1440 et 1024) : titre et introduction dans une colonne centrée, bandes et pavés au bord. Aligner le tout sur une seule marge gauche. |
| 22 | F2 | design | planche-realisations-terrasses-et-allees (1024), maison-brique-baie-cintree et batiment-en-pierre (1440) : titre à côté d'une image haute, grand aplat vide. Aligner le titre en haut, ou passer l'image en pleine largeur avec le titre dessous. |
| 23 | F2 | design | planche-realisations-annexe-bois-terrasse, combles-amenages, garage-et-piscine : page et pied entiers dans un aplat ocre ou gris, les photos s'y noient et le rythme disparaît. Réserver la couleur au héros et au pied, poser galerie et fiche sur le crème. |
| 24 | F2 | contenu | planche-services-construction-neuve, extensions, toiture-facade : même photo d'arche et même paragraphe « La matière : brique » ; rénovation et extérieur partagent aussi photo et texte sur la pierre. Une photo et un texte par service ; la photo « Pavés de pierre bleue » se lit comme une toiture, la remplacer. |
| 25 | F2 | contenu | planche-entreprise-normal-pleine : la photo de l'équipe est légendée « Garage et piscine ». planche-realisations-garage-et-piscine-normal-pleine : aucune photo de garage. Légender l'équipe ; ajouter le garage ou renommer le chantier. |
| 26 | F2 | design | planche-accueil-normal-pleine, « Du gros œuvre aux abords » : vignettes minuscules, petit corps, matière rejetée à droite, lecture de tableau. Agrandir les images et grouper nom, description et matière. |
| 27 | F2 | creativite | planche-accueil-normal et planche-accueil-reduit sont identiques et aucune preuve de survol, focus ou transition : choisir une matière ne semble rien déclencher. Faire de la tuile le moment fort (la couleur gagne la page à la transition), avec survol et focus propres. |
| 28 | F2 | contenu | planche-entreprise-normal-pleine, « Nos engagements » : qualité, écoute, transparence, passion et « c'est une vocation » conviennent à n'importe quelle entreprise. Ne garder que les faits (présence quotidienne, tour de fin de chantier). |
| 29 | F2 | usabilite | Toutes les planches à 390 et 360 : « Entreprise Depasse » passe sur deux lignes, serré contre trois boutons. Raccourcir la marque mobile ou mettre Appeler et Devis en barre basse. |
| 30 | F3 | design | planche-zone-normal-pleine : schéma en formes floues qui fait brouillon, « province de Namur » en minuscule comme titre de pavé, zones listées deux fois. Dessiner une carte simplifiée. |
| 31 | F3 | contenu | planche-services-extensions-normal-pleine : « Annexes et garages. » puis « Annexes », « Garages ». Détailler (ossature, toit plat, raccord à l'existant). |
| 32 | F3 | design | planche-accueil-normal : le libellé « Pierre » est dans un cadre au filet à peine visible, détaché de l'image, alors que Brique et Bois ont un aplat. Traiter les trois tuiles pareil. |
| 33 | F3 | usabilite | planche-realisations-batiment-en-pierre-normal-pleine : le curseur avant/après à 50 % coupe le pignon vitré, qui est le changement à voir. Le placer vers 30 %. |
| 34 | F3 | technique | controle.json : transformation-03-expo servie en 160 px pour 77 px à 390 sur l'accueil. Ajouter une largeur au srcset. |
