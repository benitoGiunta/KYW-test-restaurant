---
name: Bienvenue chez vous · L'enseigne en potence
colors:
  creme: "#f7efe4"
  rouge-enseigne: "#b83024"
  nuit: "#2b1613"
  fer: "#7d2117"
  encre: "#2b1613"
typography:
  affiche:
    fontFamily: Instrument Serif
    fontStyle: italic
    fontWeight: 400
  lecture:
    fontFamily: Figtree
    fontWeight: 400
rounded:
  cartouche: 18px
spacing:
  section: 7rem
---

# DESIGN · Bienvenue chez vous (raw-skills)

Concept : rue Pépin, une enseigne rouge pendue à sa potence de fer forgé dit « Bienvenue chez vous… » ; chaque page s'ouvre sous cette potence, et chaque titre, chaque prix, chaque invitation se pose sur sa cartouche. Objet : `photos/17-enseigne.jpg`.

## Implementation principles
- **Typographie** : voix d'affiche Instrument Serif italique (réponse au logo manuscrit penché de l'enseigne), voix de lecture Figtree (sans géométrique minuscule de « fine cuisine et créativité » sur la même plaque). Échelle 5 niveaux : 15/17 px corps, 22 px, 36 px, 64 px, h1 88–150 px (une seule taille > 100 px par page).
- **Couleur** : crème du mur et des assiettes (fond dominant), rouge enseigne (accent unique + un bandeau), nuit « aux bougies » (section sombre). Fer `#7d2117` réservé au trait de la potence.
- **Espacement** : sections à 7 rem, gouttière `clamp(1.25rem, 5vw, 4.5rem)`.
- **Image** : plats vus de dessus, jamais encadrés ; les photos « pendent » à la potence par deux chaînettes ; traitement commun pour les photos q3 (contraste +6 %, léger grain via `filter`), petit format.
- **Hiérarchie** : la cartouche porte toujours le titre principal ou le prix ; une seule cartouche pleine rouge par écran (CTA ou titre).

## Palette (R9)
| Rôle | Couleur | Pris sur |
|---|---|---|
| Fond clair | `#f7efe4` crème | mur de l'enseigne, assiettes (17, 03) |
| Accent + bandeau | `#b83024` rouge enseigne | cartouche de `17-enseigne.jpg` (pixel 300,250 → 174,42,27, éclairci) et `09-carte-visite-serviette.jpg` |
| Fond sombre | `#2b1613` nuit | lueur des bougies (valeurs du site), ombre portée de la potence (17) |
| Trait | `#7d2117` fer | fer forgé peint de la potence (17) |
Contrastes : crème sur rouge 5,6:1 ; rouge sur crème 5,4:1 ; crème sur nuit 15:1.
Matière : grain léger sur le crème (bruit SVG en `background-image`, opacité 0,06), lueur chaude radiale sur la nuit.

## Composants nommés du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| `Cartouche` | plaque à coins concaves et ventre chantourné (masque CSS `radial-gradient` aux coins + `border-radius`), rouge ou crème, bord fer 1 px intérieur | toutes : h1 des pages intérieures, prix des formules, CTA, logo d'en-tête |
| `Potence` | barre de fer forgé horizontale terminée par une volute (SVG `vector-effect` non mis à l'échelle), d'où pendent des éléments | toutes : héros accueil, nav collante de la carte, frise maison, bloc d'accès infos, 404 |
| `Chaînettes` | deux traits verticaux fer qui suspendent une photo ou une plaque à la potence | accueil (logo, photo), carte (plaques de prix), maison (frise), 404 |
| `Volute` | crosse de fer en petit, numéro d'escale ou séparateur | accueil (escales), carte (Saveurs du Mois), maison (valeurs) |
| `Carte d'invitation` | carte rouge inclinée de 3° posée sur fond nuit, logo manuscrit + appel propre à la page (tirée de 09) | fin de chaque page |

## Table photo → emplacement (R5, R6)
Classement : q5 = 03, 04, 05, 12, 14, 15, 18, 19, 22, 23 ; q4 = 01, 02, 09, 13, 17, 24 ; q3 = 06, 07, 08, 10, 11, 16, 20, 21. Ratios : 4:3 (plats), 3:4 (portrait 09), 21:9 (bandeau pleine largeur). Affichage max = largeur source / 1,5.
| Photo | Emplacement | Largeur max |
|---|---|---|
| 19 Saint-Jacques sauce verte (q5) | héros accueil (pendue) | 1600 |
| 14 canard betterave (q5) | photo pleine largeur mi-accueil 21:9 | 1600 |
| 18 dessert smiley (q5) | accueil, section chef, petit | 520 |
| 03 carpaccio Saint-Jacques (q5) | héros carte | 1600 |
| 22, 12, 15 (q5) | carte, sous les plaques de prix | 420 |
| 20 boîtes lapins (q3) | carte, à emporter, petit traité | 420 |
| 09 carte sur serviette (q4) | héros maison | 960 |
| 05, 23 (q5) | maison, diptyque | 700 |
| 07 façade (q3) | héros infos (seule photo du lieu) | 1600 |
| 17 enseigne (q4) | infos, bloc d'accès, objet entier | 680 |
Écartées : 01, 02, 04, 13, 24 (plats en double avec des q5 déjà placés) ; 06, 08, 10, 11, 16, 21 (q3, saisonnier ou 1200 px) ; 10 plateau gardé en réserve.
Stratégie R7 : sans objet (photos de plats et du lieu disponibles).

## Do's and Don'ts (socle R1 à R20)
- R1 Do : 4 composants de l'enseigne sur chaque page. Don't : un rouge sans forme de cartouche.
- R2 Do : accueil = scène « enseigne pendue » ; formes exclusives (plaques de prix, frise, tableau horaire). Don't : héros nom géant + moitié photo, bande au numéro géant.
- R3 Do : premier écran rempli par la potence, le logo pendu et la photo. Don't : vide > 200 px.
- R4 Do : h1 « quoi + où » ≥ 88 px à 1440. Don't : copier le logo en h1.
- R5 Do : meilleures photos en grand, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même photo en héros sur deux pages.
- R6 Do : un plat en couleur au premier écran. Don't : objet vide.
- R7 Don't : icône SVG primitive agrandie.
- R8 Do : italique d'affiche + sans de lecture ; corps ≥ 15 px. Don't : prix plus grand que le nom du plat (sauf plaques de formules où le prix est le nom de l'offre : le titre reste plus grand).
- R9 Do : 3 fonds (crème, rouge, nuit), alternés ; grain. Don't : filet systématique entre sections.
- R10 Do (phase 2) : entrée « l'enseigne se balance », révélation des chaînettes, transition avec `view-transition-name` sur la cartouche du h1. Don't : mouvement sans `prefers-reduced-motion`.
- R11 Do : 17 lignes → grille régulière + nav collante, 3 niveaux. Don't : `column-count` sur la carte.
- R12 Do : tous les prix (49, 69, 79, 94 €, accords, 199/174 €, 109 €).
- R13 Do : accueil nomme les 6 escales d'octobre et les formules.
- R14 Do : pas de statut ouvert/fermé (horaires de tiers) ; mercredi : « prix communiqué à la réservation ». Don't : « à confirmer », sources visibles.
- R15 Do : horaires détaillés sur infos seulement, une ligne au pied ; frise à 3 dates réelles ; une citation unique en grande citation.
- R16 Do : CTA « Réserver au téléphone » plein rouge ; numéro en très grand une seule fois (infos) ; logo réel (extrait de l'enseigne) dans l'en-tête sticky. Don't : deux CTA principaux dans un écran.
- R17 Do : héros mobile composé à part (`object-position`), CTA dans le premier écran.
- R18 Do : h1 des pages intérieures dans les 500 premiers px.
- R19 Do : `verifier-livraison.mjs` après le build (og, favicons, canonical, JSON-LD, 404, polices ≤ 60 Ko).
- R20 Do (phase 3) : relecture composant par composant à 1440 et 390.

## Outils raw-skills
Retenus (5) :
- O2 Héros photo à fond perdu : non pour l'accueil (photo pendue), **retenu sur infos** : la façade 07 (2400 px) porte l'adresse lisible.
- O3 Photo pleine largeur à mi-accueil : **retenu**, 14 canard-betterave (2400 px, q5).
- O7 Plats signatures en affiche : **retenu**, les 6 escales du mois en grand corps (noms réels, pas de prix par plat : le prix est celui de la formule).
- O8 Horaires en image : **retenu sans statut**, grille jours × services ; statut écarté (horaires de sources tierces, R14).
- O10 Pages intérieures en côte à côte : **retenu** pour carte (03) et maison (09).
Écartés :
- O1 Nom en affiche : le nom est un logo manuscrit, le h1 dit « quoi + où ».
- O4 Bandeau de chiffres : notes publiques `null`, seuls 2002/2016/2020 réels, déjà dans la frise.
- O5 Note et distinctions : aucune note dans donnees.json ; la distinction 2016 va dans la frise.
- O6 Grille complète des tarifs dès l'accueil : remplacée par les cartouches de formules dans la section escales.
- O9 Contraste d'échelle des titres de section : concurrencerait la cartouche ; un seul effet > 100 px par page.
- O11 Une section par espace : aucune photo de salle ou terrasse.
- O12 Index de carte enrichi : carte courte (17 lignes).

## Hypothèses notées
- Logo : retracé depuis la carte de visite redressée en perspective (seuillage du canal vert), recolorable en masque CSS. L'extraction depuis l'enseigne gardait les reflets (révision 1).
- E-mail non affiché (domaine différent du site, incertain dans donnees.json).
- Horaires de donnees.json affichés tels quels (sources tierces concordantes), sans pastille « aujourd'hui ».
- Box Bienvenue chez vous affichée à 109 € (valeur du champ prix).
