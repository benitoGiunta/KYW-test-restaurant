# Appareil de briques · gabarit d13 (entreprise générale)

## Concept Card
- Idée : une maison en brique se monte rang par rang ; les réalisations aussi. Chaque brique est une photo du chantier ou un mot.
- Métaphore : l'appareil en demi-brique d'un mur de façade, joints réguliers.
- Signature (phase 2) : le mur qui se monte, rang par rang de bas en haut ; au survol une brique sort de 4 px et ses voisines s'écartent d'un joint ; au clic elle s'ouvre en fiche (Flip).
- Verbe : maçonner. Émotion : la densité d'un travail bien appareillé.
- Étalon : palaraiffeisen.ch (mosaïque bord à bord, joints réguliers, photos et cartes de texte). Apports : derckx (briques doubles), petersen-tegl (échantillons étiquetés).

## Système
- Palette : mortier `#D8D2C7` (fond et joints), mortier foncé `#C6BEB0` (demi-briques), brune `#6B3B2C`, rouge `#9A4E37`, pierre bleue `#4A5258`, encre `#1B1A18`, papier/lin `#F3F1EC`. Encre lin sur les trois briques de couleur (8,1 / 5,3 / 7,1:1).
- Typo : Bodoni Moda (Google, variable opsz, 500 à 700, -0.02em) pour titres et mots ; Instrument Sans (Google, 400 et 500) pour texte et légendes. Auto-hébergées (`public/fonts/`).
- Grille : mur de 8 colonnes, brique 2 colonnes en 2:1, joint 8 px, rang haut d'une colonne (≈ 170 px à 1440) ; rangs impairs décalés d'une demi-brique ; au plus une brique double par rang. Mobile : 4 colonnes, 2 briques par rang (≈ 175 × 88 px).
- Radius : 2 px. Textures : aucune. Point focal par photo (`photosMur`).
- Motion : poser (mortier ::after qui se retire + 14 px, rangs de bas en haut), sortir (ombre), écarter (0,75 joint), Flip brique vers fiche, mortier qui coule au filtre. Pas de loader. Reduced motion : mur posé, contour encre au survol et au focus.

## Wireframes
```
Accueil (1440) · révision 1 : tout l'accueil est un mur, jusqu'au devis
[ NOM + accroche (double) ][photo baie cintrée][photo marches ]
[½][ Brique (brune) ][ Demander un devis (double)    ][½]
[ photo maîtresse (double)  ][ Pierre bleue ][ téléphone ]
[½][photo arche][ Rénovation ][photo perron ][½]
[ Matières (carte h2, double) ][éch. Brique][éch. Pierre bleue]
[½][éch. Bois][éch. Pierre][ Services (carte h2) ][½]
[ service ][ service ][ service ][ service ]      (cartes de texte, rangs qui grandissent)
[½][ service ][ service ][ Réalisations ][½]
[ Entreprise (carte h2, double) ][ BCE ][ Accès à la profession ]
Devis      [briques] [   formulaire 4 col.   ] [briques]
Pied       coordonnées, puis bandeau KYW clair
Demi-briques et remplissages : gros plan de matière (brique, pierre bleue, bois, pierre) sous un voile de mortier.
Mobile : une carte pleine largeur sur un rang décalé vide devient un linteau (pas de rang de remplissage).

Réalisations : titre, filtres matière et type, mur complet (hors filtre = mortier vide)
Fiche        : mur au grand module (3 briques par rang) : titre, données (exemple) et texte dans une brique, photo maîtresse double, autres paysages ; portraits non recadrés sous le mur ; « Même matière chez vous ? »
Réalisations : filtres Matière, Travaux, Commune (exemple), intitulés en petites capitales
Matières     : une bande par matière (échantillon large, services, chantiers)
Entreprise   : patron, équipe, engagements, méthode (exemple), garanties, zone
Devis        : mur avec formulaire, coordonnées, questions
404          : mur avec une brique manquante au centre
```

## Test de généricité
L'appareil en panneresse, les demi-briques d'about et les joints sont un savoir de maçon : transposé à un fleuriste ou un cabinet, la grille ne voudrait plus rien dire.

## Contenu et honnêteté
Données de l'Entreprise Depasse. Titres et textes des réalisations et étapes 1, 3, 5 de la méthode : marqués « exemple » à l'écran. Ni assurance, ni délai, ni avis. Portraits exclus du mur (fiches seulement).
