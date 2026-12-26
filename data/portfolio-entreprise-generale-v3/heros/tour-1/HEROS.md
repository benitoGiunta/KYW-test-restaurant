# Planche des heros — entreprise-generale-v3, tour 1 (26/12/2026)

Planches : `planche-heros-bureau.png` (1440×900), `planche-heros-mobile.png` (390×844), mesures `heros.json`
(`scripts/planche-heros.mjs`, port 6396). Comparées à `matrice-diversite.json` (aucun FAIL ni WARN au cahier).
Mesure complémentaire des seuils v3 (script maison, 1440×900) : images au premier écran, niveaux de titre visibles,
position du premier lien vers une page service.

## Lecture de la planche

| Gabarit | Fond perçu rendu (moyen) | Héros rendu | Photo d'ouverture | Écart à la matrice |
| --- | --- | --- | --- | --- |
| d01 | sombre (#282523) | typo seule + liste, numéro | sanitaire-05 | aucun |
| d02 | **papier clair (#ccccc6)** | photo cadrée (cadres emboîtés) | garage-piscine-05 | **matrice `sature` (P6) rendue claire** |
| d03 | clair neutre (#dcdcd9) | typo + table des services, 3 vignettes | (exterieur-07, petites) | aucun |
| d04 | clair chaud / brun (#9c8c80) | nom géant sur photo | neuf-01 | aucun |
| d05 | clair chaud (#bdb6af) | photo 2/3 + texte | exterieur-04 | aucun |
| d06 | sombre vert (#4b6658) | photo cadrée | transformation-08 | aucun |
| d07 | clair neutre (#d2cecb) | schéma de coupe + liste | transformation-02 | `evolutif` : clair au premier écran (référence, garde) |
| d08 | clair neutre (#d0d0d0) | **photo cadrée + liste** | annexe-05 | **matrice `schema` rendue photo seule** |
| d09 | saturé moutarde/prune (#8f7c63) | triptyque photo | **garage-piscine-08** | **matrice : terrasse-02 (terrasse-gabions)** |
| d10 | sombre ardoise (#454849) | outil dehors/dedans autour d'une photo | neuf-03 | P8 (minérale, accent 96) rendu ardoise froide |
| d11 | clair chaud kraft (#c2bda4) | panneau de chantier | annexe-07 | aucun |
| d12 | saturé bleu (#6c6e7d) | photo pleine + encart bleu d'angle | terrasse-03 | P7 « bandes pleine largeur » réduit à un encart |
| d13 | sombre nuit (#1c1f26) | outil (questionnaire) | aucune | aucun |
| d14 | saturé prune (#5a2e44) | outil (sélecteur de besoin) | sanitaire-04 | aucun |
| d15 | sombre (#555248) | photo pleine + bandeau bas | garage-piscine-07 | aucun |

## Paires trop proches (5 gabarits désignés sur 15, plafond N/3)

1. **d02 / d07 / d08** (paires du script : fond moyen et accent proches) — trois fonds clairs quasi neutres, accents
   mesurés sur la brique des photos. **Bouge d02** (écart flagrant à sa matrice : `sature`, P6 aplats multicolores,
   accent 189°). Quoi : fond en aplats saturés au lieu du papier clair (aplat bleu-vert franc autour des cadres
   emboîtés, cadres en aplats contrastés), photo d'ouverture garage-piscine-05 inchangée.
2. **d03 / d08** — même fond clair neutre, même rapport texte/liste en vignette (titre en bandeau, services en lignes à
   filets, catégories Construire / Rénover / Aménager en marge gauche), une photo d'annexe ou de maison à droite.
   **Bouge d08** (sa matrice promet `type_heros: schema`, rendu photo seule). Quoi : héros « du cliché au trait » —
   la photo annexe-05 passe au schéma technique à traits réguliers (R8, pas de croquis à main levée) sur une partie du
   cadre, la liste des services s'y adosse ; le fond reste clair neutre. Règle aussi d07 / d08 (d07 garde sa coupe).
3. **d09 (excès de collection)** — le chantier garage-et-piscine ouvre 3 accueils (d02 garage-piscine-05, d09
   garage-piscine-08, d15 garage-piscine-07), plafond 2. **Bouge d09** (la matrice lui donnait terrasse-gabions).
   Quoi : premier panneau du triptyque terrasse-02 au lieu de garage-piscine-08 (la piscine sort du premier écran).
4. **d10 / d13** — deux fonds sombres froids (ardoise #454849, nuit #1c1f26), titre serif display centré, composition
   symétrique (services en deux colonnes autour d'une photo / grille de réponses) : se confondent en vignette.
   **Bouge d10** (P8 naturelle ou minérale promise, accent 96°). Quoi : fond pierre chaude ou vert mousse au lieu de
   l'ardoise grise, accent vert-jaune conservé ; d13 garde son fond nuit et son filet or.
5. **d12 / d15** — photo extérieure plein cadre à dominante verte, titre en bloc bas-gauche, accent bleu (228° / 205°) :
   même type de héros, même rapport texte/image. **Bouge d12** (P7 « bandes pleine largeur » réduit à un encart
   d'angle). Quoi : bande bleue pleine largeur portant titre et CTA sous ou sur la photo (photo en bande), au lieu de
   l'encart bleu dans l'angle ; d15 garde son bandeau sombre et son chantier.

## Excès de collection

- Fonds clairs neutres : d02, d03, d07, d08 = 4 (plafond 5) ; 3 après correction de d02.
- Types de héros rendus : photo pleine d05, d12, d15 = 3 (au plafond) ; photo cadrée d02, d06, d08 = 3 (2 après d08) ;
  outil d10, d13, d14 = 3 (au plafond). Aucun type au-delà de 3.
- Photo d'ouverture : chantier garage-et-piscine sur 3 accueils (paire 3). Aucune photo identique sur deux accueils.
- Accents : verts d06 (158°) et d07 (164°) dans ±20°, sans confusion en vignette (fond vert plein contre bouton) ;
  bleus d12 / d15 traités en paire 5.

## Seuils v3 sur la planche (REGLES-V3)

- Images au premier écran : 3 au plus partout (d02, d03, d09, d10 à 3). Un seul h1 par accueil.
- Niveaux de titre : 2 au plus visibles partout (d04 : le h2 « Services » est `sr-only`, faux positif écarté).
- Métier lisible : « Entreprise générale à Malonne » dans le h1 des 15 accueils (d04 sous le nom géant, d14 en
  surtitre du sélecteur).
- Services au deuxième écran : premier lien service entre y = 259 (d11) et y = 1510 (d12), donc avant 1800 partout.
- R10 : segments des photos d'ouverture répartis (extérieurs/abords d05, d09, d12 ; garage-piscine d02, d15 ; neuf
  d04, d10 ; transformation d06, d07 ; annexes d08, d11 ; sanitaire d01, d14) ; aucun au-delà d'un tiers.

## Tour 2

À vérifier : d02 rendu saturé, d08 schéma au premier écran, d09 sans garage-piscine, d10 fond minéral distinct de d13,
d12 bande pleine largeur distincte de d15.
