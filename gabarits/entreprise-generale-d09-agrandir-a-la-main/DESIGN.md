# d09 · Agrandir à la main

Gabarit « entreprise générale », segments extension, artisan tous travaux, clé sur porte. Gamme G2. Parcours V2
(poser un volume, puis devis prérempli), secondaires V5 et V3.

## Concept Card

```
Idea:        On comprend un agrandissement en le posant soi-même contre sa maison.
Metaphor:    Les blocs de bois qu'on pose sur la table pour expliquer un projet.
Signature:   Poser un volume (annexe, garage, carport, terrasse) : il s'emboîte contre la maison en axonométrie
             militaire, puis la photo de la réalisation prend le relais. Recette : SVG sans trait généré au build,
             GSAP Draggable + inertia et hitTest (phase 2), boutons Poser au clavier et au toucher.
Emotion:     Voir son projet prendre forme en un geste.
Motion verb: emboîter
Screenshot:  Fond gris clair, maison béton et toit ardoise au centre, annexe verte posée, garage brique en
             cours de glisser, « Agrandir, à la main » en Bungee à gauche.
```

Références : palaraiffeisen (étalon : maquette nette et calme qu'on a envie de toucher), belgradearbor (le dessin
laisse place à la photo du même bâtiment), koto (triptych texte, grande photo, deux vignettes), abodu (usages
de l'agrandissement face à une photo).

## Système

| Rôle | Valeur | Note |
|---|---|---|
| ground | `#F1F1EF` | gris clair neutre, pas de crème |
| ink | `#151515` | 16:1 sur le fond |
| muted | `#54544E` | texte secondaire, 6,7:1 |
| line | `rgb(21 21 21 / 0.14)` | |
| maison (béton) | `#CFCCC6` | murs ; ardoise `#4B5258` pour le toit |
| annexe (vert) | `#2F7A4A` | texte blanc 5,3:1 |
| garage (brique) | `#B4472F` | texte blanc 5,4:1 |
| carport (bleu pierre) | `#3D5A73` | texte blanc 7:1 |
| terrasse (ocre) | `#C68A2C` | texte encre 6:1 |

La couleur ne sert qu'au dessin, aux boutons Poser et au bandeau de chaque volume : une couleur = un volume, partout.

Typo : **Bungee 400** (Google Fonts) pour les titres de 4 mots au plus ; **Figtree 400/600** (Google Fonts) pour le
texte, l'interface et les titres longs. Auto-hébergées dans `public/fonts/`. Titres en interligne 1, sans tracking.

Grille : 12 colonnes, gouttière fluide. Plateau sur les colonnes 1 à 9 (titre en haut à gauche), réserve des
volumes en 10 à 12, carte du volume posé sous le plateau. Une section par volume ensuite, chacune avec une
composition différente. Radius : 0 pour le dessin, les photos et les blocs ; 4 px pour les boutons et champs.
Imagerie : axonométrie en aplats (3 valeurs par couleur : dessus, face gauche, face droite), puis photos du client.
Aucune texture, aucun trait, aucune ombre portée hors état de survol.

Motion language (phase 2) : « emboîter ». Arrivée des volumes en réserve par glissement, accroche avec un petit
rebond (`back.out(1.6)`, 0,45 s), fondu dessin vers photo (0,6 s), oscillation de 2 px au repos sur la réserve.
Reduced motion : ni rebond ni fondu, le volume apparaît posé et la carte s'affiche.

## Wireframes

Plateau (accueil, écran 1)
```
| Entreprise Depasse      Agrandissements Réalisations Entreprise  0479..  [Devis] |
| AGRANDIR,                                               |  Les volumes            |
| À LA MAIN          /\_______                            |  [annexe]   Poser       |
| chapô 3 lignes    /  maison \  ____                     |  [garage]   Poser       |
|                  |  béton    ||garage|                  |  [carport]  Poser       |
|                  [annexe]____|______|                   |  [terrasse] Poser       |
|--------------------------------------------------------------------------------- |
| carte du volume posé : photo | ce que nous réalisons | [Devis pour cette annexe]  |
```
Annexe : triptych koto (texte 3, grande photo 6, deux vignettes 3).
Garage : bloc de couleur plein sur 5 colonnes (texte blanc), photo à droite débordant jusqu'au bord, vignettes dessous.
Carport : grand dessin isolé du carport à gauche, texte à droite, mention « pas de photo publiée » (aucune photo).
Terrasse : photo pleine largeur, texte en trois colonnes dessous, deux vignettes.
Chantier chez vous : phrase large en Figtree 600 sur 8 colonnes, deux actions.
Méthode : liste numérotée de 5 rangées (1, 3, 5 marquées « exemple »).
Devis : formulaire court, volume prérempli, à droite le téléphone en grand.
Pied : coordonnées en 3 colonnes puis pied KYW.

390 px : titre, maison, quatre boutons de volume en grille 2 x 2 (pas de glisser : toucher pose), la carte suit ;
barre basse fixe « Appeler » et « Devis ».

Pages : accueil (plateau), agrandissements (4 volumes avec ce que l'entreprise réalise, puis ses autres travaux),
réalisations (7), entreprise, devis (formulaire, coordonnées, TVA 6 % exemple, FAQ), 404 (maison sans porte :
« Pas d'accès par ici. »).

## Test de généricité

Un modèle générique proposerait un configurateur de véranda ou une grille de six cartes à icônes. Ici seuls les
quatre agrandissements réellement proposés par l'entreprise sont posables (Annexes, Garages, Carport, Terrasse),
chacun relié à ses travaux et à ses photos, et le carport dit franchement qu'il n'a pas de photo. Changements
faits après le test : pas de prix, pas de délai, pas de choix de matériaux inventé dans le dessin ; les couleurs
identifient des volumes, elles ne sont pas un accent décoratif.
