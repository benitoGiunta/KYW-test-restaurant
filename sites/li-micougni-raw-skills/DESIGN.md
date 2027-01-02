---
name: Li Micougni · l'ardoise gravée
colors:
  schiste: "#262925"
  schiste-clair: "#3a3d37"
  pierre: "#ddd0b4"
  creme: "#f4ece0"
  brique: "#8a341b"
  orange: "#d4793a"
  encre: "#1f1f1c"
typography:
  affiche:
    fontFamily: Bespoke Slab
    fontWeight: 700
  lecture:
    fontFamily: Switzer
    fontWeight: 400
rounded:
  ardoise: 14px
spacing:
  gouttiere: clamp(1.25rem, 4vw, 4rem)
---

# DESIGN.md · Li Micougni (raw-skills)

## Implementation principles
- Le site est une ardoise : les scènes d'ouverture et les blocs vedettes sont des panneaux schiste à grain, bords légèrement bruts, texte « gravé » en pierre claire.
- Le trait du logo (cercle, trois traits, arches du pont) est le seul ornement. Aucun autre pictogramme décoratif.
- Fonds : 3 au plus (schiste, crème, brique en bandeau rare), alternés ; un seul accent (orange du logo) réservé à l'action principale.
- Les photos sont de vrais plats et lieux, jamais encadrées d'un filet ; un traitement commun léger (contraste +4 %, saturation −6 %, coins 14 px comme l'ardoise).
- Tout est lisible sans JS ; le mouvement viendra en phase 2 (arc qui se trace, gravure qui apparaît), coupé sous reduced motion.

## Palette du lieu (R9)
| Jeton | Valeur | Tiré de |
|---|---|---|
| schiste | #262925 | ardoise `08-ardoise-logo.jpg` (quantification : #2f322d, #44424c) |
| pierre | #ddd0b4 | gravure claire du logo sur l'ardoise `08` (#ac987e éclairci pour AA) |
| crème | #f4ece0 | fond du site actuel et murs de la salle `03-salle.jpg` (#eadcd8) |
| brique | #8a341b | banquettes `03-salle.jpg` (#793a24) et lettrage du logo `17-logo.jpg` (#90391e) |
| orange (accent) | #d4793a | disque du logo `17-logo.jpg` (#d17735) |
Contrastes : pierre sur schiste 10,9:1 ; encre sur crème 15:1 ; brique sur crème 7,6:1 ; schiste sur orange 4,8:1 (bouton). Matière : grain de schiste (bruit SVG feTurbulence) sur chaque panneau ardoise.

## Typographie (R8)
- Voix d'affiche : **Bespoke Slab 700** — empattements droits d'une lettre gravée ou pochée, proche du lettrage des ardoises de bistrot ; contraste net avec le manuscrit du logo sans le copier.
- Voix de lecture : **Switzer 400 / 600** — grotesque neutre, lisible en petit sur schiste.
- Échelle (5 niveaux) : 15-17 px corps ; 20 px chapeau ; 28-34 px titre de rubrique ; 48-72 px titre de section ; 88-168 px h1 (un seul effet > 100 px par page).
- Polices auto-hébergées, 58 Ko au total, préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Ardoise** (`.ardoise`) | panneau schiste à grain, coins 14 px, bord brut en `clip-path` irrégulier | accueil (scène pleine page), carte (ardoises à partager), la maison (citation du nom), infos (adresse et réservation) |
| **Arc gravé** (`Arc.astro`) | cercle ouvert du logo, trait pierre 1,5 px, autour d'un titre ou d'une photo | accueil (héros), carte (tête, autour de l'ardoise 08), la maison (citation), infos (adresse), 404 |
| **Trois traits** (`Traits.astro`) | les trois traits horizontaux du logo, décalés, en séparateur de rubrique et en conduite entre un plat et son prix | toutes les pages (séparateurs, lignes de carte, pied) |
| **Arches** (`.arches`) | bord inférieur de section découpé en arches du pont du logo (masque SVG) | accueil, carte, la maison, infos (changement de section dessiné) |

## Direction photo (skill design-imagery-photography, R5 à R7)
Inventaire (script PIL, `photos/index.json`) et classement :
| Rang | Photo | Taille | Qualité | Emplacement | Affichage max |
|---|---|---|---|---|---|
| 1 | 07-ardoise-partage | 1919×1279 | 5 | héros accueil (produit vedette) | 1279 px |
| 2 | 03-salle | 1919×1279 | 5 | héros la maison | 1279 px |
| 3 | 02-grill-charbon | 1290×1717 | 5 | accueil, section grillades | 860 px |
| 4 | 08-ardoise-logo | 1919×1279 | 4 | tête de carte (objet directeur, en entier) | 1279 px |
| 5 | 15-salade-chevre-service | 1600×2400 | 4 | carte, signature « Salade au chèvre chaud » | 1066 px |
| 6 | 12-plat-saumon-fume | 1600×1199 | 4 | carte, signature « Saumon fumé » | 1066 px |
| 7 | 06-terrasse | 1350×2400 | 4 | infos, terrasse | 900 px |
| 8 | 04-salle-tables, 05-salle-fenetres | 1600×2400 | 4 | la maison, la salle | 1066 px |
| 9 | 10, 09, 11 (plats) | 1600/1500/1200 px | 4 | accueil, bande « à l'assiette », alt neutre (plat non nommé) | ≤ 800 px |
| — | 17-logo | 990×980 | 5 | en-tête (petit), favicon, og | 64 px |
Écartées : 01-plat-salade-chevre (doublon de 15, prise en cuisine), 13 et 14 (qualité 3, plats non identifiables), 16-polaroids (visages de clients, qualité 3).
Ratios : 3/2 (paysage), 4/5 (portrait), 1/1 (bande d'assiettes). Un héros par page, jamais deux fois. R7 sans objet (photos de plats et du lieu disponibles).

## Do's and Don'ts (socle R1 à R22)
- R1 Do : ardoise, arc gravé, trois traits, arches visibles sur chaque page. Don't : un site qui vaudrait pour un autre restaurant.
- R2 Don't : la charpente héros géant / moitié photo → liste à filets → photo/texte → numéro géant → pied. Do : une scène ardoise pleine page sur l'accueil, une forme exclusive par page (PLAN-SECTIONS.md).
- R3 Do : premier écran plein à 1440×900, titre et photo en chevauchement.
- R4 Do : h1 ≥ 88 px, « Li Micougni, ardoises et grillades à Namur ».
- R5 Do : meilleure photo au plus grand emplacement, srcset jusqu'à la largeur native, affichage ≤ source / 1,5. Don't : filet autour d'une photo.
- R6 Do : l'accueil ouvre sur l'ardoise de charcuteries et fromages en couleur.
- R7 Don't : icône SVG primitive agrandie.
- R8 Do : deux voix (Bespoke Slab / Switzer), ≥ 15 px, AA, prix jamais plus gros que le plat.
- R9 Do : palette ci-dessus, grain de schiste, fonds alternés (schiste / crème / brique).
- R10 (phase 2) Do : entrée, révélation liée à l'objet (arc qui se trace), interaction signature (gravure au survol des lignes de carte), transition de page avec élément partagé ; survols à 2 propriétés ; reduced motion.
- R11 Do : carte de 53 lignes = grille régulière de rubriques insécables + index collant qui suit la lecture ; 3 niveaux (ardoises en vedette, signatures avec photo, reste) ; « Prix sur place » une fois.
- R12 Do : tous les prix de donnees.json sur la ligne de leur plat.
- R13 Do : l'accueil nomme les 3 ardoises et 3 grillades avec prix.
- R14 Don't : horaires détaillés non sûrs ; une phrase (« ouvert à partir du mardi 17 h, jusqu’au dimanche 17 h ; fermé le lundi ; heures de service par téléphone »), aucun statut ouvert/fermé.
- R15 Do : chaque fait à un seul endroit (terrasse sur infos, histoire sur la maison, horaires complets sur infos, pied en une ligne) ; format fr-BE.
- R16 Do : bouton plein orange « Réserver », numéro en très grand une seule fois (infos), en-tête sticky avec le logo réel, liens externes signalés, pied du restaurant complet au-dessus du pied KYW.
- R17 Do : héros mobile composé (object-position explicite), marque + image + CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : og 1200×630, favicon, apple-touch-icon, canonical, JSON-LD Restaurant (champs sûrs), 404 de marque, polices ≤ 60 Ko ; contrôlé par `verifier-livraison.mjs`.
- R20 (phase 3) Do : relecture composant par composant à 1440 et 390.
- R21 Don't : glyphes Unicode d'icônes ; une seule flèche SVG inline (`Fleche.astro`).
- R22 Do : `aspect-ratio` + `object-position` sur chaque image recadrée ; aucun débordement ; pas d'`overflow-x` sur html/body.

## Outils raw-skills
| Outil | Décision | Raison |
|---|---|---|
| O1 Nom en affiche | écarté | le nom est porté par le logo manuscrit ; un nom bord à bord en slab copierait le logo, le h1 dit « quoi + où » |
| O2 Héros photo à fond perdu | **retenu** | `07-ardoise-partage` (1919 px) déborde à droite sous la scène ardoise, titre en surimpression |
| O3 Photo pleine largeur à mi-accueil | écarté | aucune photo assez large pour 100 vw sans dépasser source / 1,5 |
| O4 Bandeau de chiffres réels | écarté | pas 3 chiffres sûrs (avis non vérifiés, couverts en salle inconnus) |
| O5 Note et distinctions | écarté | aucune note vérifiée dans donnees.json |
| O6 Grille complète des tarifs | écarté | pas de formule à prix fixe hors menu enfant |
| O7 Plats signatures en affiche | **retenu** | les 3 ardoises à partager gravées en grand corps sur l'accueil, avec prix |
| O8 Horaires en image | écarté | horaires détaillés non sûrs (R14) |
| O9 Contraste d'échelle des titres | **retenu** | titres de section 64-72 px slab contre corps 17 px, métadonnée en petit |
| O10 Pages intérieures côte à côte | **retenu** | la maison : h1 à gauche, salle `03` jusqu'au bord droit |
| O11 Une section par espace | écarté | la salle et la terrasse sont traitées chacune une fois (R15), pas assez d'espaces |
| O12 Index de carte enrichi | **retenu** | 10 rubriques : index collant, marqueur « trois traits » sur la rubrique lue |

## Révision 1 (revue passe 1)
- « Réserver » : appel direct sous 48 rem, ancre `/infos/#reserver` au-delà (composant `Reserver.astro`).
- Conduites « trois traits » : largeur fixe devant le prix (grille), masquées sous 30 rem.
- Index de carte : retour à la ligne permis dès 64 rem, fondu de bord en dessous ; les traits de survol passent sous le libellé.
- La maison : trois points concrets sans numéros (au lieu de quatre valeurs), section « Privatisation et menus sur mesure ».
