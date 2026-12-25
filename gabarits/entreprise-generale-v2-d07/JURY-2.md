# JURY-2 · entreprise-generale-v2-d07 « Maison en coupe »

Verdict calculé par le workflow (recopié tel quel, non discuté).

- **Verdict** : A_REVISER
- **Motifs** : note stricte 6.7 < 7.2 ; 12 F0/F1 ; 7 F2 design/usabilité > 2
- **Note stricte** : 6.7
- **Notes** : design 6.5 · usabilité 7 · créativité 7 · contenu 6
- **Étalon** : en dessous (gabarit design 7, créativité 7.5 ; étalon design 8.5, créativité 8)
- **Signature à l'image fixe** : tenue

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | /entreprise/, bloc « Comment un chantier se déroule » (entreprise.astro l. 24-26) : trois étapes inventées, absentes de donnees.methode (visite avant chiffrage, démarches et permis, tour de fin de chantier avec reprise des réserves avant de dire le chantier fini). Reprendre les trois étapes du dossier ou retirer le bloc. |
| 2 | F0 | contenu | FAQ des pages service (src/data/questions.ts) : mêmes engagements inventés (visite avant devis, liste dressée ensemble, permis, tour final avec reprise) et réponses inventées (rester chez soi pendant les travaux, ordre de construction de l'annexe). Ne garder que ce que donnees.json permet. |
| 3 | F0 | contenu | FAQ « La TVA peut-elle être réduite pour une rénovation ? » (page toiture et façade) : aide fiscale interdite par la consigne du cahier, champ aides vide. La retirer. |
| 4 | F2 | contenu | Fiche salle de bain sous toiture : « État sur les photos : 1 vues terminées sur 4. », accord fautif (realisations/[slug].astro l. 41). |
| 5 | F2 | contenu | Légendes contradictoires « EN COURS Grange rénovée » et « EN COURS Longère en brique rénovée » (accueil, réalisations, services, fiche) : reformuler la légende courte. |
| 6 | F2 | design | Accueil à 1024x768 : le h1 sur quatre lignes prend le premier écran, le dessin et la fiche passent sous le pli et la moitié droite reste vide. Réduire le titre ou mettre le dessin à côté. |
| 7 | F2 | contenu | Réalisations : le groupe « Dalle et égouttage » est illustré par une piscine (Garage et piscine), qui ne montre ni dalle ni égouttage. Prendre une photo de gros œuvre ou de dalle de cette réalisation, ou changer son groupement. |
| 8 | F3 | contenu | Réalisations : « finis ou encore ouverts » et « chantier encore ouvert » affirment un état actuel absent du dossier (chantiers_en_cours est null). Parler de l'état visible sur les photos. |
| 9 | F3 | design | Légendes répétitives (« Annexe en brique foncée / Annexe en U en brique foncée ») et quatre vues d'annexe presque identiques sur /services/extensions/ ; photos sombres dans la fiche toiture de l'accueil. |
| 10 | F0 | contenu | planche-accueil-normal-pleine.png (390 et 360), carte 1 : la photo « Longère en brique rénovée » renvoie à « Transformation d'un bâtiment en pierre », une grange en pierre. Mettre une photo de ce chantier ou retirer le lien. |
| 11 | F0 | contenu | planche-accueil-normal-pleine.png, carte 6 : « Annexe en U en brique foncée » renvoie à « Annexe bardée de bois et terrasse ». Relier à « Annexe en brique foncée ». |
| 12 | F0 | contenu | planche-realisations-combles-amenages-normal-pleine.png (aussi garage-et-piscine et salle-de-bain-sous-toiture) : « 1 vues terminées ». Accorder, ou supprimer la ligne « État sur les photos », que les légendes disent déjà. |
| 13 | F1 | usabilite | planche-accueil-normal.png, 390 et 360, première vue : la fiche qui répond au sélecteur est sous la ligne de flottaison (seul son bandeau dépasse à 390). Faire tenir titre de fiche et travaux avec le dessin (tiroir bas, titre réduit) ou faire défiler jusqu'à elle au toucher. |
| 14 | F1 | usabilite | planche-devis-normal-pleine.png, 390 et 360 : le premier champ arrive vers 2 100 à 2 200 px, après dessin, boutons, « De vive voix », adresse et horaires. Placer le formulaire juste après les six boutons et le reste après l'envoi. |
| 15 | F1 | design | planche-realisations-maison-brique-baie-cintree-normal-pleine.png (vrai pour les neuf fiches) : grille de vignettes égales, et le premier écran montre le dessin plutôt que le chantier. Ouvrir sur une grande photo pleine largeur, réduire le dessin à un repère, hiérarchiser la galerie et permettre l'agrandissement. |
| 16 | F1 | contenu | planche-realisations-*-normal-pleine.png et controle.json (page-pauvre, 145 à 200 mots) : aucun chantier ne raconte la demande, les travaux ni le résultat ; les mêmes blocs « Ce service comprend » et « Pour un projet semblable » occupent le texte. Écrire trois à cinq phrases propres à chaque chantier, avec commune et année si connues. |
| 17 | F1 | contenu | planche-accueil-normal-pleine.png carte 2 contre planche-realisations-normal-pleine.png : la maison en brique illustre « Rénovation et transformations » mais est classée « Construction neuve ». Choisir une vraie rénovation ou corriger le classement. |
| 18 | F1 | design | planche-accueil-normal-epingles.png : le dessin, qui porte tout le site, n'occupe qu'un tiers de la largeur à 1440, entre un titre en quatre lignes et une fiche au bas vide. Lui donner la moitié de l'écran ou plus et agrandir les photos de la fiche. |
| 19 | F2 | usabilite | planche-accueil-normal-epingles.png, positions 0 et 25 % : images identiques, une part des 149 vh d'épinglage ne change rien. Changer de partie dès le début et répartir les six parties sur la course. |
| 20 | F2 | contenu | Accueil et planche-zone-normal-pleine.png : deux noms pour la même partie (« Murs » / « Murs et baies » / « Rénovation et transformations » ; « Dalle et égouttage » / « Construction neuve et gros œuvre »). Retenir un nom par partie ou afficher partout les deux dans le même ordre. |
| 21 | F2 | design | planche-services-construction-neuve-normal.png et planche-realisations-garage-et-piscine-normal.png : la dalle colorée en gris bleuté se distingue à peine du dessin blanc. Teinte plus soutenue ou contour épais sur la partie active. |
| 22 | F2 | design | planche-accueil-normal-epingles.png : le bouton vert « Décrire ces travaux » ajoute une septième couleur qui jure sur les fiches ocre, ardoise et mauve. Le passer en encre comme le CTA de l'en-tête. |
| 23 | F2 | design | planche-entreprise-normal-pleine.png : suite de blocs filet, titre, liste sans temps fort. Agrandir les photos d'équipe, alterner la densité, replier capacités et « Sur le papier ». |
| 24 | F2 | contenu | planche-entreprise-normal-pleine.png : « Qui vient chez vous » n'a aucun visage, les photos montrent les ouvriers de loin. Demander au client un portrait d'Eric Depasse et une photo d'équipe. |
| 25 | F2 | design | planche-realisations-combles-amenages-normal-pleine.png et planche-realisations-batiment-en-pierre-normal-pleine.png : photos sombres et ternes. Corriger exposition et balance des blancs, écarter les vues sans information. |
| 26 | F2 | design | planche-realisations-normal-pleine.png, 1440 : rubriques à un seul chantier avec moitié droite presque vide et texte minuscule, filtre « Annexe » seul à la ligne. Grossir titre et texte, tenir les sept filtres sur une ligne. |
| 27 | F3 | usabilite | planche-services-*-normal.png : « Services » n'est pas souligné sur les pages de service, contrairement aux autres rubriques. Ajouter l'état actif. |
| 28 | F3 | usabilite | planche-devis-normal-pleine.png : « Fermé, ouvre lundi à 8 h » face à « du lundi au vendredi » un jeudi soir (date de controle.json) : indiquer le jour férié quand c'est la raison. |
| 29 | F3 | contenu | planche-zone-normal-pleine.png : la carte ne teinte ni le Hainaut ni le Brabant wallon pourtant couverts, et la FAQ n'a que deux questions. Teinter la zone réelle. |
| 30 | F3 | contenu | planche-accueil, planche-devis et planche-entreprise -normal-pleine.png : trois formulations différentes des trois étapes. N'en garder qu'une. |
| 31 | F3 | design | planche-services-interieur-normal-pleine.png et planche-realisations-salle-de-bain-sous-toiture-normal-pleine.png : photo seule ou orpheline dans la grille. Adapter les colonnes au nombre de vues. |

Preuves : `jury/p2/PREUVES.md` ; carte du critique : `jury/p2/CRITIQUE.md`. Révision : `REVISION-2.md`.
