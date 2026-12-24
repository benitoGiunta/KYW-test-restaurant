# d01 « Numéro direct » : système

## Concept Card
- Idée : la carte d'un artisan qu'on garde près du téléphone (ce qu'il fait, où, quand l'appeler, son numéro).
- Métaphore : la carte de visite punaisée, agrandie à la taille d'un mur.
- Signature : six lignes de services à filets, ligne active liée à un aperçu photo et à la colonne du numéro ; le numéro revient en pleine largeur en fin d'accueil.
- Émotion : on sait qui appeler, et à quelle heure. Verbe : suivre.
- Étalon : unionconstruction.ca (hiérarchie sur noir, liste qui montre le travail). Non repris : colonnes en haut et texte géant en bas, nom géant, gris sur noir, signature manuscrite.

## Système
- Palette : fond #0E0D0C, texte #EDE8E1, secondaire #8C857C, accent rouge brique #C4472F (texte blanc dessus, 5:1), filet #2A2724.
- Typo (Google Fonts, hébergées, une graisse par fichier) : Big Shoulders Display 700/800 (titres, numéro, -0.01em, capitales) ; Instrument Sans 400/600 (texte, coordonnées ; capitales +0.06em, 13 px minimum).
- Grille : 12 colonnes, marges 32 px ; titre sur 9 ; liste sur 7 avec aperçu, colonne du numéro sur 4 à droite. Radius 0, aucune ombre, aucune texture, un filet rouge brique sous « Malonne ».
- Mouvement (M1, phase 2) : CSS + IntersectionObserver, aucun moteur.
  - Liste liée : ligne active en clair, son filet du haut se trace de gauche à droite (300 ms) ; aperçu de bureau en fondu de 150 ms, posé par mesure (`--y`, centré sur la ligne, borné à la liste) ; « Détail » révélé par découpe sur la ligne active (souris seulement, toujours atteignable au clavier).
  - 390 et écrans sans survol : la ligne qui passe sous le milieu de l'écran devient active au défilement (vignette pleine, autres à 55 %), la colonne suit sans annonce vocale ; toucher et focus annoncent (région live).
  - Colonne : libellé du service qui remonte d'un cran (220 ms) à chaque changement ; numéro souligné brique au survol.
  - Numéro de fin : chaque groupe monte de sa découpe en entrant dans l'écran (`animation-timeline: view()`, fini dès qu'il est entier : toujours complet sur une image fixe ; statique si non pris en charge) ; groupe survolé en brique.
  - Chargement : le filet brique se trace sous la ville (700 ms), seul geste ; au repos, rien ne bouge (décision : la carte reste immobile, c'est l'interaction qui la fait vivre).
  - Entrées : vignettes « Dedans » (montée) seulement via `data-motion` (le fondu de la liste des réalisations retiré à la passe « retire un accessoire »). Survols : boutons pleins en clair, principal plus sombre, liens soulignés brique, navigation soulignée brique.
  - Mouvement réduit : aucun fondu ni tracé, aperçu et libellé instantanés, numéro entier d'emblée, mêmes contenus.

## Wireframes
Accueil 1440
```
[Entreprise Depasse]   Réalisations Services Entreprise Zone   [0479 25 26 16 lun.-ven. 08:00-19:00][Demander un devis]
RÉNOVATION ET AMÉNAGEMENTS                                                     (h1, 9 col.)
INTÉRIEURS À MALONNE_
sous-titre ........                     [Appeler le 0479 25 26 16]
---------------------------------------------------------   | 0479
Construction neuve ...        détail            [aperçu]     | 25
Rénovation ...                détail            [ 280 px]    | 26
... 6 lignes, « Aménagements intérieurs » active             | 16
                                                             | lun.-ven. / service / Appeler pour ce service
--- Intérieurs : 2 vignettes légendées --- Qui vient chez vous : 3 lignes + méthode --- 9 réalisations (liste)
--- Coordonnées en 3 petites colonnes ---
--- 0479 / 25 / 26 / 16 (4 lignes, 15vh) | horaires, e-mail, Décrire mon projet --- pied, pied KYW
```
390
```
[Nom][Appeler + heures][Devis][Menu]
H1 sur 4 lignes (13vw)
[Appeler le 0479 25 26 16]
ligne service ............ [96px]   x6
0479 25 / 26 16   (colonne passée sous la liste)
... sections empilées ... numéro 4 lignes (28vw) ; bouton Appeler fixe après le premier écran
```
Réalisations (index)
```
fil / H1
liste 9 lignes (titre, type, n photos, texte) + aperçu à la ligne active | numéro réduit
```
Fiche
```
fil / H1 / texte          | colonne numéro : type, n photos, service lié
photos 2 col. <= 360 px, légende = sujet (+ en cours)
services liés (inclus) / phrase de méthode / suivante
```
Service
```
fil / H1 condensé / résumé
inclus : lignes à filets numérotées | vignettes du service
FAQ « Quels travaux réalisez-vous ? » + capacités enregistrées
liste à filets des réalisations liées avec aperçu / bouton devis et appel
```
Devis
```
numéro pleine largeur (4 groupes)
formulaire 1 colonne | horaires, e-mail, méthode Échange et Devis
```
Entreprise
```
fil / H1 / 25 ans d'expérience d'Eric Depasse
faits en colonnes (forme, BCE, TVA, début, capacités)
équipe en 3 lignes / engagements en liste à filets
```
Zone
```
fil / H1 / FAQ « Où intervenez-vous ? »
4 entrées empilées en capitales condensées / adresse / services
```
404 : « Cette page n'existe pas » + numéro pleine largeur + liens services et devis.

## Test de généricité
Sans le nom, la page reste un numéro de 15vh, une liste liée à ce numéro et un noir brique : pas transposable à un restaurant ni à un thème WordPress de chantier (pas de barre haute, pas de cartes à icônes, pas de jaune et noir).

## Consignes de construction et façon de les tenir
1. 25 ans : rattachés à Eric Depasse uniquement (page Entreprise, via `experienceFondateur`).
2. Aucun « Devis gratuit » sur un bouton ; la gratuité n'apparaît qu'une fois par page (méthode « Devis » sur la page devis seulement ; la question sur la gratuité n’est affichée nulle part).
3. Aucune promesse de délai, déplacement, visite, garantie, aide : rien d'écrit en dur.
4. Réalisations sans commune, année, surface : non affichées, aucun chantier situé à Malonne.
5-6. Légendes : `legende()` (sujet d'actifs.json + « en cours » selon `phase`) ; chaque vignette voisine porte le titre de sa réalisation.
7. Aucun remplissage des pages courtes.
8. Photos d'intérieur en cases <= 360 px.
9. Personnes en lignes de texte (Personne.astro). 10. Aucun compteur, note, étoile, icône de métier.
11. annexe-05 et neuf-01 : pas en aperçu d'accueil.
12. tel: en en-tête partout avec « lun.-ven. 08:00-19:00 » (dérivé des horaires). 13. Aperçu posé à 390, focus = survol au clavier.
14. Pas de barre haute. 15. h1 en haut, liste dès le premier écran, numéro à droite ; h1 = plus grand texte du premier écran.
16. Numéro toujours en quatre groupes ; fin : 4 x 15vh. 17. Signature visible au repos, change à l'interaction.
18. Aperçus par service : neuf-07, transformation-08, annexe-04, transformation-02, sanitaire-05, exterieur-05 (`APERCUS` dans metier.ts), 280 px.
19. Liste à gauche, numéro à droite, jamais pleine largeur. 20. Bouton « Appeler le … » visible sans défiler à 1440x900 et 390x844.

## Révision 1 (jury p1, 24/12/2026) : ce qui change dans le système
- Numéro : quatre groupes toujours, écrits en deux lignes pleines (« 0479 25 » / « 26 16 », jamais en grille) ; une seule ligne en fin d'accueil et sur la 404 dès 1024 px (`min(22vh, 12.5vw)`) ; taille « compacte » (deux lignes) sur le devis, formulaire à côté dès le premier écran. Remplace les consignes 15-16 (quatre lignes, 4 × 15vh).
- Accueil : h1 « Construire, rénover, agrandir à Malonne », bouton d'appel sous le titre, liste à gauche, photo du service actif sur la moitié droite (`ListeLiee scene`), construction neuve active au repos ; la colonne du numéro quitte l'accueil (un seul bouton + en-tête collant ; plus de barre basse). Les vignettes de réalisations remplacent le tableau et la section des deux intérieurs.
- Liste liée : toutes les lignes et vignettes à pleine luminosité ; l'actif = filet brique de 3 px tracé de gauche à droite.
- Galeries pleine largeur : une grande première photo si sa source le permet (`grande()`, largeur_max ≥ 1000), puis une grille de cases ≤ 360 px (consigne 8 tenue pour les intérieurs). Vignettes voisines titrées par leur réalisation.
- Moment propre au métier : bascule « Avant · Pendant · Après » (`Bascule.astro`, radios + `:has()`, filet brique qui glisse) sur la fiche du bâtiment en pierre et la page Rénovation.
- Gris discret éclairci à #B3ACA2, légendes 15 px, coordonnées 14 px, horaires d'en-tête 13 px.
- Entreprise : ouvre sur Eric Depasse, l'équipe et un chantier ; données administratives et capacités en bas. Zone : schéma de situation (provinces, Malonne), titre au-dessus de la liste.
