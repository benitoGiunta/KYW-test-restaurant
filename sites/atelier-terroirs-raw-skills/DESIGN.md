---
name: L'Atelier Terroirs · raw-skills
colors:
  primary: "#495f4c"
  creme: "#f3ede3"
  bois: "#c7ad8d"
  vert: "#495f4c"
  vert-nuit: "#2f3d31"
  terracotta: "#b47960"
  accent: "#93523a"
  encre: "#3c3b35"
typography:
  affiche:
    fontFamily: Young Serif
    fontWeight: 400
  lecture:
    fontFamily: Switzer
    fontWeight: 400
    fontSize: 17px
rounded:
  fut: 999px
  petit: 14px
spacing:
  gouttiere: clamp(1.25rem, 5vw, 4.5rem)
  section: clamp(3rem, 7vw, 6rem)
---

# DESIGN · L'Atelier Terroirs (raw-skills)

## Implementation principles
1. Le moulin à poivre de la maison (mascotte du logo, moulins de bois sur les tables) est le système graphique : chaque page montre au moins un composant du moulin (fût, bagues, mouture, guide).
2. Faits seulement depuis `donnees.json` ; tout le reste est omis ou dit en formule client.
3. Astro statique, zéro JS requis pour lire ; tout visible sans animation.
4. Une scène pleine page sur l'accueil, une forme exclusive par page, pas de charpente commune.
5. Photos via `astro:assets` (AVIF/WebP), la meilleure au plus grand emplacement, affichage ≤ largeur source / 1,5.

## Palette (R9)
| Jeton | Valeur | Tiré de |
|---|---|---|
| creme | `#f3ede3` | fond clair du logo et du site actuel (`16-logo.png`) |
| bois | `#c7ad8d` | corps du moulin de la mascotte (`16-logo.png`), moulin en bois (`02-terrasse.jpg`) |
| vert | `#495f4c` | « L'Atelier » du logo (`16-logo.png`) : fond de bandeau sombre |
| vert-nuit | `#2f3d31` | ombre du vert, fond du pied restaurant |
| terracotta | `#b47960` | « Terroirs » du logo, tabourets (`01-bar-salle.jpg`) : surfaces seulement |
| accent | `#93523a` | terracotta assombri pour boutons et texte d'accent (AA sur crème et sous texte crème) |
| encre | `#3c3b35` | trait de la mascotte |
Fonds de section : crème, bois (clair), vert. Un accent : terracotta (accent).
Matière : la **mouture** (grains de poivre) en motif de points sur bois et vert.

## Typographie (R8)
- Voix d'affiche : **Young Serif 400**, serif ronde et chaleureuse, proche de « L'Atelier » du logo. Titres, noms de plats vedettes.
- Voix de lecture : **Switzer 400**, grotesque neutre, texte, prix, horaires. Gras simulé interdit : la hiérarchie passe par la taille et la voix.
- Échelle (5 niveaux) : 15–17 px (corps, ≥ 15 px), 20 px, 28–34 px, 48–64 px, affiche 88–180 px (une fois par page).
- Polices auto-hébergées, woff2, 2 fichiers, ≈ 43 Ko, préchargées.

## Composants du système de l'objet (R1)
| Composant | Forme | Pages |
|---|---|---|
| **Fût** | masque d'image en silhouette de moulin : corps à tête arrondie (`border-radius` en demi-lune) surmonté d'une **tête** (pastille bois). | accueil (scène), l'Atelier (tête), carte (planche), infos (plan d'accès dans un fût) |
| **Bagues** | deux à trois filets tournés (rayures bois/encre) qui cerclent un titre de section, comme les bagues du moulin. Sert de fond de titre et d'en-tête de rubrique de carte. | toutes |
| **Mouture** | bande de grains de poivre (points irréguliers) : séparateur dessiné entre sections, remplace les filets. | toutes |
| **Guide** | la mascotte réelle (chef, vin, café) qui accompagne une page : chef sur la carte, vin sur l'Atelier, café sur les infos. | carte, l'Atelier, infos, 404 |
| **Cran** | sélecteur de rubrique de la carte en « crans de mouture » (navigation collante). | carte |

## Direction photo (design-imagery-photography, R5 à R7)
Ratios : fût (2:3 environ), paysage 3:2, carré arrondi 1:1. Traitement commun : aucune retouche de couleur, coins arrondis 14 px, jamais de filet.
Classement et emplacements :
| Rang | Photo | Source | Emplacement | Affichage max |
|---|---|---|---|---|
| 1 | 02-terrasse | 1920×1080, q4, moulin visible | héros accueil (fût) | ≤ 1280 px |
| 2 | 03-table-dressee | 1357×1920, q4, moulin + banquette | héros l'Atelier (fût) | ≤ 904 px |
| 3 | 01-bar-salle | 1200×630, q4 | accueil, bande du comptoir | ≤ 800 px |
| 4 | 04-planche-aperitive | 1086×1448, q4 | carte, signature « planche » | ≤ 724 px |
| 5 | 05-cocktail | 1089×1444, q3 | l'Atelier, bar | ≤ 480 px |
| 6 | 09-salle-reunion-grande | 1446×1920, q3 | l'Atelier, salles | ≤ 480 px |
| 7 | 11-plats-emporter-detail | 1440×1920, q3 | accueil, comptoir à emporter | ≤ 420 px |
| 8 | 12-plats-emporter-frigo | 1440×1920, q3 | l'Atelier, comptoir à emporter | ≤ 360 px |
| 9 | 15-vins-passot | gamme de bouteilles | l'Atelier, vins | ≤ 480 px |
| 10 | 06-cafe | 399×501, q2 | l'Atelier, café, petit | ≤ 240 px |
Écartées : 07 et 08 (salles, doublons de 09), 10 (barquettes, doublon de 11), 13 et 14 (images de fournisseurs, faibles), 20 (mascotte de Noël, saisonnière). Logo `16` : en-tête. Un héros par page ; infos sans photo en héros (plan d'accès dessiné, R7 sans objet).

## Do's and Don'ts (R1 à R22)
- R1 Do : fût, bagues, mouture, guide, cran visibles sur chaque page. Don't : un site qui vaudrait pour une autre brasserie.
- R2 Do : accueil en scène pleine page (le fût géant), une forme exclusive par page (cran de la carte, rayonnage de l'Atelier, plan dans un fût). Don't : héros nom + moitié photo, bande numéro géant, deux photo/texte de suite.
- R3 Do : titre qui chevauche le fût, premier écran plein. Don't : colonne vide de plus de 200 px.
- R4 Do : h1 « L'Atelier Terroirs » ≥ 88 px à 1440, élément le plus grand du premier écran.
- R5 Do : table ci-dessus, srcset jusqu'à la largeur native. Don't : filet autour d'une photo, même héros sur deux pages.
- R6 Do : héros = la terrasse avec le moulin (lieu signature). Don't : objet vide ou flou en grand.
- R7 : photos présentes ; aucune icône en formes primitives agrandie.
- R8 Do : Young Serif + Switzer, corps ≥ 15 px, une échelle extrême par page. Don't : prix plus grand que le plat.
- R9 Do : crème / bois / vert, un accent terracotta, mouture comme matière. Don't : filets systématiques entre sections.
- R10 (phase 2) : entrée, révélation liée au moulin (rotation de la tête), interaction signature (les crans), transition avec élément partagé ; tout coupé en reduced motion.
- R11 : carte de 31 lignes → grille régulière, navigation collante en crans, 3 niveaux (suggestions vedette, signatures, reste). Rubriques insécables. « Prix affiché sur place » une seule fois.
- R12 : chaque prix de donnees.json sur la ligne de son plat.
- R13 : accueil nomme vitoulets, joue de veau à la Bertinchamps, os à moelle, avisance, avec prix.
- R14 : menus datés (Menu de L'Atelier 07/12–20/12/2026, plats à emporter de la semaine du 11/12) présentés en deux états selon la date de build (en cours / exemple daté) ; Menu des Fêtes affiché seulement jusqu'au 31/12/2026. Aucun statut ouvert/fermé.
- R15 : horaires en tableau sur infos seulement, une ligne dans le pied. Formats fr-BE (10 h, 21 €).
- R16 : bouton plein terracotta « Réserver une table » (lien Odoo réel, externe signalé) ; numéro en très grand une seule fois (page infos) ; logo réel en en-tête sticky ; chaque page finit par son appel.
- R17 : héros mobile composé à part (fût recadré, object-position sur le moulin) ; marque, image, CTA dans 390×844.
- R18 : h1 des pages intérieures dans les 500 premiers px.
- R19 : og 1200×630 composées, favicon + apple-touch-icon, canonical, JSON-LD Restaurant, 404 de marque, polices ≤ 60 Ko ; contrôlé par `verifier-livraison.mjs`.
- R20 : relecture visuelle composant par composant en phase 3.
- R21 : aucune flèche Unicode ; flèche et lien externe en SVG inline unique (`Fleche.astro`).
- R22 : `aspect-ratio` + `object-position` explicites ; aucun `overflow-x` sur html/body ; pas de largeur JS.

## Outils raw-skills
Retenus (4) :
- **O2 Héros photo** : `02-terrasse` fait 1920 px, le moulin est dans l'image ; posée dans le fût (pas de cadre).
- **O7 Plats signatures en affiche** : cinq spécialités nommées dans donnees.json (vitoulets, Sambre & Meuse, joue de veau, avisance, os à moelle).
- **O8 Horaires en image** : horaires irréguliers (midi en semaine, soirées jeu-sam) → grille jours × services sur infos, sans statut calculé.
- **O12 Index de carte enrichi** : 8 rubriques → crans de mouture comme marqueur.
Écartés :
- O1 nom en affiche bord à bord : le nom (18 caractères) se compose avec le fût, pas en bandeau.
- O3 photo pleine largeur : aucune photo hors `02` n'a la largeur (≥ 1920 px).
- O4 bandeau de chiffres : aucun chiffre réel (ni note, ni année, ni distinction).
- O5 note : aucune note publique.
- O6 grille de tarifs : pas de formule fixe en cours.
- O9 contraste d'échelle des titres : la direction est d'objet, pas éditoriale.
- O10 côte à côte : remplacé par le fût de l'Atelier.
- O11 une section par espace : seul le bar, la terrasse et une salle sont photographiés en qualité ; traité en rayonnage sur l'Atelier.

Socle D : téléchargements (Refero, design.md, web-typography, Emil) non faits en phase 1 pour tenir le budget de réponses ; le DESIGN.md suit le format google design.md (front matter de jetons). À faire en phase 2 : `npx @google/design.md lint`.

## Mouvement (phase 2, R10)
Skills Emil Kowalski (emil-design-eng, choreograph, improve-animations, fix-layout-shift @ 3ee2f06) : courbes `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` et `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, interfaces sous 300 ms, décalages de 70 ms, jamais `ease-in`, jamais `transition: all`, pression `scale(.97)`. Fichiers : `src/styles/mouvement.css`, `src/scripts/moulin.ts`.
- **Entrée** (CSS seul) : le texte monte en quatre temps (0, 70, 140, 210 ms, 550 ms), puis le moulin « se visse » : la tête du fût descend en tournant (700 ms, +250 ms), la bague se serre (+450 ms), la photo se pose (scale 1,05 → 1, opacité constante pour le LCP).
- **Révélation liée à l'objet** : au défilement, les bagues se serrent autour des titres (scaleX 0,15 → 1), la tête des fûts se visse, les grains de la mouture tombent ; la tête de chaque fût tourne avec la page (`--tour`, 0,18 à 0,35° par pixel). Seuls ces ornements partent masqués, sous `html.anime`.
- **Signature** : les crans de la carte suivent la lecture (`aria-current="location"`), un curseur d'accent glisse sous le cran actif (350 ms ease-in-out), l'encoche devient un grain, la barre défile pour garder le cran visible en mobile ; un clic active le cran tout de suite.
- **Transition de page** : View Transitions entre documents (`@view-transition`), élément partagé `titre` (h1 de chaque page) et `fut` (fût de tête accueil / l'Atelier), 550 ms ; l'ancien titre s'efface en 180 ms avant l'entrée du nouveau (+220 ms) : aucune superposition. En-tête nommé à part (reste immobile).
- **Survols** : au moins deux propriétés dont une de forme sur tous les liens (bouton : fond + arrondi + flèche ; lien : couleur, épaisseur, écart de la flèche, décalage du soulignement ; navigation : fond + arrondi ; logo : rotation + fond ; crans : arrondi + encoche tournée ; numéro : couleur + soulignement + déplacement).
- **Reduced motion** : ni `anime`, ni animation, ni transition de page, ni rotation ; contenu identique.
