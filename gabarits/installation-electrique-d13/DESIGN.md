# d13 · Câble à la borne (P2·T5·S10·M2·I3)

## Concept Card
- Idée : une borne, c'est d'abord un câble depuis le tableau. Le site suit ce câble du tableau au parking.
- Métaphore : le câble que l'électricien tire du tableau jusqu'au garage, le long du mur.
- Signature : parking plein écran ; câble SVG (un trait noir souple, épaisseur constante) du médaillon du tableau à la borne
  détourée, avec les trois étapes publiées accrochées dessus. Phase 2 : pin 300vh, `stroke-dashoffset` en scrub sur
  `[data-cable-path]`, étapes `[data-etape]` allumées au passage, témoin vert `.temoin`.
- Signature sur les pages intérieures : composant `TeteCable` (un câble de la première station à la photo de la page,
  stations propres à la page).
- Verbe : traverser. Étalon : caeli-energie wheel-3 (élément net qui accompagne le défilement).

## Système
- Palette : béton clair `#E9E4D8` (fond), noir câble `#121212` (texte, câble), vert charge `#5DBB7A` (accent seul :
  pastilles, témoin, jamais de texte sur fond clair), gris béton `#8A867D` (filets), blanc (cartes). Texte doux `#4A4740`.
- Typo (Google, auto-hébergées) : Antonio 600/700 (titres, repère vertical, capitales) ; Manrope 400/600 (texte).
- Grille : 12 colonnes, gouttière fluide ; scène du câble en coordonnées 1200x900 (desktop ≥ 1200 px), colonne verticale
  en dessous. Radius 12 px sur cartes, champs, boutons. Grain béton SVG à 6 %.
- Motion (phase 2) : fondu de la photo ; câble en scrub ; dépliage des accordéons ; témoin lent au repos.
- Conversion : « Devis borne » dans l'en-tête, sous la scène, barre basse mobile ; chaque étape mène à la FAQ puis au devis.

## Wireframes
```
Accueil / Parking                         Accueil / Le câble (≥ 1200)
+--------------------------------------+  +--------------------------------------+
| Dyvelec   nav            [Devis borne]|  | (tableau) légende     LE CÂBLE       |
|R                                      |  |    |      +-étape 1-+     +-étape 3-+ ||
|E      photo parking plein écran       |  |    \______o_________      o        borne
|C                                      |  |                    \__o__/          |
| DU TABLEAU                            |  | [domicile|copro|entr.] +-étape 2-+   |
| À LA BORNE.      [Devis borne] [tél]  |  +--------------------------------------+
+--------------------------------------+
Mise en main        | fonctions (accordéon)  | vue schématique            |
Pour qui            | domicile | copropriété | entreprise  -> devis       |
Questions           | titre 4 col | accordéon 8 col                        |
Garanties           | certifications à confirmer | garantie + RGIE         |
Devis borne         | promesse 4 col | formulaire 8 col                    |

Page intérieure (TeteCable)
+------------------------------+-------------------+
| H1                           |                   |
| chapô                        |   photo de page   |
| [Devis borne]                |                   |
+------------------------------+-------------------+
| (départ)---o station---o station---o station--->  |
+--------------------------------------------------+
390 px : photo 80vh, titre dessous ; câble vertical à gauche, sans pin ; barre basse « Devis borne ».
```

## Pages
`/`, `/bornes-particuliers/`, `/bornes-entreprises/`, `/photovoltaique/`, `/faq/`, `/realisations/`, `/devis/`,
`/garanties/`, `/zone/`, `/conformite/`, `/services/` (autres travaux, pour que les 14 services du client soient
visibles), `/404`.

## Mouvement (phase 2, 23/12/2026)
- Scène du câble : coordonnées 1200x750 (16/10, et non 4/3 : à 4/3 bornée par la fenêtre, les cartes débordaient).
  Épingle et scrub seulement si la fenêtre fait au moins 1200 x 790 px (la scène doit tenir entière) ; épingle de 300vh
  (`end: '+=200%'`, scrub 0,6) ; le câble se trace (`stroke-dashoffset`), chaque station et sa carte s'allument quand le
  tracé les atteint (fraction calculée sur le path), le dernier sixième pose la borne (y 24 → 0) et allume le témoin.
  Cartes non atteintes : fond blanc à 45 %, 0,75 rem plus bas, texte toujours lisible. Numéros d'étape en languette noire.
- En dessous (mobile, tablette, portable bas) : colonne ; le fil vertical se tire au défilement (`--fil` en scrub),
  pastilles d'étape et témoin allumés au passage, sans épingle.
- Ouverture : photo en léger recul (scale 1,06 → 1, 2,2 s) et glissement sous le texte au défilement (≥ 768 px) ;
  titre jamais animé. À 390 px la photo fait 52svh (et non 80vh du cahier) pour que le titre soit peint au premier écran.
- Pages intérieures (`TeteCable`) : le câble se tire de gauche à droite (clip-path, 1,5 s) et les stations s'allument
  à son passage ; en colonne, le fil vertical.
- Transition de page : panneau noir câble qui traverse de gauche à droite (sens du câble). Accordéons : dépliage
  `::details-content` (interpolate-size), vue de l'accordéon en fondu court. Mouvement au repos : témoin qui respire.
- Mouvement réduit et sans JS : câble tracé, étapes allumées, borne posée, aucune épingle (la classe `.is-anim` n'est
  posée que par le script).

## Choix écartés
- Pas de préchargeur : la photo et le titre sont peints au premier rendu.
- Médaillon, parking et borne viennent de chantiers différents : légende « Schéma illustratif, photos de chantiers
  différents » près du médaillon.

## Test de généricité
Sans le nom, il reste le parking, le tableau et la borne réels du client, sa méthode en trois étapes publiée et ses
réponses sur le délestage et la déclaration au gestionnaire de réseau.
