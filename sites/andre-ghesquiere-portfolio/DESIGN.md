# DESIGN · andre-ghesquiere · portfolio

## Choix du gabarit

Cabinet de deux avocats, huit matières sans texte, sans honoraires, sans FAQ, deux photos (portrait réel, baie de
pierre), présentation courte « dans le respect, l'écoute et la transparence ».

| Gabarit | Note /5 | Pourquoi |
|---|---|---|
| d01, d15 | 1 | corpus de questions absent |
| d02, d07, d10, d11, d13 | 2 | signature bâtie sur des situations en « je » ou des affiches : à inventer |
| d03, d06 | 1 | barème et honoraires absents |
| d05 | 1 | juridictions non prouvées |
| d08, d14 | 1 | réponses rédigées absentes |
| d09 | 2 | deux publics distincts non prouvés |
| d12 | 2 | situations et pièces du premier rendez-vous non publiées |
| **d04** | **4** | accroche de trois mots forts tirée de la phrase du cabinet ; le reste se retire sans casser la forme |

**Retenu : avocats-d04** (« interligne ouvert »). Adéquation estimée : 75 %. Raisons : les trois mots sont ceux du
cabinet ; la signature ne demande aucun contenu de plus ; typographie et aplats tiennent avec deux photos. Limite :
matière disponible (ni textes par matière ni premier rendez-vous), « Transparence » (12 lettres) réduit le corps.

## Sections

- Conservées : phrase empilée (accueil et têtes de page), matières, avocats, coordonnées, transition en trois bandes.
- Retirées : entreprises / particuliers, questions, mémos, barème et page honoraires, assistantes, formulaire
  « exposer votre dossier » (aucun formulaire sur le site), juridictions, réseaux.
- Ajoutées : tête du hero (noms, « avocats à Namur », adresse, téléphone ; porte le h1), pages matières (liste) et
  contact, aide juridique, paragraphe général sur les honoraires, médiation et droit collaboratif (texte général).
- Composants : `Matieres`, `Avocats`, `Coordonnees` ; slot `tete` d'`Empile`.

## Direction artistique

Pas de logo : teinte brun-gris du site actuel et de la pierre (`--c-garance` #57392c, sable #efe6dd, encre #241813 ;
noms de jetons du gabarit conservés). Instrument Serif et Public Sans. Photos virées en brun
(`scripts/prep-photos.mjs`). Favicon « AG », OG composée (`scripts/og.mjs`). Corps et textes secondaires ≥ 17 px.

## Mouvement et interactions (phase 2)

- Signature « espacer » : accueil épinglé à partir de 1024 x 600, les vides s'ouvrent au défilement ; l'ouverture est
  calculée sur la place restante pour que les trois mots, les trois phrases et les boutons tiennent dans le cadre final
  (seule la tête du hero sort par le haut). Entrée des mots de 24 px sans opacité ; rideau en trois bandes.
- Sous 1024 px, sans script ou en mouvement réduit : état ouvert statique, rien de caché, pas d'épingle.
- Interactions : survols et focus (nav, boutons, liens, lignes de matières), menu fermé par Échap, clic ou focus
  extérieur, retour sur l'ancre après une transition de page, portraits dévoilés au défilement.
