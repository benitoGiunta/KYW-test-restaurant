---
name: Makimono · la coupe du maki
colors:
  nori: "#22302F"
  riz: "#FBF6EC"
  rose: "#F4D9D3"
  saumon: "#EE6C4D"
  encre: "#1B2524"
typography:
  affiche:
    fontFamily: Kalam
    fontWeight: 700
  lecture:
    fontFamily: Figtree
    fontWeight: 400
rounded:
  coupe: 50%
  bande: 0.6rem
spacing:
  section: clamp(4rem, 9vw, 8rem)
  gouttiere: clamp(1.25rem, 5vw, 4.5rem)
---

# Makimono · DESIGN.md (variante raw-skills)

Concept : **« Chaque page est une tranche de roll : le nori enroule, le riz borde, le saumon appelle. »**
Objet directeur : la mascotte maki du logo (`data/restaurants/makimono/photos/00-logo.jpg`).

## Implementation principles
1. La coupe d'abord : toute photo de plat forte entre dans une **Coupe** (rond cerclé de riz puis de nori) ou une **Bande de nori**. Jamais de photo rectangulaire bordée d'un filet.
2. Le riz porte la lecture : les textes longs (carte, infos) sont sur fond riz crème, encre sombre.
3. Le saumon est l'unique accent : boutons pleins et petits repères, jamais du texte courant sur fond clair (contraste 3:1 seulement).
4. La main pour l'affiche, la grotesque pour le reste : Kalam 700 seulement pour h1, h2 et noms en vedette.
5. Sans JS, tout est visible : les familles de carte sont des `<details>`, les animations arrivent en phase 2 et se coupent sous `prefers-reduced-motion`.
6. Faits seulement depuis `donnees.json` ; l'absence se tait.

## Palette du lieu (R9)
| Jeton | Valeur | Pris dans |
|---|---|---|
| nori | #22302F | corps de la mascotte, `00-logo.jpg` ; fonds sombres des photos `11`, `13`, `14` |
| riz | #FBF6EC | dessus de riz du logo, `00-logo.jpg` |
| rose | #F4D9D3 | pampas roses de la salle, `16-dessert-gyoza-pommes.jpg` ; rose de l'enseigne actuelle |
| saumon (accent) | #EE6C4D | tranche de saumon du logo ; saumon snacké de `11-rolls-saumon-snacke.jpg` |
| encre | #1B2524 | texte sur fonds clairs |
Contrastes : riz sur nori 12,6:1 ; encre sur riz 15,8:1 ; encre sur saumon 4,9:1 (boutons) ; encre sur rose 13:1 ; saumon sur nori 4,2:1 (titres ≥ 24 px seulement).
Trois fonds de section (nori, riz, rose), un accent (saumon). Matière : le **grain de riz**, motif de petites ellipses crème sur nori (SVG en fond, opacité faible), et la lisière bosselée.

## Typographie (R8)
- Affiche : **Kalam 700** (woff2 auto-hébergé, 21 Ko). Justification : le nom du logo est écrit à la main au feutre, trait rond ; Kalam reprend ce ductus sans copier le logo.
- Lecture : **Figtree 400 à 700** (variable, 20 Ko). Grotesque ronde et nette, contraste franc avec l'écriture manuscrite.
- Total 41 Ko, préchargées (R19).
- Échelle (5 niveaux) : 0,95 rem (méta, min 15 px), 1,0625 rem (corps), 1,5 rem (h3, noms de plats), clamp(2,2 rem, 4,5vw, 3,75 rem) (h2), clamp(3,2 rem, 9vw, 8,5 rem) (h1, ≥ 88 px à 1440, une fois par page).

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Coupe** | masque rond d'une photo, cerclé d'un anneau riz puis d'un anneau nori (coupe de maki) ; `Coupe.astro` | accueil (scène), carte (sélection), maison (héros), infos (façade), 404 (mascotte) |
| **Bande de nori** | bande nori aux coins légèrement arrondis qui enroule un titre ou un bloc (h2 posés dessus, texte riz) | toutes les pages |
| **Lisière de riz** | bord festonné bosselé (le dessus de riz de la mascotte) entre deux sections de fonds différents ; `Lisiere.astro` (SVG) | toutes les pages |
| **Compteur de pièces** | rangée de petites tranches (rond nori, cœur saumon) égale au nombre réel de pièces (8, 5, 6, 3) | accueil, carte |
| **Anneaux de composition** | cercles concentriques base → protéine → fillings → toppings → sauces, pour Create.Your.Roll et Create.Your.Bowl | accueil (aperçu), carte (détail) |

## Direction photo (R5, R6, R7)
Inventaire (largeur × hauteur, qualité de `photos/index.json`, affichage max = largeur / 1,5) :
| Rang | Photo | Taille | Q | Max affiché | Emplacement |
|---|---|---|---|---|---|
| 1 | 12-rolls-assiette | 2061×1288 | 5 | 1374 px | héros carte (bande de nori large) |
| 2 | 11-rolls-saumon-snacke | 1852×1276 | 5 | 1235 px | héros accueil (grande Coupe de la scène) |
| 3 | 13-nigiri-saumon-flambe | 1852×1339 | 5 | 1235 px | héros la maison (Coupe) |
| 4 | 14-creative-box | 1852×1276 | 5 | 1235 px | accueil, boxes ; carte, sélection |
| 5 | 15-poke-chicken | 1790×1276 | 5 | 1193 px | accueil, poké bowls ; carte, sélection |
| 6 | 10-accompagnements-gyoza | 1276×1116 | 5 | 850 px | carte, accompagnements |
| 7 | 02-rolls-planche-jalapeno | 2000×2000 | 4 | 1333 px | la maison, « à table » |
| 8 | 16-dessert-gyoza-pommes | 1178×1339 | 4 | 785 px | carte, sélection (Gyoza aux pommes) |
| 9 | 09-facade-terrasse | 1046×1309 | 4 | 697 px | héros infos (Coupe, adresse lisible) |
| 10 | 04-poke-bowl-gros-plan | 1000×1334 | 4 | 667 px | écartée : doublon des poké bowls, mieux servis par 15 |
| 11 | 01-rolls-saumon-snacke-table | 1422×1679 | 4 | 948 px | écartée : même sujet que 11, en moins bien |
| 12 | 06-salle-fenetres | 1000×1333 | 3 | 667 px | la maison, salle (petit, traitement commun) |
| 13 | 07-salle-tables | 1000×1333 | 3 | 667 px | la maison, salle (petit, traitement commun) |
| 14 | 05-plateau-terrasse | 1422×1752 | 3 | 948 px | la maison, terrasse (petit, traitement commun) |
| 15 | 03-poke-bowls-et-maki | 1000×1202 | 3 | 667 px | écartée : prise brute, fond encombré |
| 16 | 08-mochis-fraises | 1429×1275 | 3 | 952 px | écartée : fond blanc hors palette, sujet décoratif |
| — | 00-logo | 1069×1179 | — | — | en-tête (logo réel), 404 |
Ratios : 1/1 (Coupe), 16/7 (bande large), 4/5 (petits portraits). Un héros par page, aucun héros partagé. Traitement commun des photos de téléphone : `filter: saturate(1.08) contrast(1.06)` + voile chaud. Sans photo : ne s'applique pas (photos suffisantes, R7).

## Do's and Don'ts (R1 à R22)
- R1 Do : Coupe, Bande de nori, Lisière de riz sur chaque page ; logo mascotte entier dans l'en-tête. Don't : un décor qui resterait valable pour un autre restaurant.
- R2 Do : ouverture propre à chaque page ; une scène pleine page sur l'accueil ; une forme exclusive par page (voir PLAN-SECTIONS.md). Don't : héros nom géant + moitié photo → liste à filets → bande au numéro géant → pied en colonnes ; deux photo/texte de suite.
- R3 Do : premier écran plein à 1440×900, titre et Coupe superposés. Don't : colonne vide > 200 px.
- R4 Do : h1 ≥ 88 px à 1440, « Makimono, uramaki créatifs à Namur ». Don't : h1 copie du logo.
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native, max = largeur / 1,5. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : héros accueil = rolls au saumon snacké (produit). Don't : objet vide ou photo floue en grand.
- R7 Do : sans objet ici. Don't : icône SVG primitive agrandie.
- R8 Do : Kalam + Figtree, corps ≥ 15 px, 5 niveaux, un seul effet > 100 px par page. Don't : prix plus grand que le nom.
- R9 Do : fonds nori / riz / rose alternés, accent saumon, grain de riz. Don't : plus de 3 fonds, filets systématiques entre sections.
- R10 Do (phase 2) : entrée, révélation liée à la Coupe (l'anneau se referme), interaction signature (compteur de pièces), transition de page à élément partagé (h1), survols à 2 propriétés. Don't : mouvement sans repli reduced-motion.
- R11 Do : 73 lignes → familles repliables, sélection illustrée en tête, index collant aussi en mobile, < 6 000 px mobile à l'ouverture, rubriques insécables, 3 niveaux. Don't : column-count sur la carte.
- R12 Do : chaque prix, y compris par protéine, sur la ligne de son plat. Don't : prix omis.
- R13 Do : au moins 3 plats réels nommés avec prix sur l'accueil. Don't : plats génériques.
- R14 Do : pas de statut « ouvert » calculé ; pas de réservation inventée. Don't : « à confirmer », « source ».
- R15 Do : horaires complets sur infos seulement, une ligne au pied ; format 12 h, 14 h 30, 7,60 €. Don't : un fait développé à deux endroits.
- R16 Do : bouton plein saumon « Commander en ligne » (Deliverect) ; numéro en très grand une seule fois (infos) ; en-tête sticky avec logo ; liens externes signalés ; plan stylisé sur infos ; pied complet. Don't : deux CTA principaux dans un écran.
- R17 Do : héros mobile composé à part, object-position explicite, marque + image + CTA dans 390×844. Don't : grille 2×2, titre coupé.
- R18 Do : h1 intérieur dans les 500 premiers px. Don't : héros intérieur qui repousse le h1.
- R19 Do : og 1200×630, favicon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko, WebP ; `verifier-livraison.mjs`. Don't : CSS Google externe.
- R20 Do : relecture capture par composant (phase 3). Don't : plus de deux tours.
- R21 Do : flèches en SVG inline (`Fleche.astro`). Don't : glyphes ↗ → ✓ ☎.
- R22 Do : aspect-ratio + object-position explicites, débordements traités au conteneur. Don't : `overflow-x: hidden` sur html/body, largeur calculée en JS.

## Outils raw-skills
Retenus (5) :
- **O2 Héros photo** (en Coupe, pas à fond perdu) : 11 est la meilleure photo produit, 1852 px.
- **O7 Plats signatures en affiche** : rolls signatures réels à prix fixe (French Kiss 14,00 €, Chicken Nikkeï, Crazy Tempura, Spicy Fuji).
- **O6 Grille des tarifs** : les deux boxes (Fast Box 16,00 €, Creative Box 18,00 €) et les prix de Create.Your.Roll sont des prix fixes.
- **O12 Index de carte enrichi** : 10 familles, 73 lignes ; marqueur = petite tranche de maki.
- **O10 Pages intérieures en côte à côte** : la maison et infos, h1 à gauche, Coupe à droite.
Écartés :
- O1 Nom en affiche : le nom est déjà écrit à la main dans le logo ; un nom bord à bord le copierait (R4).
- O3 Photo pleine largeur : les photos pro sont sombres et horizontales, mieux en bande de nori qu'en 100 vw.
- O4 Bandeau de chiffres : un seul chiffre sûr (note Google) ; pas 3 faits chiffrés réels.
- O5 Note en clair : la note Google figure sur l'accueil en petit avec sa citation, sans chiffre géant.
- O8 Horaires en image : horaires réguliers (deux motifs) ; une phrase et un tableau court suffisent.
- O9 Contraste d'échelle : l'échelle extrême est réservée au h1 (une fois par page).
- O11 Une section par espace : salle et terrasse en photos de téléphone, trop faibles pour une section chacune.

## Mouvement (R10, phase 2) · Emil Kowalski (emil-design-eng, choreograph, improve-animations, fix-layout-shift)
Jetons : `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (entrées), `--ease-io: cubic-bezier(0.77, 0, 0.175, 1)` (mouvement à l'écran), `ease` (couleur). Jamais `ease-in`, jamais `scale(0)`, jamais `transition: all`, aucune boucle infinie.

| Moment | Élément | Rôle | Début | Durée | Mouvement |
|---|---|---|---|---|---|
| Entrée accueil (une fois) | photo de la Coupe | lead | 0 | 850 ms | clip-path circle(30 %) vers 50 %, rotation -10° vers 0 (jamais d'opacité 0 : LCP) |
| | h1 | lead | 90 ms | 700 ms | fondu + montée 18 px |
| | anneau saumon | décor | 150 ms | 1000 ms | l'anneau se referme (conic-gradient piloté par `@property --tour`) |
| | sur-titre / baseline / actions | support | 180 / 380 / 470 ms | 500-550 ms | fondu + 8 / 10 / 6 px (écarts décroissants) |
| Défilement | chaque Coupe hors scène | objet | à la vue | 800 + 900 ms | la photo s'ouvre du cœur, puis l'anneau se referme (IntersectionObserver, une seule fois) |
| | Bande de nori (h2) | objet | à la vue | 700 ms | le nori enroule le titre : clip-path inset de gauche à droite, rotation 0 vers -1° |
| Signature | Compteur de pièces | concept | à la vue, puis au survol du plat | 420 ms, délais en racine carrée (0, 140, 198, 242… ms) | les tranches s'égrènent une à une |
| | Anneaux de composition | concept | survol d'une couche | 260 ms | la couche visée grossit (scale 1,045) et se cercle d'encre |
| Transition de page | h1 (`view-transition-name: titre`), logo fixe | partagé | clic | groupe 560 ms | l'ancien titre s'efface en 200 ms, le nouveau apparaît à 220 ms : jamais deux textes superposés |
| Survols (tous les liens, pied compris ; pied KYW intact) | boutons | | | 200-240 ms | la pilule devient bande de nori : rayon 999 px vers 0,6 rem + relief / fond, flèche décalée |
| | liens texte, index, nav | | | 200-220 ms | couleur + décalage + épaisseur du soulignement, ou fond rose + rayon |
| Pression | boutons | | | 120 ms | scale 0,97 |
| Carte | familles `<details>` | | | 320 ms | hauteur animée (`::details-content`, `interpolate-size`) là où c'est pris en charge |

Retirés volontairement : en-tête (reste fixe, c'est l'outil), lignes de carte (pas d'escalier sur 73 lignes : usage fréquent), Lisière de riz (décor statique, sinon trop de mouvement), avis (texte seul, aucun apport), sections entières (une entrée par conteneur : la Coupe et la Bande portent la révélation).
Repli : sous `prefers-reduced-motion: reduce`, aucune classe `.mvt`, aucune animation ni transition, pas de transition de page. Sans JS : état final visible partout, filtre de carte masqué (attribut `hidden`).


## Révision 1
- Logo détouré (`00-logo-detoure.png`) : le `multiply` était annulé par `view-transition-name` et laissait un carré blanc.
- Les boxes passent avant les boissons et entrent dans l'index.
- Index et ancres calés sur `--h-entete`, hauteur réelle de l'en-tête.
