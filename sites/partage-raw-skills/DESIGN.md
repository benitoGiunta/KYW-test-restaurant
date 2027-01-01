---
name: Partage raw-skills
colors:
  primary: "#8A4A2B"
  ardoise: "#262624"
  ardoise-claire: "#3E3E3B"
  chaux: "#EFE8DC"
  lin: "#DCCDB9"
  ambre: "#8A4A2B"
  encre: "#1D1D1B"
typography:
  affiche:
    fontFamily: Syncopate
    fontWeight: 700
    letterSpacing: 0.08em
  lecture:
    fontFamily: Spectral
    fontWeight: 400
    fontSize: 18px
    lineHeight: 1.55
rounded:
  lame: 4px
spacing:
  gouttiere: 24px
  section: 120px
---

# Partage · raw-skills · DESIGN.md

## Implementation principles
- Concept en une phrase : **le signe mural de la salle, quatre lames d'ardoise dont deux s'emboîtent par une demi-lune, comme deux convives qui se partagent une assiette.**
- Astro statique, CSS vanilla, aucun JS nécessaire au contenu. Chemins par `import.meta.env.BASE_URL`.
- Fond crème (chaux du mur de brique), lames anthracite (ardoise du signe), un seul accent ambré (verres, photo 17).
- Titres en capitales très larges (Syncopate, écho du logo), lecture en serif (Spectral).
- Les photos ne dépassent jamais largeur source / 1,5 : aucune photo plein écran, elles sont taillées par la demi-lune et posées contre les lames.

## Palette du lieu (R9)
| Jeton | Valeur | Tiré de |
|---|---|---|
| `ardoise` | #262624 | lames du signe mural, `04-salle-signe-mural.jpg` (pixel 300,150 : #40403E, assombri pour AA) |
| `chaux` | #EFE8DC | mur de brique peinte, `04-salle-signe-mural.jpg` (pixel 50,50 : #DBCEBB, éclairci) |
| `lin` | #DCCDB9 | plateau de table, `06-table-dressee-citronnier.jpg` / `04` (pixel 550,700 : #B5A492) |
| `ambre` (accent unique) | #8A4A2B | verres ambrés, `17-verres-table.jpg` (pixel 100,100 : #805F4C, saturé) |
| `encre` | #1D1D1B | logo `20-logo-partage.png` (#1D1D1B) |
Fonds de section : chaux, lin, ardoise (3 au plus). Matière : grain léger sur les lames (dégradé fin), filet losangé du claustra au pied.
Contrastes : chaux sur ardoise 14,5:1 ; encre sur chaux 15:1 ; chaux sur ambre 6,6:1 ; ambre sur chaux 6,6:1.

## Typographie (R8)
- Voix d'affiche : **Syncopate 700**, capitales larges espacées, justifiée par le logo (capitales géométriques larges et espacées).
- Voix de lecture : **Spectral 400**, serif de livre, contraste fort avec l'affiche ; justifiée par la signature manuscrite « Charles Jeandrain » (registre cuisine d'auteur).
- Échelle (5 niveaux) : 15 px (méta), 18 px (corps), 24 px (plats), clamp 32–56 px (titres de section), clamp 56–200 px (h1, une fois par page).
- Polices auto-hébergées woff2 : syncopate-700 (17 Ko) + spectral-400 (21 Ko) = 38 Ko, préchargées.

## Composants de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| `Lame` | bande anthracite légèrement décalée (comme les lames du mur), porte un titre ou une action | toutes |
| `Demi-lune` | masque d'image : bas convexe (`border-radius` elliptique) ou haut concave (`mask` radial), les deux pièces du signe | accueil, carte, maison, infos |
| `Emboîtement` | changement de section : le bas d'une section est convexe, la suivante commence concave (SVG de la courbe du signe) | accueil, maison, infos, carte |
| `Signe` | le signe mural entier en SVG (4 lames, 2 demi-lunes), marque de page, favicon, repère de l'index de carte | toutes (en-tête de page, index, 404) |

## Do's and Don'ts (socle R1 à R22)
- R1 Do : les 4 composants ci-dessus sur chaque page. Don't : décor qui resterait valable pour un autre restaurant.
- R2 Do : accueil ouvert par la scène pleine page du signe ; une forme exclusive par page (accueil : lunch emboîté ; carte : index à lames ; maison : frise des dates ; infos : plan schématique). Don't : la charpente commune (héros nom géant + moitié photo, liste à filets, bande numéro géant).
- R3 Do : premier écran plein à 1440×900, titre et photo qui se chevauchent. Don't : colonne vide > 200 px.
- R4 Do : h1 ≥ 88 px à 1440, plus gros texte du premier écran, « Partage » + « bistro à partager, Namur ».
- R5 Do : table photo → emplacement ci-dessous, affichage ≤ largeur source / 1,5, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : accueil ouvert sur un plat en couleur (18, citron pressé sur le plat).
- R7 Sans objet (photos de plats et de salle présentes).
- R8 Do : deux voix, corps ≥ 15 px, un seul effet > 100 px par page. Don't : prix plus grand que le nom du plat.
- R9 Do : 3 fonds, 1 accent, alternance sur l'accueil (chaux → lin → ardoise → chaux), changements dessinés (emboîtement).
- R10 Do : entrée des lames en alternance (accueil) et de la lame-titre (pages), révélation au défilement « emboîtement » (courbes qui se referment, photos découvertes par la demi-lune, lames qui glissent dans le mur), interaction signature « on partage » (lames 2 et 3 qui s'écartent près de leur jointure), view-transition `titre-page` sur la lame du titre (fond d'ardoise qui voyage, textes sans superposition, 560 ms), survols à 2 propriétés dont une de forme ; courbes --sortie (0.23,1,0.32,1) et --glisse (0.77,0,0.175,1) d'Emil Kowalski. Don't : boucle infinie, stagger uniforme, mouvement en reduced-motion.
- R11 Do : carte de ~130 lignes → cuisine ouverte, bar en familles repliables (`details`), sélection illustrée en tête, index collant en bureau et en mobile, < 6 000 px mobile à l'ouverture.
- R12 Do : tous les prix de donnees.json sur la ligne de leur plat.
- R13 Do : 5 plats nommés avec prix sur l'accueil.
- R14 Do : horaires sans heures (non publiées), seulement les fermetures officielles ; menus non confirmés (49 €, 67 €) omis ; pas de statut « ouvert ».
- R15 Do : horaires complets sur infos seulement, une ligne au pied ; citation unique du chef en grande citation (maison) ; formats fr-BE.
- R16 Do : action principale « Réserver une table » (Zenchef), pleine, ambre ; téléphone en grand une seule fois (infos) ; logo réel dans l'en-tête sticky ; pied complet au-dessus du pied KYW ; liens externes signalés.
- R17 Do : héros mobile composé à part (object-position explicite), marque, image et CTA dans 390×844.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : `verifier-livraison.mjs` après build (og 1200×630, favicon, canonical, JSON-LD, 404 de marque, polices ≤ 60 Ko).
- R20 (phase 3) : relecture visuelle composant par composant.
- R21 Do : flèches en SVG inline (composant `Fleche`). Don't : glyphes ↗ → ✓ ☎.
- R22 Do : `aspect-ratio` + `object-position` sur chaque image recadrée ; aucun `overflow-x` sur html/body.

## Direction photo (skill design-imagery-photography, R5 à R7)
Traitement commun : légère chaleur (aucun filtre lourd), coins francs, taille par la demi-lune. Ratios : 2:3 (portrait), 4:5, 3:2.
| Rang | Photo | Qualité | Emplacement | Largeur max affichée |
|---|---|---|---|---|
| 1 | 18 citron pressé (800) | 5 | héros accueil | 520 px |
| 2 | 12 jambon ibérique (800) | 5 | héros carte | 520 px |
| 3 | 15 tartines (800) | 5 | accueil, plats | 420 px |
| 4 | 16 cuisinier au passe (800) | 5 | maison, cuisine | 520 px |
| 5 | 11 cuisinier portrait (800) | 5 | maison, équipe (sans nom) | 380 px |
| 6 | 10 façade et équipe (800) | 4 | héros infos (enseigne) | 520 px |
| 7 | 09 chef portrait (600) | 4 | héros maison, Charles Jeandrain | 400 px |
| 8 | 08 salle vue large (600) | 4 | accueil, la salle | 400 px |
| 9 | 07 claustra et signe (600) | 4 | accueil, la salle | 320 px |
| 10 | 14 bol assaisonnement (800) | 4 | carte, sélection | 420 px |
| 11 | 17 verres (800) | 4 | carte, le bar | 420 px |
| 12 | 04 signe mural (600) | 3 | maison, l'objet en entier | 360 px |
| 13 | 13 service bouteille (800×534) | 4 | maison, salle | 520 px |
Écartées : 01, 05, 06 (doublons de la salle, 600 px) ; 02, 03 (détails de couloir, qualité 3) ; 19 (flou volontaire, héros de l'ancien site) ; 21 (logo blanc, réservé à un fond sombre, non utilisé).

## Outils raw-skills
Retenus (5)
- O1 Nom en affiche : le logo est un mot court en capitales larges ; « PARTAGE » posé sur la première lame.
- O5 Note et distinctions en clair : 4,7/5 sur 50 avis Google et le référencement au Guide Michelin sont réels ; dans le premier écran, en petit.
- O7 Plats signatures en affiche : la carte a des plats nommés et des prix ; 5 plats en grand corps sur l'accueil.
- O8 Horaires en image : fermetures irrégulières (mardi midi) ; grille jours × services sans heures ni statut (R14).
- O12 Index de carte enrichi : 18 familles, ~130 lignes ; index à repère de lame.
Écartés
- O2 : aucune photo assez large pour un fond perdu (800 px max pour les plats).
- O3 : même raison, aucune photo à 100 vw.
- O4 : les chiffres forts (49 €, 67 €) sont non confirmés ; le bandeau serait creux.
- O6 : un seul prix fixe sûr (lunch 38 €), traité en composition propre.
- O9 : l'effet d'échelle est déjà pris par le h1 ; titres de section à 56 px max.
- O10 : remplacé par les ouvertures taillées en lame (forme propre à chaque page).
- O11 : une seule salle photographiée (pas de terrasse ni de bar distinct).

## Décisions de la révision 1
- Barre de la carte : 4 familles de cuisine et « Le bar » seulement (19 entrées sortaient de l'écran).
- Sous 760 px, la rangée de navigation de l'en-tête se replie au défilement descendant (hauteur 84 px puis 54 px).
- Titre d'accueil dimensionné sur sa lame (`cqi`) au-delà de 900 px.
- Heures de service affichées « à confirmer » (sources tierces, `donnees.horaires`).
