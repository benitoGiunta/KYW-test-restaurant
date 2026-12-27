---
name: Le Panorama · La treille
colors:
  gravier: "#E9E4D8"
  sauge-pale: "#D6DAC6"
  marbre: "#1E2322"
  ecorce: "#54626D"
  tabouret: "#4E5C38"
  ampoule: "#F2C46B"
typography:
  affiche:
    fontFamily: Bricolage Grotesque
    fontWeight: 800
  lecture:
    fontFamily: Newsreader
    fontWeight: 400
---

# DESIGN — Le Panorama · « La treille »

## Implementation principles
- La grille du site est la treille : un cadre de poutres fines (`--poutre`, 1 px écorce) qui délimite des cellules. Les sections se posent dans les cellules, jamais dans des cartes à ombre.
- Les photos sont rognées par la **cime** (bord supérieur festonné) ou posées nues dans une cellule ; jamais de filet autour.
- Une seule couleur d'accent (tabouret) pour l'action principale ; l'ampoule ne sert qu'aux guirlandes.
- Fonds : gravier (clair, grain), marbre (sombre), sauge pâle. Trois au plus.
- Tout le contenu est en HTML statique ; l'animation (phase 2) ne fera qu'ajouter.

## Palette du lieu (R9)
| Jeton | Valeur | Origine |
|---|---|---|
| gravier | #E9E4D8 | sol de la terrasse, `03-terrasse-platanes.jpg` (échantillon #BEB49E éclairci) |
| sauge-pale | #D6DAC6 | feuillage clair et tabourets, `05-terrasse-pergola.jpg`, `14-table-bois-verres.jpg` |
| marbre | #1E2322 | bar, `09-bar-salle.jpg` |
| ecorce | #54626D | troncs des platanes, `03-terrasse-platanes.jpg` (échantillon direct) |
| tabouret (accent) | #4E5C38 | tabourets vert sauge, `09-bar-salle.jpg` (#6E7C5A assombri pour AA : 7,4:1 sur blanc) |
| ampoule | #F2C46B | guirlandes, `06-terrasse-guirlandes.jpg` (décor seulement, jamais texte sur clair) |
Contrastes : marbre sur gravier 14,6:1 ; gravier sur marbre idem ; écorce sur gravier 5,3:1 (métadonnées) ; blanc sur tabouret 7,4:1.

## Typographie (R8)
- **Affiche** : Bricolage Grotesque 800 (opsz 96), capitales et bas-de-casse grasses, géométriques comme le « PANO » du verre (`15-biere-pano.jpg`). Titres seulement.
- **Lecture** : Newsreader 400 et italique (opsz 16), serif de texte pour la carte et les descriptions : contraste net avec la grotesque.
- Échelle (5 niveaux) : 0,95 rem (méta, 15,2 px) · 1,0625 rem (corps 17 px) · 1,5 rem · 3 rem · clamp(5.5rem, 9vw, 10rem) (un seul effet > 100 px par page).
- Polices auto-hébergées, sous-ensemble latin, 58,5 Ko au total, préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Treille** (`.treille`) | grille de poutres fines à cellules carrées ; filets écorce, nœuds aux croisements | accueil (scène), carte (rubriques en cellules), lieu (frise des espaces), infos (bloc d'accès) |
| **Cime** (`.cime`) | masque festonné en haut d'une photo (têtes de chat des platanes) | accueil (héros), lieu (salle), infos (façade), carte (bandeau) |
| **Guirlande** (`.guirlande`) | séparateur SVG : fil en chaînette et ampoules ; l'ampoule allumée marque la page courante dans la navigation | toutes (entre sections, en-tête) |
| **Gravier** (`.gravier`) | grain de fond (bruit SVG) sur les fonds clairs | toutes |

## Direction photo (R5, R6, R7)
Ratios : 3:2 (natif), 4:5 (portraits, cellules), 21:9 (bandeaux). Un héros par page. Traitement commun : aucun filtre sur les photos pro ; les deux photos faibles (16, 19) restent petites, légèrement désaturées.
Affichage maximal = largeur source / 1,5 (2048 → 1365 px ; 1440 → 960 ; 632 → 420).
| Rang | Photo | Qualité | Emplacement |
|---|---|---|---|
| 1 | 03-terrasse-platanes | 5 | héros accueil (scène treille, ≤ 1365 px) |
| 2 | 02-vue-meuse | 5 | photo pleine largeur à mi-accueil (≤ 1365 px) |
| 3 | 01-salle-principale | 5 | héros « Le lieu » |
| 4 | 07-facade-pavillon | 5 | héros infos (adresse lisible) |
| 5 | 09-bar-salle | 5 | lieu, espace « bar » |
| 6 | 15-biere-pano | 5 | accueil, bière Pano (cellule 4:5) |
| 7 | 05-terrasse-pergola | 4 | lieu, espace « terrasse » |
| 8 | 06-terrasse-guirlandes | 4 | accueil, cellule terrasse |
| 9 | 12-table-verres-vue | 4 | héros carte (bandeau 21:9) |
| 10 | 11-table-longue-vitres | 4 | infos, groupes |
| 11 | 08-vue-aerienne | 4 | lieu, situation sur le rebord |
| 12 | 18-portrait-chef | 4 | écartée : identité non confirmée dans les données |
| 13 | 17-equipe-terrasse | 4 | écartée : fiches de personnes non attendues, visages en petit |
| 14 | 04, 10, 13, 20 | 4 | écartées : redondantes (terrasse, bar, entrée) |
| 15 | 19-cuisinier-four-bois | 3 | carte, rubrique four à bois (petit, ≤ 600 px) |
| 16 | 14-table-bois-verres | 3 | écartée (1440 px, doublon de 12) |
| 17 | 16-plateau-apero | 3 | carte, rubrique apéro (≤ 420 px) |

## Do's and Don'ts (R1 à R20)
- R1 : treille, cime, guirlande, gravier sur chaque page ; l'objet est visible en entier dans la photo 03.
- R2 : pas de charpente commune ; accueil = scène pleine page « sous la treille » ; formes exclusives listées dans PLAN-SECTIONS.md ; au plus 2 sections photo/texte par page, jamais de suite.
- R3 : premier écran plein à 1440×900, titre en surimpression sur la photo.
- R4 : h1 de l'accueil ≥ 88 px, phrase « quoi + où ».
- R5 : table ci-dessus ; srcset jusqu'à la largeur native ; jamais de filet autour d'une photo ; aucun héros répété.
- R6 : héros = la terrasse sous la treille, en couleur.
- R7 : sans objet (photos suffisantes) ; aucun picto agrandi.
- R8 : deux voix, ≥ 15 px, prix jamais plus grands que le nom du plat.
- R9 : 3 fonds, 1 accent, grain gravier, transitions par la cime et la guirlande.
- R10 : phase 2 (entrée, révélation, interaction, transition de page partagée) ; coupé sous reduced-motion.
- R11 : 48 lignes → grille régulière de rubriques (cellules de treille), navigation collante, 3 niveaux (vedette, signatures, reste), rubriques insécables.
- R12 : tous les prix de donnees.json sur la ligne du plat.
- R13 : accueil nomme au moins 3 plats réels avec prix.
- R14 : pas de tableau horaire (sources contradictoires) : phrase client ; menu des fêtes affiché seulement si la date de build ≤ 31/12/2026 ; note Google omise.
- R15 : chaque fait à un seul endroit ; formats fr-BE.
- R16 : un CTA plein tabouret par écran ; numéro en grand une seule fois (page infos) ; en-tête collant au nom en HTML ; liens externes signalés ↗.
- R17 : héros mobile composé à part (object-position).
- R18 : h1 des pages intérieures dans les 500 premiers px.
- R19 : `verifier-livraison.mjs` après build.
- R20 : relecture visuelle en phase 3.

## Outils raw-skills
Retenus (4) :
- **O2 Héros photo à fond perdu** : la photo 03 (2048 px, q5) montre l'objet directeur ; titre en surimpression.
- **O3 Photo pleine largeur à mi-accueil** : la vue sur la Meuse (02, q5) est l'argument du lieu.
- **O7 Plats signatures en affiche** : tarte flambée au four à bois, croquettes de crevettes grises, tartare Angus « Instant de folie » : vrais plats, vrais prix.
- **O11 Une section par espace** : terrasse, salle, bar photographiés (05, 01, 09) → page « Le lieu ».
Écartés :
- O1 nom en affiche : « Le Panorama » est un nom générique, la phrase « quoi + où » porte mieux le lieu.
- O4 bandeau de chiffres : seuls 400/120 places et 13/20 sont sûrs ; trop peu pour un bandeau, ils vont dans le texte.
- O5 note en clair : note Google non confirmée.
- O6 grille de tarifs : pas de formule fixe hors petit-déjeuner (traité en cellule sur la carte).
- O8 horaires en image : horaires contradictoires.
- O9 contraste d'échelle des titres : un seul effet > 100 px par page déjà pris par le h1.
- O10 côte à côte : remplacé par la cime sur la page lieu.
- O12 index enrichi : 12 rubriques seulement, la navigation collante suffit.

## Révision 1 (27/12/2026, revue REVUE-1)
- Héros accueil : pleine largeur, hauteur = fenêtre moins en-tête (remplace le plafond de 1365 px) ; recadrage portrait 750 x 1363 sous 700 px (R17).
- Treille : filets fixes retirés de la photo du héros ; la treille n'y apparaît plus qu'en lueur sous le pointeur.
- R14 : « Ouvert tous les jours jusqu'à 23 h » avec « horaires à confirmer » (les deux sources concordent sur la fermeture) ; la phrase sur le téléphone est retirée.
- Menu des fêtes : section propre avec h2 et entrée d'index, masquée côté client après le 31/12/2026.
- Carte : index sur plusieurs lignes au-dessus de 900 px ; sur mobile, l'en-tête de cette page n'est plus collant.
- Lieu : panneau de titre limité à 40 rem sous la photo ; bande « Quelques repères » à trois faits.
