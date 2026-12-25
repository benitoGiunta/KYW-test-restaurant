# Jury final 2 : d10 « L'enveloppe » (verdict calculé par le workflow, recopié tel quel)

- verdict : **A_REVISER**
- motifs : note stricte 6.45 < 7.2 ; 9 F0/F1 ; 6 F2 design/usabilité > 2
- note stricte : 6.45 ; notes : design 6, usabilité 7, créativité 6.5, contenu 6.5
- étalon : en dessous (gabarit design 6.5, créativité 7 ; étalon design 8, créativité 8) ; signature image fixe : tenue
- preuves : `jury/final/PREUVES.md`, `jury/final/CRITIQUE.md`

## Corrections
1. F0 contenu : Horaires non fournis, déjà signalés en passe 3 et non corrigés : « samedi et dimanche : fermé » (25 occurrences) et statut « Fermé, ouvre lundi à 8 h » (accueil, devis, zone), même à l'horloge figée au 25/12. donnees.json ne donne que lundi-vendredi 8-19 h : n'afficher que cela, sans statut ni jours fériés.
2. F1 design : /services/toiture-facade/ à 1440 : dessin et fantôme en 1344x715, photo découverte en 1300x691, pas de superposition au pixel (consigne du cahier). Limiter tout le bloc à la même largeur.
3. F1 technique : renovation-03 affichée à 653 px (largeur_max 600, consigne sous 640 px) sur /services/interieur/ et /services/renovation/ à 1440.
4. F2 design : /services/toiture-facade/ à 1440 et 1024 : au chargement, seul le haut du dessin apparaît, coupé par le pli, sans photo ; borner la hauteur ou passer en deux colonnes.
5. F2 créativité : /realisations/ : grille de vignettes au lieu de la liste d'onglets à italique actif prévue au cahier.
6. F2 contenu : Le bouton « projet de toiture ou d'isolation » clôt des pages tous métiers (index des réalisations, entreprise) ; mettre « Décrire mon projet » hors des pages toiture.
7. F3 design : /services/renovation/ répète la même photo de la grange dans la liste d'onglets et dans « Sur nos chantiers ».
8. F3 design : Pignon coupé : la photo source coupe le faîte, correction de la revue impossible avec les données ; demander la photo entière au client (déjà listé).
9. F3 contenu : Fiches sous 250 mots (15 WARN page-pauvre) faute de commune, année et durée dans les données.
10. F1 design : planche-zone-normal-pleine, planche-accueil-normal-pleine, planche-services-interieur-normal-pleine (colonnes 390) : dans les titres serif, le trait d'union s'entoure de blancs (« intervenez - vous », « est - il gratuit », « Parlez - nous »). Cause probable : glyphe U+2011 absent de la police. Utiliser un trait d'union ordinaire rendu insécable par CSS, ou ajouter le glyphe.
11. F1 design : planche-accueil-normal-epingles (0 à 25 %), planche-services-toiture-facade-normal : la première image est une photo grisée sous des traits blancs, brouillée, illisible à 390. Éclaircir la photo, limiter le trait à la partie dessinée avec une frontière nette, simplifier et épaissir le trait au téléphone.
12. F1 créativité : planche-realisations-*, planche-services-*, planche-zone-* : l'idée disparaît hors de quatre pages et le reste est un gabarit sombre courant. Porter le relevé annoté sur chaque chantier (au moins la photo de tête : repères et matériaux) et sur les cartes de la grille.
13. F1 contenu : planche-realisations-*-normal-pleine : mêmes blocs d'une page à l'autre (« Un gros œuvre se lit du sol vers le haut », « La fin d'un chantier », « Dehors, les niveaux et l'eau », « La TVA d'une rénovation »). Les remplacer par le chantier lui-même : commune, année, existant, problème, matériaux, surface, durée.
14. F1 usabilité : planche-services-normal, planche-realisations-normal, planche-entreprise-normal, planche-zone-normal : le CTA de fin dit « Décrire mon projet de toiture ou d'isolation » sur des pages générales, écarte les autres travaux et passe sur deux lignes au téléphone. Écrire « Décrire mon projet » partout sauf sur les pages de toiture.
15. F1 usabilité : planche-devis-normal-pleine : le site demande des photos mais le formulaire n'en accepte pas (« envoyez-les à… »). Ajouter un champ d'envoi de fichiers.
16. F2 design : planche-accueil-normal-pleine (1440) : « Avant » et « En cours » sont petits, séparés par un grand trou et n'atteignent pas la marge droite ; cadrages différents et sombres. Deux colonnes pleines, même cadrage, même exposition.
17. F2 design : planche-realisations-salle-de-bain-sous-toiture-normal-pleine, -combles-amenages-, -abords-pierre-bleue- : photo de tête cantonnée à une demi-colonne, petites images centrées dans de larges vides, carte « Chantiers voisins » seule avec les deux tiers vides. Grande photo en tête, grilles sans orphelin.
18. F2 design : Toutes les planches pleines : sections en deux gris presque identiques, aucune photo à fond perdu, titres petits à 1440. Ajouter une photo à fond perdu par page, une section contrastée et une échelle de titres plus franche.
19. F2 usabilité : planche-accueil-normal (390 et 360) : trois boutons encadrés serrent l'en-tête et le nom passe sur deux lignes. Garder « Devis » et « Menu », placer l'appel dans le menu ou en barre basse.
20. F2 usabilité : planche-accueil-normal-epingles : 80 vh épinglés pour un changement à peine visible entre les positions intermédiaires. Rendre la révélation nette (balayage) ou raccourcir la course.
21. F2 contenu : planche-accueil-normal-pleine, planche-entreprise-normal-pleine : l'accueil ne dit rien d'Eric Depasse ni des 25 ans et montre peu de chantiers ; la page Entreprise n'a aucun visage et se lit comme un extrait de la BCE. Ajouter une preuve humaine et trois chantiers sur l'accueil, reléguer les données légales.
22. F2 contenu : planche-accueil-normal (bloc horaires) : « Fermé, ouvre lundi à 8 h » le jeudi 24/12 au soir (date de controle.json), alors que le tableau annonce le vendredi ouvert. S'il s'agit du jour férié, le dire ; sinon corriger le calcul.
23. F2 technique : planche-services-toiture-facade-reduit-pleine (1440) : en mouvement réduit, la photo est plus étroite que le calque et des traits orphelins restent à sa droite. Masquer le calque ou l'aligner.
24. F2 contenu : planche-zone-normal-pleine : mur de texte sans carte, phrase répétée par province. Ajouter une carte au trait et la liste des communes.
25. F3 contenu : planche-accueil-normal-pleine : horaires et téléphone répétés juste au-dessus du pied de page. N'en garder qu'un bloc.
26. F3 contenu : planche-services-*-normal : « Postes compris 3 / Chantiers en photo 2 » n'apporte rien. Retirer ou remplacer par un fait utile.
27. F3 usabilité : planche-realisations-normal : les compteurs par catégorie ressemblent à des filtres et n'en sont pas. En faire des filtres ou les retirer.
28. F3 design : planche-entreprise-normal : chapeau en serif étroite à petit corps, serré. Le composer en sans.
29. F3 design : planche-404-normal (1440) : le dessin est coupé par le bas du premier écran. Réduire sa hauteur.
