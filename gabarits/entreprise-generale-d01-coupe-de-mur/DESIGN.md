# Coupe de mur (d01) : DESIGN.md

## Concept Card
- **Idée** : ce qu'une entreprise générale fait de mieux disparaît sous l'enduit. Le site remet la maison en coupe et montre, couche après couche, ce qui la fait tenir.
- **Métaphore** : la coupe de mur d'un dossier de permis, tirée à l'encre, colorée à la main, qui se construit sous les yeux.
- **Signature** : chapitre « Ce qui ne se voit plus » : coupe SVG en 7 calques (semelle, élévation, isolant, coulisse, parement, enduit, toiture), un calque par légende ; fond qui passe de la terre au blanc de chaux.
- **Émotion** : la confiance qui vient de comprendre ce qu'on paie. **Verbe de mouvement** : stratifier.
- **Image clé** : coupe à mi-hauteur, semelle et blocs posés, isolant en cours de tracé, « 18 cm » en serif géant à droite.
- **Étalon** : dwell.au (un seul objet tient l'écran ; ici décalé à gauche, jamais centré entre deux légendes).

## Système
### Palette
| Rôle | Valeur | Usage |
| --- | --- | --- |
| terre | #1B1612 | ouverture, en-tête sur l'ouverture |
| chaux | #ECE8E0 | fond clair ; encre sur terre (14,69:1) |
| encre | #17130F | texte sur chaux (15,12:1) |
| muted | #6E604F | texte doux sur chaux (4,98:1), jamais sur terre |
| trait | #B8A48A | trait de coupe ; texte doux sur terre (7,45:1) ; jamais en texte sur chaux |
| ardoise | #5E7A6B | couche active, filets, anneau de focus ; jamais en texte |

Teintes du dessin (aquarelle sur le plan, jamais derrière du texte) : béton #8C7F70, bloc #BBA98F, isolant #CFA862, parement #97563E, enduit #D9CDB8, membrane #3A322B.

### Typographie (auto-hébergée, Google Fonts via font.mjs)
- **Gloock 400** : titres et chiffres clés, tracking -0.02em, chiffres tabulaires.
- **Schibsted Grotesk 400 / 500 / 700** : texte et interface ; cotes en petites capitales +0.04em.

### Grille, rythme, formes
12 colonnes, marges 6vw. Coupe : colonnes 1 à 6 ; légendes, cotes et chiffre clé : colonnes 8 à 12 ; colonne 7 vide.
Un chapitre long (7 légendes d'environ 90vh) entre des sections courtes. Radius 0 partout, 999px sur le seul bouton de devis.
Grain papier (feTurbulence, 0,05) sur la chaux ; hachures 45° comme seule texture graphique.

### Langage de mouvement (phase 2)
Tracer puis teinter (stroke-dashoffset puis fill, `pathLength="1"` posé sur les traits). Aucun rebond. Entrées : semelle 0,9 s à l'ouverture, clip bas vers haut sur les photos, lignes en fondu décalé. Reduced motion : coupe complète, liste numérotée, fond chaux, aucun scrub.

## Wireframes (1440)
```
Ouverture (terre, 100svh)
| Depasse        Services  Réalisations  Entreprise   (Demander un devis) |
|  [coupe au trait, vide]   col 1-6  |      |  Ce qui tient la maison      |
|                                    |      |  finit sous l'enduit.        |
|  0/7                               |      |  chapô + (devis) + téléphone |

Ce qui ne se voit plus (chaux, signature)
|  [coupe sticky, col 1-6]  |    | 01 Semelle        30 cm (exemple)        |
|                           |    | phrase en deux temps, travail, photo 4:5 |
|  jauge 1..7 (bas gauche)  |    | ... 07 Toiture -> (Demander un devis)    |

Métiers       | métier à filet ........ | ce qu'il pose .................. |  (6 lignes)
Réalisations  | [4:5]   |          | [4:5] |            | [4:5] |  quinconce, cartouche
Méthode       | 1 Visite | 2 Devis | 3 Préparation | 4 Chantier | 5 Réception |
Devis         | titre, téléphone, TVA, BCE      | formulaire 4 champs + photos  |
Pied          | coordonnées | bureau | entreprise   puis pied KYW            |
```
## Wireframes (390)
```
| Depasse                         |
| Services Réalisations Entreprise|
| titre (serif)                   |
| coupe au trait                  |
|--- chapitre ---                 |
| [1][2][3][4][5][6][7] jauge     |  collée sous l'en-tête
| coupe 45vh collée               |
| légende, chiffre 56px, photo    |
| [ Demander un devis ] barre fixe|
```
Pages : `services` (un bloc par métier, coupe partielle en tête), `realisations` (index + 7 fiches), `entreprise`, `devis`, `404` (« Couche introuvable », coupe vide, jauge 0/7).

## Test de généricité
Remplacer la coupe par une photo de façade : le site perd son propos. Aucun autre métier ne peut prendre ce hero ; le mécanisme (couches, métiers reliés à une couche) n'a de sens que pour qui bâtit.
