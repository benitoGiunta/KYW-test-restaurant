# JURY-2 · entreprise-generale-v2-d08 « Calque annoté »

Verdict calculé par le workflow (recopié tel quel, non discuté).

- **Verdict** : A_REVISER
- **Motifs** : note stricte 6.7 < 7.2 ; 10 F0/F1 ; 5 F2 design/usabilité > 2
- **Note stricte** : 6.7 — design 6.5, usabilité 7, créativité 7, contenu 6
- **Étalon** : lecture « en_dessous » (gabarit design 7, créativité 7.5 ; étalon design 8, créativité 7)
- **Signature image fixe** : partielle
- Preuves : `jury/p2/PREUVES.md` ; carte du critique : `jury/p2/CRITIQUE.md`

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | Horaires inventés : « samedi et dimanche : fermé » (pied de toutes les pages, /devis/) et statut « Fermé, ouvre lundi à 8 h », qui suppose aussi la fermeture les jours fériés. donnees.json ne donne que lundi au vendredi. N'afficher que la plage publiée. |
| 2 | F0 | contenu | /entreprise/ : « C'est lui que vous avez au téléphone » est absent des données (src/pages/entreprise.astro:22). Retirer. |
| 3 | F1 | contenu | Réalisations illustratives (photos regroupées par ressemblance) présentées comme un même chantier établi : accueil « Deux vues de la même annexe » (index.astro:30), fiches « Pendant le chantier / Une fois fini » et « Postes réalisés sur ce chantier ». Reformuler sans affirmer l'unité du chantier. |
| 4 | F2 | design | Libellés de repère rognés par le cadre de la photo : « parement en brique foncée » (22 px, accueil et /realisations/, de 1440 à 360), « marches d'entrée » (1024 et 360). |
| 5 | F2 | design | Signature partielle : aucun trait ne relie les repères au cartouche ; le seul trait court du repère 1 (portique métallique) finit sur le mur en blocs et ne désigne rien. Le faire aboutir sur l'ouvrage ou sa ligne, ou lier autrement repère et légende, sans revenir aux longs traits. |
| 6 | F3 | design | Menu ouvert à 360 : nom tronqué « Entreprise Depas… ». |
| 7 | F3 | usabilite | Fiches réalisation : numéros des postes non suivis (« 1, 3 ») sans renvoi visible. |
| 8 | F3 | contenu | Accueil : le repère « portique métallique » ouvre l'inclus « Annexes. », qui n'explique rien du portique. |
| 9 | F1 | contenu | Fiches annexe-brique-foncee, maison-brique-baie-cintree, terrasses-et-allees, garage-et-piscine : « Pendant le chantier » et « Une fois fini » sont des descriptions de photos mises bout à bout avec des points-virgules (« gros œuvre d'annexe » répété), puis redites sous chaque photo. Remplacer par 2 ou 3 phrases : la demande, ce qui a été fait, où cela en est. |
| 10 | F1 | contenu | Réalisations et accueil : « Annexe bardée de bois et terrasse » affichée « En cours » avec la photo de gros œuvre alors que sa fiche compte 2 vues finies sur 3 ; « Combles aménagés » « Fini » avec 3 vues sur 4 « En cours ». Fixer un statut juste par chantier et mettre la vue finie en couverture quand elle existe. |
| 11 | F1 | design | Accueil : la première image est un gros œuvre avec terre et étais, et les premières sections ne montrent aucun ouvrage fini. Ouvrir sur une réalisation aboutie (bardage bois, façade en brique) avec ses repères, ou sur un couple chantier / fini. |
| 12 | F1 | usabilite | Accueil : sous la légende 1 à 4 du héros, une ligne « 1 Annexes. Extensions et annexes » réutilise le numéro 1 ; fiche annexe-bois-terrasse liste « 1, 1, 3, 1 » sous « Postes réalisés ». Réserver les chiffres cerclés aux repères de photo, écrire les postes sans numéro ou les préfixer par le lot. |
| 13 | F1 | technique | Réalisations et accueil : « Marches d'entrée » coupée par le bord de la photo à 1024, 390 et 360 ; « Parement en brique foncée » touche le bord à 390. Basculer l'étiquette à gauche du repère quand elle dépasse. |
| 14 | F1 | design | Fiches batiment-en-pierre, combles-amenages, terrasses-et-allees, salle-de-bain-sous-toiture : portraits à ~166 px à 390, légendes cassées, écran à moitié vide ; grands trous au bureau. Pleine largeur au téléphone, portraits appariés au bureau. |
| 15 | F1 | usabilite | Toutes les pages à 390 et 360 : l'en-tête n'offre que « Devis » et « Menu ». Ajouter « Appeler » dans l'en-tête mobile et le numéro dans le héros. |
| 16 | F2 | contenu | Accueil, réalisations, services : « Ce que montrent nos photos de chantier, repéré et nommé », « Six chantiers, un repère chacun », « Le cartouche de l'entreprise », « Chaque numéro cerclé renvoie… » parlent de la maquette. Dire ce que le client obtient. |
| 17 | F2 | contenu | Entreprise : aucune photo, texte du fondateur redit dans « Sur le chantier », registre administratif qui occupe la page. Montrer Eric Depasse et l'équipe au travail, réduire le registre à une ligne avec sa source. |
| 18 | F2 | design | Réalisations à 1024 et 1440 : grand blanc sous la carte principale ; services : « Le lot sur d'autres chantiers » en petites vignettes. Caler les hauteurs de rangée et agrandir les vignettes. |
| 19 | F2 | contenu | Services rénovation, intérieur, extensions : même gabarit, une ou deux phrases propres par lot. Donner un déroulé, les points à vérifier avant devis et une grande photo finie. |
| 20 | F2 | usabilite | Services : « Services » jamais souligné dans la navigation ; aucune page index des services. Marquer l'état actif et vérifier la destination du lien. |
| 21 | F2 | contenu | Devis et pieds de page : ni mention d'usage des données près du bouton d'envoi, ni lien mentions légales ou confidentialité. Les ajouter. |
| 22 | F2 | design | Zone : carte en quatre polygones pointillés, lue comme un schéma provisoire. Tracer les contours réels des provinces, avec Malonne et Namur situés. |
| 23 | F3 | design | Entreprise, service construction neuve : cellules orphelines. Ajuster les colonnes au nombre d'éléments. |
| 24 | F3 | design | 404 : cadre vide avec « ? » et titre minuscule. Y mettre une photo avec un repère « ? » et un titre à l'échelle. |
