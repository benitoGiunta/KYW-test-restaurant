# Jury 1 · entreprise-generale-v2-d12 (verdict calculé par le workflow)

- Verdict : **A_REVISER**
- Motifs : note stricte 5.9 < 7.2 ; 5 F0/F1 ; 8 F2 design/usabilité > 2
- Note stricte : 5.9 — design 5.5 · usabilité 6.5 · créativité 5.5 · contenu 6.5
- Étalon : en dessous (gabarit design 7 / créativité 6.5 ; étalon design 8 / créativité 6.5)
- Signature image fixe : tenue
- Preuves : `jury/p1/PREUVES.md`, carte du critique : `jury/p1/CRITIQUE.md`

## Corrections

| # | Niveau | Nature | Quoi |
|---|---|---|---|
| 1 | F0 | contenu | /entreprise/ : le titre « De la visite au tour de fin de chantier » (src/pages/entreprise.astro l. 49) invente une visite et un tour de fin de chantier absents des données (méthode = Échange, Devis, Chantier ; visite_gratuite null). |
| 2 | F2 | design | /realisations/ : au survol l'image de rangée passe seulement de 208 à 352 px sur une rangée de 1152 px (gabarit.css l. 97, width 22rem), alors que le cahier demande toute la largeur de la rangée ; au repos les vignettes sont très petites. |
| 3 | F2 | design | Fiches salle de bain, combles et bâtiment en pierre : photo d'ouverture étroite et très sombre avec un grand aplat vide à droite ; la variante signature ne se lit plus. Composer autrement ces cas sans dépasser largeur_max. |
| 4 | F3 | design | 404 : le rectangle vide au filet se lit comme une image manquante. |
| 5 | F3 | design | Accueil à 0 % : le détail montre surtout la vitre et le reflet d'un arbre, peu de brique ; à 768 l'image initiale n'est qu'une bande étroite. |
| 6 | F3 | creativite | Accueil à 390 : l'image n'atteint la pleine largeur qu'au moment où elle sort de l'écran. |
| 7 | F3 | contenu | /zone/ : « Le point de départ » présente l'adresse comme un point de départ des équipes alors que zone.siege est null. |
| 8 | F1 | design | Planches salle de bain sous toiture, services intérieur, maison brique baie cintrée, services construction neuve (1440 et 1024) : la photo coupe le H1 en deux ; la seconde moitié est tranchée par le pli ou absente du premier écran. Mettre le titre complet au-dessus de la photo, ou borner la hauteur du héros pour que tout tienne à 1440x900 et 1024. |
| 9 | F1 | design | Accueil (position 0) : au premier écran l'aplat bleu domine, la maison se réduit à une petite découpe de fenêtre (une fente à 768) et « Construction neuve » est loin de « à Malonne ». La version réduite est nettement plus forte. Partir d'un cadre d'au moins 60 % de la fenêtre, maison reconnaissable, titre d'un seul tenant. |
| 10 | F1 | design | /realisations/ (1440, 1024) : vignettes d'environ 210 px de large et noms de projets coupés aux deux bords de la page. Passer à une grille de grandes photos sur deux colonnes, nom complet sous chacune. |
| 11 | F1 | contenu | Accueil, « Sur d'autres chantiers » : huit réalisations en lignes de texte sans aucune photo. Montrer une photo par chantier. |
| 12 | F2 | design | Fiches salle de bain, combles, bâtiment en pierre et services rénovation, intérieur : héros étroit et moitié droite vide, alors que les autres pages sont pleine largeur. Adopter un format unique ou placer le texte du projet à côté de la photo. |
| 13 | F2 | design | Fiche combles (pleine) : une photo moyenne puis deux très petites flottantes, la galerie paraît cassée ; à 768, images en retrait sans raison (garage, grange). Recadrer au même format et aligner sur la grille. |
| 14 | F2 | design | Accueil épinglé : le titre passe sur la toiture puis glisse coupé sous l'en-tête ; un voile bleu délave la moitié basse de la photo ; à 768 le paragraphe et le bouton restent en fantôme à 25 %. Réserver une zone au titre, retirer le voile, sortir le texte plus net. |
| 15 | F2 | contenu | /entreprise/ : « Eric » et « Depasse » encadrent un paragraphe qui redit « Eric Depasse » ; aucune photo de lui ni de l'équipe. Titre d'un seul tenant et photo réelle si le client en a une. |
| 16 | F2 | creativite | Accueil et pages projet : l'histoire de l'arche coffrée puis de la maison finie apparaît une fois, en petit, et aucune autre page ne reprend le principe. Raconter les chantiers par étapes, en grand, avec la même mécanique ; remplacer « Cinq choses que nous tenons », interchangeable, par des preuves de chantier. |
| 17 | F2 | contenu | /entreprise/ (« Ce qui est enregistré ») et services (« Capacité enregistrée à la BCE ») : texte de registre et numéros BCE/TVA répétés. Traduire en une phrase utile au client et renvoyer le reste au pied de page. |
| 18 | F2 | contenu | controle.json « page-pauvre » (19 pages), services et projets : projets sans commune, année, contrainte ni solution ; « Du premier échange au chantier » identique sur chaque service. Ajouter les faits réellement disponibles par chantier et limiter le bloc d'étapes à un ou deux endroits. |
| 19 | F2 | contenu | Fiche bâtiment en pierre : le héros est la photo « avant travaux », sombre. Mettre l'état rénové en tête et composer un avant/après explicite. |
| 20 | F2 | design | /devis/ (1440) : carte du formulaire hors grille, collée sous « Votre », « projet » flottant à côté, moitié droite vide. Titre d'un seul tenant, carte alignée, téléphone et étapes dans la colonne droite. |
| 21 | F2 | usabilite | Accueil (390) : « Parlons de votre maison » puis le pied de page répètent horaires, adresse, téléphone et courriel à la suite. Fusionner les deux blocs. |
| 22 | F2 | design | Accueil (390, 360) : découpe étroite de la façade, légende rejetée sous le bouton et le paragraphe, loin de l'image. Photo pleine largeur avec la légende juste dessous. |
| 23 | F2 | contenu | /zone/ : page Zone sans carte ni repère ; « Malonne et environs » puis « et environs » en doublon. Ajouter une carte SVG légère et supprimer la répétition. |
| 24 | F3 | design | 404 : le rectangle vide se lit comme une image non chargée. Dessiner clairement le mur manquant ou le retirer. |
| 25 | F3 | technique | 404 (768) : bande bleu foncé visible sous la signature KYW. Faire occuper au contenu toute la hauteur de la fenêtre. |
| 26 | F3 | design | Services extérieur (1024, 1440) : descriptions et légendes très petites et pâles sur bleu foncé. Monter à 15-16 px et renforcer la couleur. |
