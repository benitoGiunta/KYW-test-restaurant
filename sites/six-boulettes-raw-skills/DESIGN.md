---
name: 6Boulettes raw-skills
colors:
  pulpe: "#F3ECE2"
  bois: "#E8D8CA"
  sauce: "#3A1A0E"
  tomate: "#B3321C"
  encre: "#2A150C"
typography:
  affiche: { fontFamily: "Josefin Sans", fontWeight: 700 }
  texte: { fontFamily: "Source Serif 4", fontWeight: 400 }
rounded:
  bol: 50%
---
# DESIGN · 6Boulettes · raw-skills

## Implementation principles
- L'objet directeur, le bol rond à emporter vu du dessus, produit les formes : cercle, quart de cercle, bord de pulpe, rangée de boulettes. Pas de carte rectangulaire neutre.
- Les fonds reprennent le contenu d'un bol : pulpe (crème), bois (table rosée), sauce (brun). Un seul accent, tomate.
- La typographie contraste une géométrique ronde (les O et les 6 de Josefin Sans sont des bols) et une sérif de lecture.
- Statique d'abord : tout est lisible sans JS. Le mouvement viendra en phase 2.

## Palette (R9)
| Jeton | Valeur | Fichier photo |
|---|---|---|
| pulpe | #F3ECE2 | bord des bols, `18-sauce-tomate.jpg`, `26-riz.jpg` |
| bois | #E8D8CA | table, `01-bols-vue-dessus.jpg` |
| sauce | #3A1A0E | `21-sauce-brune.jpg` |
| tomate (accent) | #B3321C | tomate, `01-bols-vue-dessus.jpg` et `18-sauce-tomate.jpg` ; texte blanc sur tomate 6,5:1, tomate sur pulpe 5,6:1 |

Matière : grain de bois en dégradés répétés sur la scène d'accueil, et ombre portée des bols.

## Typographie (R8)
- Voix d'affiche : **Josefin Sans** 100–700 variable (28 Ko). Elle reprend la police du site actuel pour le nom « 6BOULETTES », seule trace d'identité écrite. Ses O et ses 6 ronds font écho au bol.
- Voix de lecture : **Source Serif 4** 400 (20 Ko, fichier `serif-texte-400.woff2`, famille CSS « Serif Texte »). Une sérif, pour contraster avec la géométrique.
- Total 47,5 Ko, préchargé, auto-hébergé. Échelle : corps 17 px, m, l, xl, xxl. Le xxl ne sert qu'au nom sur l'accueil. Les prix sont plus petits que les noms.

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Bol** (`Bol.astro`) | Photo dans un masque rond, cernée d'un bord de pulpe avec une ombre | accueil (héros, affiche), carte (tête, bols, desserts, sous vide), maison (portrait, brochette) |
| **Rangée de six** (`Six.astro`) | Six billes de tailles différentes, la dernière manquante (pointillé) : un seul emploi, la boulette qui manque | 404 |
| **Pastille d'étape** (`Etape.astro`) | Numéro 1–4 dans un bol rempli au quart, à la moitié, aux trois quarts puis en entier | accueil, carte |
| **Bol en quatre quarts** | Grille 2×2 arrondie en cercle, une photo par étape | accueil (exclusif) |
| **Bord de bol** | Haut de section bombé (`border-radius` elliptique) : bloc d'appel des infos, cartes de seuil de la maison | infos, maison |
| **Plan-bol** | Plan stylisé dans un bol (SVG) | infos |

## Photos (R5, R6, R7) : inventaire et emplacements
Toutes les photos ont le même rendu, lisse et probablement généré. Traitement commun : masque rond du bol et ombre portée. Affichage maximal = largeur source / 1,5.
| Photo | Source | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|
| 01-bols-vue-dessus | 1024² | A, la meilleure | héros de l'accueil | 680 px |
| 39-retrait-comptoir | 1600×900 | B | héros des infos | 1060 px |
| 02-bols-bandeau | 1024×576 | B | tête de la carte (rond) | 560 px |
| 03-freres-marteleur | 600² | C, portrait retouché | tête de la maison | 400 px |
| 40-evenement-comptoir-mobile | 1600×900 | B | maison, comptoir mobile | 640 px |
| 04–10 bols | 960² | B | carte, bols (7) ; accueil, affiche (3) | 260 px |
| 14, 18, 23, 28 | 960² | B | accueil, bol en quatre quarts | 320 px |
| 17-brochette | 960² | B | maison, engagements | 320 px |
| 30–33, 36, 38 | 960² | B | carte, desserts, potage, sous vide | 160–280 px |
| Écartées | 11–13, 15, 16 (recette non identifiée), 19–22, 24–27 (doublons de forme), 29 (assortiment trop petit en panoramique), 34–35 (dessert non identifié), 37 (visuel texte de bon cadeau) | | | |
Un héros par page, jamais la même photo en héros sur deux pages. Ratios : 1:1 (bols), 16:10 (scènes).

## Do's and Don'ts (R1 à R22)
- R1 Do : le bol et ses composants sur chaque page. Don't : aucune carte rectangulaire générique.
- R2 Do : une ouverture propre à chaque page (scène avec nom géant, côte à côte avec bol, portrait rond, photo coupée en demi-lune). Don't : pas de bande d'appel au numéro géant sur l'accueil.
- R3 Do : titre et bol se chevauchent au premier écran. R4 : h1 de l'accueil à 232 px à 1440.
- R5 à R7 : table ci-dessus ; pas de filet autour des photos ; pas d'icône géante.
- R8 : deux voix ; aucun texte sous 15 px ; un seul effet > 100 px par page.
- R9 : 3 fonds (pulpe, bois, sauce) et 1 accent ; fonds alternés.
- R10 (phase 2) : entrée, révélation liée au bol, interaction, transition de page avec élément partagé.
- R11 : carte de 58 lignes, donc grille régulière et navigation collante par rubriques ; 3 niveaux (étapes en vedette, bols photographiés, reste).
- R12 : tous les prix de donnees.json. R13 : l'accueil nomme les boulettes, les sauces et 3 bols avec leur prix.
- R14 : aucun statut ouvert ou fermé (congés et mercredi soir non sûrs) ; aucune date de création.
- R15 : horaires complets seulement sur les infos, une ligne dans le pied ; valeurs développées seulement sur la maison.
- R16 : CTA plein tomate « Commander » par téléphone ; numéro géant une seule fois (infos) ; pied du restaurant complet.
- R17 : héros mobile composé à part (nom, bol, CTA). R18 : h1 intérieurs à 116–167 px du haut à 1440.
- R19 : `verifier-livraison.mjs`, qui passe. R20 : captures en phase 3. R21 : flèches SVG `Fleche.astro` seulement. R22 : aspect-ratio et object-position explicites, aucun overflow sur html ou body.

## Mouvement (R10, phase 2)
| Moment | Forme tirée du bol | Fichier |
|---|---|---|
| Entrée | le bol se pose, son bord se remplit quart par quart | mouvement.css (`bol-pose`, `remplir`) |
| Défilement | quarts du bol qui se remplissent, boulettes qui tombent, bols posés | mouvement.ts § 1 |
| Signature | composer son bol : une étape allume son quart | mouvement.ts § 2 |
| Page | le bol de tête voyage (view-transition `bol-tete`, 560 ms) | mouvement.css |
Courbes : `--sortie` (.22,1,.36,1) pour ce qui arrive, `--dans-sortie` (.65,0,.35,1) pour ce qui se déplace. Aucune boucle.

## Outils raw-skills
- **Retenu O1**, nom en affiche : « 6Boulettes », nom court, sans logo, seule identité écrite.
- **O4 retiré (révision 1)** : le bandeau de chiffres répétait la section des quatre étapes ; la livraison est passée dans l’appel final de l’accueil.
- **Retenu O7**, plats en affiche : trois bols « tout choisi » en grand corps sur l'accueil.
- **Retenu O8**, horaires en image : les jours diffèrent (week-end fermé), d'où une grille jours × services, sans statut.
- **Retenu O10**, côte à côte : la maison (portrait) et la carte.
- **Retenu O12**, index de carte : navigation collante par rubriques, marqueur en pastille ronde.
- Écarté O2 : aucune photo assez large (1024 px) pour un fond perdu à 1440.
- Écarté O3 : même raison, la largeur max est de 1067 px.
- Écarté O5 : aucune note publique vérifiée.
- Écarté O6 : les prix en chiffres d'affiche contrediraient R8 (prix plus petit que le nom).
- Écarté O9 : direction d'objet, pas éditoriale.
- Écarté O11 : aucun espace photographié.


## Révision 1
Rangées de points retirées des sections et du pied (lues comme une pagination de carrousel). Titre du héros tenu dans sa colonne, sans halo. En-tête sous 52 rem : la navigation défile, le rang nom + Commander reste collé (`--h-entete`). Desserts : liste compacte et quatre photos à part.
