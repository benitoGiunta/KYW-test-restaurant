# Planche des heros — entreprise-generale-v3, tour 2 (26/12/2026)

Planches : `planche-heros-bureau.png` (1440×900), `planche-heros-mobile.png` (390×844), mesures `heros.json`
(`scripts/planche-heros.mjs`, port 6396 : 15 heros, 11 avec photo au bureau, 0 paire proche détectée par le script).
Comparées à `matrice-diversite.json`. Seuils v3 mesurés par script maison (bureau et mobile) : images au premier écran,
niveaux de titre visibles, h1, position du premier lien vers une page service (journal
`.logs/entreprise-generale-v3-heros-t2-seuils.log`).

## Résolu depuis le tour 1

| Gabarit | Tour 1 | Tour 2 | Statut |
| --- | --- | --- | --- |
| d02 | papier clair #ccccc6 (matrice `sature`) | aplat bleu-vert #649aa1, accent 187°, cadres emboîtés sur aplat | résolu |
| d08 | photo cadrée + liste (matrice `schema`) | « du cliché au trait » : annexe-05 qui passe au dessin à traits réguliers, liste adossée | résolu |
| d09 | garage-piscine-08 en premier panneau (3e accueil garage-piscine) | terrasse-02 / neuf-08 / transformation-08 ; garage-piscine sur 2 accueils (d02, d15) | résolu |
| d10 | ardoise #454849, confondu avec d13 | clair chaud #dacbb2 (conforme à sa matrice `clair_chaud`), outil dehors / dedans | résolu |
| d12 | encart bleu d'angle, jumeau de d15 | bande bleue pleine largeur (titre + CTA) au-dessus de la photo terrasse-03 | résolu |

## Lecture de la planche (tour 2)

Fonds rendus conformes à la matrice pour les 15 : sombres d01, d06, d13, d15 ; saturés d02, d09, d12, d14 ; clairs
chauds d04, d05, d10, d11 ; clairs neutres d03, d08 ; d07 évolutif (clair au premier écran).
Types de héros : photo pleine d05, d12, d15 (3) ; outil d10, d13, d14 (3) ; photo cadrée d02, d06 ; schéma d07, d08 ;
typo d01, d03 ; objet d09 (triptyque), d11 (panneau) ; nom géant d04. Aucun type au-delà de 3.

Couples relus en vignette 320 px, sans confusion : d10 / d05 (même accent 22° mesuré sur la brique, mais photo 2/3
contre composition symétrique texte-photo-texte) ; d10 / d11 (crème contre kraft encadré, serif contre mono) ;
d03 / d08 (vignettes et table contre dessin au trait) ; d02 / d12 (bleu-vert 187° typo large contre outremer 232°
en bande) ; d01 / d13 (noir chaud, liste et photo à droite, contre nuit, grille centrée).

## Paires trop proches (1 gabarit désigné sur 15)

1. **d06 / d09** — même photo au premier écran : transformation-08 est la photo d'ouverture de d06 (part 0,19) et le
   troisième panneau du triptyque de d09 (part 0,18, même taille que les deux autres). Pas de confusion en vignette
   (vert sombre contre moutarde / prune), mais une même photo sur deux accueils. **Bouge d09** (panneau secondaire,
   changement local). Quoi : troisième panneau « Rénover » en transformation-01 (grange avant travaux, 677 px suffit
   pour un tiers de largeur) ou une autre photo de transformation absente des autres accueils, au lieu de
   transformation-08 ; d06 garde sa longère.

## Excès de collection

- Fonds clairs neutres : d03, d08 (+ d07 évolutif) = 3, plafond N/3 = 5.
- Photo d'ouverture : garage-piscine d02, d15 (2, au plafond) ; aucune photo d'ouverture sur plus de 2 accueils.
- Résiduel mineur, non désigné : transformation-02 (ouverture de d07, carte de la coupe) apparaît aussi dans le cadre
  secondaire de d02 (part 0,12) ; à remplacer si d02 est retouché pour une autre raison.
- Accents : 22° mesuré sur d04, d05, d07, d10 (brique des photos, pas la couleur d'interface) ; sans effet en vignette.

## Seuils v3 sur la planche (REGLES-V3)

- Images au premier écran : 3 au plus (d02, d03, d09, d10 à 3 au bureau ; d01, d02, d10 à 3 au mobile).
- Niveaux de titre visibles : 2 au plus partout (h1 + h2, ou h1 + h3 pour d04). Un seul h1.
- Métier lisible : « entreprise générale à Malonne » dans le h1 des 15 accueils (d04 sous le nom géant, d05
  « Construire et rénover à Malonne avec une entreprise générale », d14 en surtitre).
- Services au deuxième écran : au mobile, premier lien service entre y = 363 (d06) et y = 1035 (d12), donc avant
  1688 partout ; au bureau, lien Services dans l'en-tête des 15.
- R10 : segments d'ouverture répartis (extérieurs d05, d09, d12 ; garage-piscine d02, d15 ; neuf d04, d10 ;
  transformation d06, d07 ; annexes d08, d11 ; sanitaire d01, d14 ; aucune photo d13) ; aucun au-delà d'un tiers.

## Verdict

La collection tient : les 5 corrections du tour 1 sont faites et aucune nouvelle paire ne se confond en vignette.
Seule retouche demandée : le panneau transformation-08 de d09 (doublon de photo avec d06), non bloquante pour le jury.
