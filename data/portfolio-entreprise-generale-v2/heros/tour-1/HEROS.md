# Planche des heros — entreprise-generale-v2, tour 1 (24/12/2026)

Planches : `planche-heros-bureau.png` (1440×900), `planche-heros-mobile.png` (390×844), mesures dans `heros.json`
(`scripts/planche-heros.mjs`, port 6356, 99 s). Matrice de référence : `data/portfolio-entreprise-generale-v2/matrice-diversite.json`.

## Lecture rapide des 15 premiers écrans

| Gab. | Fond perçu (rendu) | Accent rendu | Type rendu | Photo d'ouverture | Écart à la matrice |
|---|---|---|---|---|---|
| d01 | sombre #2a2624 | 7° brique | typo seule + liste | sanitaire-05 (petite) | — |
| d02 | sable #beb49a | (noir) | photo cadrée | garage-piscine-05 | matrice « saturé 189° » ; le cahier fait passer le fond du sable au bleu piscine au défilement : 1er écran clair chaud |
| d03 | clair neutre #c7c7c0 | 82° (faible) | mosaïque / liste | annexe-07 (gros œuvre blocs + métal) | matrice annexe-02, sujet « réalisation » : ouvre sur un gros œuvre |
| d04 | brun #714d32 (bandeau) | 22° | nom géant | annexe-05 | — |
| d05 | papier #b4a99f | 22° brun | mosaïque de 3 matières | annexe-03 (annexe brique foncée) | matrice : chantier abords pierre bleue, exterieur-04 ; ouvre sur l'annexe brique foncée |
| d06 | vert #1f4a3a | 157° | photo cadrée | transformation-08 | — |
| d07 | sable clair #d4cac6 | 22° terracotta (carte « Murs et baies ») | schéma | — | matrice accent 164° (vert d'eau #2E9C7E) : rendu terracotta |
| d08 | gris clair #a8a49f | 228° (petits boutons bleus) | photo pleine annotée | annexe-06 (gros œuvre blocs + métal) | — |
| d09 | ocre saturé #c79c50 | 37° | objet | terrasse-02 | — |
| d10 | ardoise #343a3d | 97° vert | schéma au trait | transformation-02 | — |
| d11 | crème #e1daba | — | typo seule (bordereau) | — | — |
| d12 | bleu saturé #2141bf | 228° | photo cadrée + typo géante | neuf-01 (baie cintrée) | matrice photo pleine |
| d13 | sombre #1d2027 | — | outil | — | — |
| d14 | bordeaux #4b1732 | 322° | outil (phrase) | sanitaire-04 (mobile) | — |
| d15 | brun sombre #565353 | 202° (bouton) | photo cadrée | neuf-04 (arche coffrée) | matrice photo pleine |

## Paires trop proches (4 gabarits à faire bouger sur 15, plafond N/3 = 5)

1. **d05 / d08** (signalée aussi par le script : fond moyen et accent proches). Deux fonds gris-beige clairs, accent
   brun, et le même chantier d'ouverture (annexe en brique foncée : annexe-03 / annexe-06). **Bouge : d05**, qui
   s'écarte de sa propre matrice (abords pierre bleue, exterieur-04). Quoi : tuile d'ouverture et tuile la plus grande
   = « Pierre bleue » avec exterieur-04 ; tuile « Brique » avec exterieur-08 (volume neuf en brique claire) au lieu
   d'annexe-03 ; fond de page du premier écran accordé à la matière d'ouverture (gris-bleu pierre bleue, fond
   « évolutif » promis) au lieu du papier gris-beige.
2. **d03 / d08**. Même chantier d'ouverture (accepté par la matrice), même fond clair neutre, et surtout le même sujet
   photo : gros œuvre en blocs et structure métallique (annexe-07 contre annexe-06). **Bouge : d03**, dont la matrice
   promet une *réalisation* (d08 garde le *chantier*). Quoi : ligne ouverte de la liste menée par annexe-04 (annexe
   finie vue du jardin), annexe-07 retirée du premier écran ; accent olive 69° promis rendu visible (numéros, filets,
   bouton) au lieu du vert à 3 %.
3. **d12 / d15**. Même chantier (maison brique à baie cintrée, accepté par la matrice) et même motif d'arche cadrée au
   centre (fenêtre cintrée neuf-01 / arche coffrée neuf-04) ; les fonds diffèrent (bleu / brun sombre) mais les deux
   ont dérivé de « photo pleine » vers « photo cadrée ». **Bouge : d15.** Quoi : neuf-04 bord à bord sur tout le
   premier écran, titre « Fondations, dalles et maçonnerie » posé sur un voile sombre en haut à gauche, au lieu de la
   photo cadrée sous le titre.
4. **d07 / d04-d05 (accents)**. Trois accents à 22° (brun, brun, terracotta) ; d07 devait porter le vert d'eau 164°.
   **Bouge : d07.** Quoi : partie sélectionnée par défaut = toiture (sauge #A9BFA8) et accent vert d'eau #2E9C7E sur
   la carte détail, le bouton et la pastille active, au lieu de la carte terracotta « Murs et baies » qui domine le
   premier écran.

## Excès de collection

- Fonds clairs neutres : d03, d05, d07, d08 = 4 (seuil N/3 = 5) : tient ; avec d02 et d11 (clairs chauds), 6 premiers
  écrans clairs sur 15. Le déplacement de d05 vers la pierre bleue en retire un.
- Types de héros rendus : **photo cadrée sur 4 accueils** (d02, d06, d12, d15) > 3 → résolu par le passage de d15 en
  photo pleine. Mosaïque 2 (d03, d05), schéma 2 (d07, d10), typo seule 2 (d01, d11), outil 2 (d13, d14) : tiennent.
- Photo d'ouverture : aucun fichier sur plus de 2 accueils. **Chantier « annexe brique foncée » sur 3 accueils**
  (d03, d05, d08) → résolu par d05. Chantiers partagés à 2, acceptés par la matrice : salle de bain sous toiture
  (d01, d14), baie cintrée (d12, d15), annexe brique foncée (d03, d08).
- Accents à ±20° : 22° sur d04, d05, d07 → résolu par d07 ; 228° sur d08 et d12 (le bleu de d08 n'occupe que 2 % de
  l'écran, l'écart de fond suffit).

## Vigilance (non désignés)

- d02 : la matrice dit « saturé 189° », le premier écran est sable (le bleu piscine n'arrive qu'au défilement, voulu
  par le cahier). À la vignette il voisine avec d07 et d11 ; si la revue de collection le relève, montrer une touche de
  bleu piscine #3FA3B5 dès le premier écran (bouton ou filet).
- d12 : rendu « photo cadrée + typo géante » au lieu de « photo pleine » ; tient par son fond bleu unique dans la
  collection.
