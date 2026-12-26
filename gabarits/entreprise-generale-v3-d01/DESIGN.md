# d01 « Numéro direct »

## Concept Card
- Idée : le téléphone est l'objet du site. Liste des six services à gauche, cadre photo au centre, numéro à droite.
- Métaphore : la page de garde du carnet d'un artisan. Verbe de mouvement : suivre. Code M1.
- Signature (majeure, une fois) : colonne du numéro au premier écran. Échos : filets, cadre 3:4, rouge brique, condensé.

## Système
- Palette : #0E0D0C fond, #EDE8E1 texte et plan équipe, #A39C92 secondaire (éclairci pour le contraste), #C4472F accent, #2A2724 plan réalisations.
- Typo : Big Shoulders Display 700-800 (titres, noms, numéro), Instrument Sans 400-600 (texte). Google Fonts, `public/fonts/`.
- Grille : 12 colonnes (6 liste, 3 cadre, 3 numéro). Rayon 0. Mouvement : fondu 200 ms du cadre, rien d'autre.

## Mouvement et états (phase 2, verbe « suivre », M1 sans moteur)
- Signature : la colonne finit en page de carnet (numéro, heures, devis en haut ; zone de chantiers calée en bas de la
  liste, bureau seulement ; en mobile la zone reste au devis). Quand elle sort de l'écran, le numéro et le devis
  remontent dans l'en-tête (0,35 s, de 0,6 rem plus bas) ; à 390 la barre d'appel monte du bas (translate 100 % → 0).
- Liste → cadre : la photo entrante se fond en 200 ms PAR-DESSUS la sortante, qui reste pleine jusqu'à la fin (jamais
  deux photos à demi), et recule d'échelle 1,035 → 1 en 0,6 s ; la légende change d'un coup (jamais deux légendes
  superposées). Ligne active : filet rouge tracé de gauche à droite (background-size) ; tant que la liste est survolée
  ou parcourue au clavier, les autres noms passent au gris secondaire.
- Un seul langage de survol ailleurs : le même filet rouge sous le nom (réalisations, chantiers, listes à filets) ;
  soulignement du numéro et de la navigation par la couleur du trait. Toucher : fond #1C1A18 sur la ligne pressée.
- Entrées : `data-motion="suite"` (réalisations, équipe), cascade de 60 ms par élément, script propre (IO sans le
  filet de 2,5 s de M1, bloc sauté posé sans animation). Rien au premier écran (LCP), rien sur le formulaire.
- Tête du devis collante en bureau : le numéro accompagne la demande.
- Mouvement au repos : aucun, par décision (ambiance « direct, franc, nocturne » ; rien ne bouge sans le visiteur).
- Mouvement réduit : mêmes contenus, bascules sèches (photo du cadre sans fondu), aucun masquage d'entrée.

## Wireframes
    Accueil  | h1 (9 col) ................ | 0479 25 26 16 |
             | groupes + 6 services | photo | devis, heures |
             | gris : réalisations 6 x 3:4 (rangée) |
             | crème : équipe (titre | 3 lignes + méthode) |
             | noir : numéro + formulaire |
    /services/        tête ; 3 bandes par catégorie (nom | filets) ; crème : appel + numéro
    /services/[id]/   tête (texte | photo 3:4) ; inclus ; conseils ; déroulé ; chantiers ; appel + numéro
    /realisations/    tête + numéro ; filtre ; grille 3:4 ; appel
    /realisations/x/  tête ; travaux ; séquence (2 chantiers) ; vues ; liées ; appel + numéro
    /contact/         numéro dans le h1 ; coordonnées | formulaire
    /404              phrase, liens services, numéro
    390               h1, numéro, devis, services à vignettes 64 px ; barre d'appel fixe en bas

## Généricité
Sans le numéro et ses trois groupes de métier, la page perd sa structure : elle ne se transpose pas telle quelle.

## Consignes de construction
h1 exact, 56 px au plus ; numéro jamais plus grand que le h1, lien et non titre ; cadre à droite de la liste ; libellés
Construire / Rénover / Aménager en marge ; lignes <= 60 px ; photos nettes seulement ; équipe en trois lignes sans
visage ; une seule interaction à l'accueil ; texte blanc sur boutons rouges ; en-tête et barre muets tant que la colonne
est visible. Écart : la consigne « numéro sur deux lignes » est contredite par R9 et le contrôle `tel-coupe` : le numéro
tient sur une ligne.

## R1 à R11
| Règle | Où |
|---|---|
| R1 | écran 1, `Services` par catégories, liens vers les six pages |
| R2 | 1 image visible, h1 unique, numéro primaire + devis secondaire |
| R3 | colonne du numéro en majeur à l'accueil ; échos ailleurs |
| R4 | survol/focus d'un service : photo + premier inclus, cadre à côté (1366x768 vérifié) |
| R5 | `Sequence` (grange, maison en brique), `Deroule` avec appel sur Échange |
| R6 | ordre des sections du socle |
| R7 | `RangeeRealisations`, titre + service |
| R8 | noir / gris / crème / noir |
| R9 | numéro `nowrap` sur une ligne, adresse en groupes |
| R10 | couvertures sur neuf, extension, rénovation, aménagement |
| R11 | légendes = un inclus du service, aucune étiquette d'image |
